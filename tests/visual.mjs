// Regressão visual: `baseline` guarda capturas; `compare` falha se >0,1 % dos píxeis mudarem.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { PNG } from 'pngjs';
import pixelmatch from 'pixelmatch';
import { ROOT, PAGES, VIEWPORTS, startServer, launch } from './lib.mjs';

const mode = process.argv[2] || 'compare';
const LIMIT = 0.001;
const dirs = { base: join(ROOT, 'tests/.shots/base'), now: join(ROOT, 'tests/.shots/now'), diff: join(ROOT, 'tests/.shots/diff') };
await Promise.all(Object.values(dirs).map(d => mkdir(d, { recursive: true })));

const { server, base } = await startServer();
const browser = await launch();
let failed = 0;
for (const p of PAGES) {
  for (const [vpName, vp] of Object.entries(VIEWPORTS)) {
    const ctx = await browser.newContext({ viewport: vp, reducedMotion: 'reduce', deviceScaleFactor: 1, bypassCSP: true });
    const page = await ctx.newPage();
    await page.goto(`${base}/${p}.html`, { waitUntil: 'load' });
    await page.addStyleTag({ content: '*,*::before,*::after{animation:none!important;transition:none!important;caret-color:transparent!important}' });
    // força o carregamento das imagens lazy e volta ao topo
    await page.evaluate(async () => {
      for (let y = 0; y < document.body.scrollHeight; y += 600) { window.scrollTo(0, y); await new Promise(r => setTimeout(r, 30)); }
      window.scrollTo(0, 0);
      await Promise.all([...document.images].map(i => i.complete ? 0 : new Promise(r => { i.onload = i.onerror = r; })));
    });
    await page.waitForTimeout(150);
    const name = `${p}.${vpName}.png`;
    const buf = await page.screenshot({ fullPage: true });
    if (mode === 'baseline') {
      await writeFile(join(dirs.base, name), buf);
      console.log('base', name);
    } else {
      if (!existsSync(join(dirs.base, name))) { console.log('SEM BASE', name); failed++; await ctx.close(); continue; }
      await writeFile(join(dirs.now, name), buf);
      const a = PNG.sync.read(await readFile(join(dirs.base, name)));
      const b = PNG.sync.read(buf);
      if (a.width !== b.width || a.height !== b.height) {
        console.log(`FALHA ${name}: tamanho ${a.width}x${a.height} → ${b.width}x${b.height}`); failed++;
      } else {
        const diff = new PNG({ width: a.width, height: a.height });
        const n = pixelmatch(a.data, b.data, diff.data, a.width, a.height, { threshold: 0.1 });
        const ratio = n / (a.width * a.height);
        if (ratio > LIMIT) { await writeFile(join(dirs.diff, name), PNG.sync.write(diff)); failed++; }
        console.log(`${ratio > LIMIT ? 'FALHA' : 'ok   '} ${name} diff=${(ratio * 100).toFixed(3)}%`);
      }
    }
    await ctx.close();
  }
}
await browser.close(); server.close();
process.exit(failed ? 1 : 0);
