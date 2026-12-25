// Suíte de qualidade: consola limpa, sem overflow, 1 só <h1>, axe, links/âncoras, orçamento de peso.
import { readFile } from 'node:fs/promises';
import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import AxeBuilder from '@axe-core/playwright';
import { ROOT, PAGES, VIEWPORTS, startServer, launch } from './lib.mjs';

// Orçamento de peso em telemóvel (KB, página + estilos + scripts + imagens).
const ENFORCE_WEIGHT = true;
const BUDGET_KB = { 'proposta-expedicao': 450, default: 350 };

const { server, base } = await startServer();
const browser = await launch();
const failures = [];
const fail = (page, msg) => { failures.push(`${page}: ${msg}`); console.log(`  ✗ ${msg}`); };

for (const p of PAGES) {
  console.log(`\n${p}`);
  for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
    const ctx = await browser.newContext({ viewport: vp });
    const page = await ctx.newPage();
    const errors = []; let bytes = 0;
    page.on('console', m => { if (m.type() === 'error') errors.push(m.text()); });
    page.on('pageerror', e => errors.push(`pageerror: ${e.message}`));
    page.on('response', async r => { try { const n = (await r.body()).length; bytes += n; } catch {} });
    await page.goto(`${base}/${p}.html`, { waitUntil: 'load' });
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 20)); }
      window.scrollTo(0, 0);
    });
    await page.waitForTimeout(300);

    const m = await page.evaluate(() => ({
      overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth,
      h1: document.querySelectorAll('h1').length,
      noAlt: [...document.images].filter(i => !i.hasAttribute('alt')).length
    }));
    const kb = Math.round(bytes / 1024);
    const ok = [];
    if (errors.length) fail(p, `${vpName}: erros de consola → ${errors.slice(0, 3).join(' | ')}`); else ok.push('consola');
    if (m.overflow) fail(p, `${vpName}: overflow horizontal`); else ok.push('overflow');
    if (m.h1 !== 1) fail(p, `${vpName}: ${m.h1} elementos <h1>`); else ok.push('h1');
    if (m.noAlt) fail(p, `${vpName}: ${m.noAlt} imagens sem alt`);
    if (vpName === 'mobile') {
      const limit = BUDGET_KB[p] ?? BUDGET_KB.default;
      if (kb > limit) { if (ENFORCE_WEIGHT) fail(p, `mobile: ${kb} KB > orçamento ${limit} KB`); else console.log(`  ! mobile ${kb} KB (orçamento ${limit} KB)`); }
      else ok.push(`peso ${kb}KB`);
    }
    console.log(`  ✓ ${vpName}: ${ok.join(', ')}`);

    if (vpName === 'desktop') {
      // Fumo comportamental: o JS externo está a correr (clicar no 2.º separador tem de o ativar).
      const tabs = page.locator('[role="tab"]:visible');
      if (await tabs.count() > 1) {
        const second = tabs.nth(1);
        await second.click();
        const sel = await second.getAttribute('aria-selected');
        if (sel !== 'true') fail(p, 'separador não ativa ao clicar (JS externo não está a correr?)');
        else console.log('  ✓ separadores respondem ao clique');
      }
      // Teclado dos separadores (WAI-ARIA): setas, Home, End e tabindex "roving".
      const tablists = await page.locator('[role="tablist"]:visible').count();
      for (let t = 0; t < tablists; t++) {
        const tl = page.locator('[role="tablist"]:visible').nth(t);
        const tabEls = tl.locator('[role="tab"]:visible');
        const n = await tabEls.count();
        if (n < 2) continue;
        await tabEls.first().focus();
        await page.keyboard.press('ArrowRight');
        const afterRight = await page.evaluate(() => document.activeElement?.getAttribute('aria-selected'));
        await page.keyboard.press('End');
        const lastOk = await tabEls.nth(n - 1).evaluate(e => e === document.activeElement);
        await page.keyboard.press('Home');
        const firstOk = await tabEls.first().evaluate(e => e === document.activeElement);
        const stops = await tl.locator('[role="tab"]:not([tabindex="-1"])').count();
        if (afterRight !== 'true') fail(p, `separadores #${t + 1}: ArrowRight não ativa o seguinte`);
        else if (!lastOk || !firstOk) fail(p, `separadores #${t + 1}: Home/End não movem o foco`);
        else if (stops !== 1) fail(p, `separadores #${t + 1}: ${stops} separadores na ordem de tabulação (esperado 1)`);
        else console.log(`  ✓ teclado dos separadores #${t + 1} (setas, Home, End, tabindex)`);
      }
      // Impressão: A4, sem overflow, texto preto, controlos escondidos.
      await page.setViewportSize({ width: 794, height: 1123 });
      await page.emulateMedia({ media: 'print' });
      const pr = await page.evaluate(() => {
        const h1 = document.querySelector('h1');
        const btn = [...document.querySelectorAll('button')].find(b => getComputedStyle(b).display !== 'none');
        return { overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
                 color: h1 ? getComputedStyle(h1).color : null, visibleButton: !!btn };
      });
      if (pr.overflow) fail(p, 'impressão: overflow horizontal em A4');
      else if (pr.color !== 'rgb(0, 0, 0)') fail(p, `impressão: <h1> com cor ${pr.color} (esperado preto)`);
      else if (pr.visibleButton) fail(p, 'impressão: há botões visíveis');
      else console.log('  ✓ impressão A4 (sem overflow, texto preto, sem botões)');
      await page.emulateMedia({ media: 'screen' });
      await page.setViewportSize(VIEWPORTS.desktop);
      // A impressão desliga as transições; ao voltar a ecrã as cores transitam. Esperar que acabem,
      // senão o axe mede cores intermédias (falso positivo de contraste, visto em CI).
      await page.evaluate(() => Promise.all(document.getAnimations()
        .filter(a => a.effect && a.effect.getComputedTiming().iterations !== Infinity)
        .map(a => a.finished.catch(() => {}))));

      // Passagem exploratória: clica em todos os controlos visíveis (apanha violações de CSP em código só executado após interação).
      const controls = 'button:visible, [role="tab"]:visible, summary:visible, input[type="checkbox"]:visible';
      const total = Math.min(await page.locator(controls).count(), 80);
      let clicks = 0;
      for (let i = 0; i < total; i++) {
        try { await page.locator(controls).nth(i).click({ timeout: 500, noWaitAfter: true }); clicks++; await page.keyboard.press('Escape'); } catch {}
      }
      console.log(`  ✓ ${clicks} controlos clicados`);
      if (errors.length > 0) fail(p, `desktop: erros após interação → ${errors.slice(0, 2).join(' | ')}`);
    }

    if (vpName === 'desktop') {
      const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
      const bad = res.violations.filter(v => ['serious', 'critical'].includes(v.impact));
      if (bad.length) bad.forEach(v => fail(p, `axe ${v.id} (${v.impact}) em ${v.nodes.length} nó(s): ${v.nodes[0].target.join(' ')}`));
      else console.log(`  ✓ axe: 0 violações graves (${res.violations.length} menores)`);
    }
    await ctx.close();
  }

  // Links locais e âncoras
  const html = await readFile(join(ROOT, `${p}.html`), 'utf8');
  const ids = new Set([...html.matchAll(/\sid="([^"]+)"/g)].map(x => x[1]));
  for (const [, href] of html.matchAll(/<a\b[^>]*\shref="([^"]+)"/g)) {
    if (href === '#') continue;
    if (href.startsWith('#')) { if (!ids.has(href.slice(1))) fail(p, `âncora ${href} sem destino`); continue; }
    if (/^(https?:|mailto:|tel:|data:)/.test(href)) continue;
    const file = href.split('#')[0].replace(/^\.\//, '');
    if (file) {
      const alvo = join(ROOT, file);
      // uma ligação para uma pasta só funciona se a pasta tiver index.html
      const destino = existsSync(alvo) && statSync(alvo).isDirectory() ? join(alvo, 'index.html') : alvo;
      if (!existsSync(destino)) fail(p, `link local partido: ${href}`);
    }
  }
}
await browser.close(); server.close();
console.log(failures.length ? `\n${failures.length} falha(s)` : '\nTudo OK');
process.exit(failures.length ? 1 : 0);
