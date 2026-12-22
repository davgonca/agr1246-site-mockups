// Teste da demonstração da plataforma: rotas × pessoas × ecrãs (consola, h1, overflow, axe) e regras de comportamento.
import AxeBuilder from '@axe-core/playwright';
import { VIEWPORTS, startServer, launch } from './lib.mjs';

const { server, base } = await startServer();
const browser = await launch();
const ALVO = process.env.ALVO || 'demo-plataforma';
const URL_DEMO = `${base}/${ALVO}/index.html`;
console.log(`Alvo: ${ALVO}`);
const failures = [];
const fail = (ctx, msg) => { failures.push(`${ctx}: ${msg}`); console.log(`  ✗ ${ctx}: ${msg}`); };
const ok = (msg) => console.log(`  ✓ ${msg}`);
const E = {
  dir: 'marta.demo@exemplo.invalid', dir2: 'rui.demo@exemplo.invalid', cons: 'ines.demo@exemplo.invalid',
  editor: 'jorge.demo@exemplo.invalid', leonor: 'leonor.demo@exemplo.invalid', mateus: 'mateus.demo@exemplo.invalid', estranho: 'visitante@exemplo.invalid'
};

async function novaPagina(vp = VIEWPORTS.desktop) {
  const ctx = await browser.newContext({ viewport: vp });
  const page = await ctx.newPage();
  const erros = [];
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  page.on('pageerror', e => erros.push(`pageerror: ${e.message}`));
  await page.goto(URL_DEMO, { waitUntil: 'load' });
  await page.waitForSelector('main h1');
  return { page, ctx, erros };
}
async function irPara(page, rota) {
  await page.evaluate(r => { if (location.hash === '#' + r) window.DEMO.ui.renderizar(false); else location.hash = '#' + r; }, rota);
  await page.waitForFunction(r => location.hash === '#' + r && document.querySelector('#conteudo')?.getAttribute('data-rota-atual') === r, rota);
  await page.waitForSelector('main h1');
  await page.evaluate(() => Promise.all(document.getAnimations().filter(a => a.timeline === document.timeline && a.effect && a.effect.getComputedTiming().iterations !== Infinity).map(a => a.finished.catch(() => {}))));
}
async function pedirCodigo(page, email) {
  await irPara(page, '/entrar');
  await page.fill('#email', email);
  await page.click('button:has-text("Pedir código")');
  await page.waitForSelector('#codigo');
}
async function entrar(page, email, { minusculas = true } = {}) {
  await pedirCodigo(page, email);
  const cod = await page.locator('.email-sim .codigo').first().textContent();
  await page.fill('#codigo', minusculas ? cod.toLowerCase() : cod);
  await page.click('button:has-text("Entrar"):not(.btn-sec)');
  await page.waitForFunction(() => document.querySelector('#sessao-info').textContent.startsWith('Sessão:'));
}
const estadoLocal = (page) => page.evaluate(() => JSON.parse(localStorage.getItem('demo1246:v1')));

async function verificarRota(page, ctxNome, rota, erros) {
  await irPara(page, rota);
  await page.evaluate(() => Promise.all(document.getAnimations().filter(a => a.timeline === document.timeline && a.effect && a.effect.getComputedTiming().iterations !== Infinity).map(a => a.finished.catch(() => {}))));
  const m = await page.evaluate(() => ({
    overflow: document.documentElement.scrollWidth > document.documentElement.clientWidth + 1,
    h1: document.querySelectorAll('main h1').length,
    titulo: document.title
  }));
  if (m.h1 !== 1) fail(ctxNome, `${rota}: ${m.h1} <h1>`);
  if (m.overflow) fail(ctxNome, `${rota}: overflow horizontal`);
  const res = await new AxeBuilder({ page }).withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa']).analyze();
  for (const v of res.violations) fail(ctxNome, `${rota}: axe ${v.id} (${v.nodes.length}) → ${v.nodes[0].target}`);
  if (erros.length) { fail(ctxNome, `${rota}: consola → ${erros.slice(0, 2).join(' | ')}`); erros.length = 0; }
}

const PUBLICAS = ['/', '/calendario', '/noticias', '/jornais', '/jornais/jornal-expedicao', '/artigo/a1', '/entrar', '/teste', ...(ALVO === 'roteiro' || ALVO === 'cinetico' ? ['/conhecer'] : [])];
const CONSELHEIRO = ['/area', '/documentos', '/documentos/d2', '/documentos/d6', '/calendario-interno', '/escrever', '/meus-artigos', '/revisao'];
const DIRECAO = ['/direcao', '/direcao/documentos', '/direcao/documentos/novo', '/direcao/documentos/d2', '/direcao/documentos/d5', '/direcao/documentos/d7',
  '/direcao/documentos/d3', '/direcao/atividades', '/direcao/publicacoes', '/direcao/conselheiros', '/direcao/auditoria', '/revisao'];

/* 1. Rotas × pessoas × ecrãs */
for (const [vpNome, vp] of Object.entries(VIEWPORTS)) {
  console.log(`\nRotas (${vpNome})`);
  const ctx = await browser.newContext({ viewport: vp });
  const page = await ctx.newPage();
  const erros = [];
  let bytesIniciais = 0;
  let medir = vpNome === 'mobile';
  page.on('console', m => { if (m.type() === 'error') erros.push(m.text()); });
  page.on('pageerror', e => erros.push(`pageerror: ${e.message}`));
  page.on('response', async r => { if (!medir) return; try { bytesIniciais += (await r.body()).length; } catch {} });
  await page.goto(URL_DEMO, { waitUntil: 'load' });
  await page.waitForSelector('main h1');
  if (medir) {
    medir = false;
    const kb = Math.round(bytesIniciais / 1024);
    if (kb > 350) fail(`peso/${vpNome}`, `${kb} KB > orçamento 350 KB`);
    else ok(`peso inicial em telemóvel: ${kb} KB (<= 350 KB)`);
  }
  for (const r of PUBLICAS) await verificarRota(page, `público/${vpNome}`, r, erros);
  await entrar(page, E.cons);
  for (const r of CONSELHEIRO) await verificarRota(page, `conselheiro/${vpNome}`, r, erros);
  await page.click('#btn-sair');
  await entrar(page, E.dir);
  for (const r of DIRECAO) await verificarRota(page, `direção/${vpNome}`, r, erros);
  ok(`${PUBLICAS.length + CONSELHEIRO.length + DIRECAO.length} rotas verificadas`);
  await ctx.close();
}

/* 2. Regras de comportamento */
console.log('\nComportamento');
{
  const { page, ctx, erros } = await novaPagina();

  // pessoa não registada: mesma mensagem, nenhum email
  await pedirCodigo(page, E.estranho);
  let msg = (await page.locator('#mensagem').textContent()).trim();
  let e = await estadoLocal(page);
  if (e.caixa.length !== 0) fail('estranho', 'chegou email a quem não está na lista'); else ok('pessoa fora da lista: nenhum email');
  await pedirCodigo(page, E.cons);
  const msg2 = (await page.locator('#mensagem').textContent()).trim();
  if (msg !== msg2) fail('estranho', 'a mensagem difere entre email registado e não registado'); else ok('mensagem igual para registado e não registado');
  if ((await page.getAttribute('#btn-correio', 'aria-expanded')) !== 'true') fail('correio', 'caixa de correio não abre ao chegar o email'); else ok('caixa de correio abre quando chega o email');

  // atributos do campo do código (nunca teclado numérico)
  const attrs = await page.$eval('#codigo', el => ({ im: el.inputMode, ac: el.autocomplete, ca: el.getAttribute('autocapitalize') }));
  if (attrs.im !== 'text' || attrs.ac !== 'one-time-code' || attrs.ca !== 'characters') fail('código', `atributos inesperados ${JSON.stringify(attrs)}`); else ok('campo do código alfanumérico');

  // código errado
  await page.fill('#codigo', 'AAAA-AAAA'); await page.click('button:has-text("Entrar"):not(.btn-sec)');
  if (!(await page.locator('#mensagem').textContent()).includes('Código inválido ou expirado')) fail('código', 'sem mensagem de código inválido'); else ok('código errado recusado');

  // entrar com minúsculas
  await entrar(page, E.cons);
  ok('entrada com código em minúsculas');

  // Tomei conhecimento: duplo clique
  await irPara(page, '/documentos/d2');
  await page.dblclick('button:has-text("Tomei conhecimento")');
  await page.waitForSelector('text=Confirmou que tomou conhecimento');
  e = await estadoLocal(page);
  const n = e.leituras.filter(l => l.docId === 'd2' && l.email === E.cons).length;
  if (n !== 1) fail('Tomei conhecimento', `${n} registos após duplo clique`); else ok('«Tomei conhecimento» regista uma só vez');

  // conselheiro não vê a Direção
  await irPara(page, '/direcao');
  if (!(await page.locator('main h1').textContent()).includes('Sem permissão')) fail('permissões', 'conselheiro abriu o painel da Direção'); else ok('conselheiro sem acesso ao painel da Direção');
  await irPara(page, '/documentos');
  const lista = await page.locator('main').textContent();
  if (/Ata da Direção/.test(lista) || /Rascunho/.test(lista)) fail('permissões', 'conselheiro vê atas da Direção ou rascunhos'); else ok('conselheiro não vê atas da Direção nem rascunhos');

  // expiração de sessão
  await irPara(page, '/teste');
  await page.click('button:has-text("Avançar 5 horas")');
  await irPara(page, '/area');
  await page.waitForSelector('text=Precisa de entrar');
  ok('sessão expira passadas 4 horas');

  // relógio: código expira
  await page.click('button:has-text("Repor relógio")').catch(() => {});
  if (erros.length) fail('consola', erros.join(' | '));
  await ctx.close();
}

{
  const { page, ctx, erros } = await novaPagina();
  await entrar(page, E.dir);

  // texto com HTML e fórmulas aparece literal
  await irPara(page, '/direcao/documentos/novo');
  await page.selectOption('#d-tipo', 'OS');
  await page.fill('#d-tit', '<img src=x onerror="window.__pwned=1"> =SOMA(1;1)');
  await page.fill('#d-corpo', '<script>window.__pwned=2</script>\n\n=HYPERLINK("http://x","y")');
  await page.click('button:has-text("Criar rascunho")');
  await page.waitForSelector('text=Rascunho criado');
  await page.click('button:has-text("Publicar")');
  await page.waitForSelector('text=publicado');
  await irPara(page, '/documentos');
  const txt = await page.locator('main').textContent();
  const pwned = await page.evaluate(() => window.__pwned);
  if (pwned !== undefined) fail('segurança', 'HTML do utilizador foi executado'); else ok('HTML e fórmulas aparecem como texto');
  if (!txt.includes('<img src=x onerror="window.__pwned=1"> =SOMA(1;1)')) fail('segurança', 'título não aparece literal'); else ok('título aparece tal e qual');
  const e = await estadoLocal(page);
  if (!e.documentos.some(d => d.numero.startsWith('OS ') && /\/008$/.test(d.numero))) fail('numeração', 'número seguinte inesperado'); else ok('numeração seguinte (OS …/008)');

  // atividade pública sem local
  await irPara(page, '/direcao/atividades');
  await page.click('button:has-text("Nova atividade")');
  await page.fill('#a-data', '2099-01-10'); await page.fill('#a-tit', 'Teste de secreto'); await page.selectOption('#a-sec', 'cla');
  await page.check('#a-pub'); await page.fill('#a-loc', 'Rua Secreta 123'); await page.fill('#a-tp', 'Dia na Rua Secreta 123');
  await page.click('button:has-text("Criar atividade")');
  if (!(await page.locator('#mensagem').textContent()).includes('não pode revelar o local')) fail('calendário', 'título público com o local foi aceite'); else ok('título público não pode revelar o local');
  await page.fill('#a-tp', '');
  await page.click('button:has-text("Criar atividade")');
  await page.waitForSelector('text=Atividade criada');
  await page.click('#btn-sair');
  await irPara(page, '/calendario');
  const cal = await page.locator('main').textContent();
  if (!cal.includes('Atividade do Clã')) fail('calendário', 'atividade pública não aparece'); else ok('atividade pública aparece no site');
  if (cal.includes('Rua Secreta')) fail('calendário', 'o local apareceu no site público'); else ok('o local não aparece no site público');

  // lista de verificação: Publicar inativo até 4 pontos
  await entrar(page, E.dir2);
  await irPara(page, '/revisao');
  const cartao = page.locator('main li', { hasText: 'A nossa mascote nova' });
  const botao = cartao.locator('button:has-text("Publicar")');
  if (!(await botao.isDisabled())) fail('verificação', 'Publicar ativo sem pontos'); else ok('«Publicar» inativo sem os 4 pontos');
  const caixas = cartao.locator('input[type=checkbox]');
  for (let i = 0; i < 3; i++) await caixas.nth(i).check();
  if (!(await botao.isDisabled())) fail('verificação', 'Publicar ativo com 3 pontos'); else ok('«Publicar» inativo com 3 pontos');
  await caixas.nth(3).check();
  if (await botao.isDisabled()) fail('verificação', 'Publicar inativo com 4 pontos'); else ok('«Publicar» ativo com os 4 pontos');
  await botao.click();
  await page.waitForSelector('text=Artigo publicado');
  await page.click('#btn-sair');
  await irPara(page, '/jornais/jornal-alcateia');
  const jor = await page.locator('main').textContent();
  if (!jor.includes('A nossa mascote nova')) fail('jornais', 'artigo publicado não aparece'); else ok('artigo publicado aparece no jornal');
  if (/Carla|carla\.demo/.test(jor)) fail('jornais', 'nome de quem escreveu aparece no site'); else ok('o site mostra a equipa e não quem escreveu');

  // importação protegida
  await entrar(page, E.dir);
  await irPara(page, '/direcao/conselheiros');
  await page.click('button:has-text("Pré-visualizar")');
  if (!(await page.locator('#mensagem').textContent()).includes('não tem ninguém')) fail('importação', 'CSV vazio não foi recusado'); else ok('CSV vazio recusado');
  await page.click('button:has-text("Usar exemplo")');
  await page.click('button:has-text("Pré-visualizar")');
  await page.waitForSelector('text=Pré-visualização');
  const antes = (await estadoLocal(page)).conselheiros.length;
  await page.click('button:has-text("Aplicar importação")');
  await page.waitForSelector('text=Importação aplicada');
  const depois = (await estadoLocal(page)).conselheiros;
  if (depois.some(c => c.email === E.mateus) || depois.length !== antes + 1) fail('importação', 'resultado inesperado'); else ok('importação aplicada (1 sai, 2 entram)');
  await page.click('#btn-sair');
  await pedirCodigo(page, E.mateus);
  if ((await estadoLocal(page)).caixa.filter(m => m.para === E.mateus).length) fail('importação', 'quem saiu ainda recebe código'); else ok('quem saiu já não recebe código');

  if (erros.length) fail('consola', erros.join(' | '));
  await ctx.close();
}

/* 2b. Roteiro 1246 e Estúdio Cinético: seletor de idades, contacto sem guardar dados, página inicial sem locais */
if (ALVO === 'roteiro' || ALVO === 'cinetico') {
  console.log(`\n${ALVO === 'cinetico' ? 'Estúdio Cinético' : 'Roteiro 1246'}`);
  const { page, ctx, erros } = await novaPagina();
  const resp = () => page.locator('#idade-resposta').textContent();
  await page.fill('#idade', '11');
  if (!(await resp()).includes('Expedição')) fail('idades', `11 anos → "${await resp()}"`); else ok('11 anos → Expedição');
  if ((await page.locator('.degrau[aria-current="true"] h3').textContent()).trim() !== 'Expedição') fail('idades', 'degrau da Expedição não destacado'); else ok('degrau destacado com aria-current');
  await page.fill('#idade', '4');
  if (!/6/.test(await resp())) fail('idades', 'idade < 6 sem indicação dos 6 anos'); else ok('menos de 6 anos → indica quando pode entrar');
  await page.fill('#idade', 'abc');
  if (await page.locator('.degrau[aria-current="true"]').count()) fail('idades', 'texto inválido destacou um degrau'); else ok('texto inválido não destaca nada');
  const todoArmazenamento = () => page.evaluate(() => JSON.stringify([{ ...localStorage }, { ...sessionStorage }]));
  const antes = await todoArmazenamento();
  const home = await page.locator('main').textContent();
  if (/Rua |Largo |Avenida |Praia d|Parede|Cascais/.test(home)) fail('segurança', 'a página inicial parece mostrar um local'); else ok('página inicial sem locais');
  await irPara(page, '/conhecer');
  await page.fill('#c-idade', '9');
  const href = await page.getAttribute('#c-abrir', 'href');
  if (!/^mailto:contacto@exemplo\.invalid/.test(href)) fail('contacto', `href inesperado ${href}`); else ok('«Abrir no meu email» usa mailto fictício');
  if (!decodeURIComponent(href).includes('9')) fail('contacto', 'idade não entrou no texto'); else ok('idade entra no texto do email');
  await page.fill('#c-texto', 'Texto de teste 9 anos');
  if (await todoArmazenamento() !== antes) fail('privacidade', 'o armazenamento do browser mudou ao escrever idade e texto'); else ok('nada do que se escreve fica guardado (nem no browser)');

  /* 2c. Estúdio Cinético: controlo explícito de movimento (WCAG 2.2.2) */
  if (ALVO === 'cinetico') {
    const btnMov = page.locator('#btn-movimento');
    const temPressed = await btnMov.getAttribute('aria-pressed');
    if (temPressed !== null) fail('movimento', 'botão que muda o rótulo não deve usar aria-pressed'); else ok('botão de movimento sem aria-pressed conflituoso');
    await btnMov.click();
    const estadoPausado = await page.evaluate(() => ({ attr: document.documentElement.getAttribute('data-movimento'), txt: document.getElementById('btn-movimento').textContent.trim() }));
    if (estadoPausado.attr !== 'pausado' || estadoPausado.txt !== 'Retomar movimento') fail('movimento', `estado após pausar inesperado: ${JSON.stringify(estadoPausado)}`); else ok('«Pausar movimento» pausa animações e muda rótulo para «Retomar movimento»');
    await btnMov.click();
    const estadoAtivo = await page.evaluate(() => ({ attr: document.documentElement.getAttribute('data-movimento'), txt: document.getElementById('btn-movimento').textContent.trim() }));
    if (estadoAtivo.attr !== null || estadoAtivo.txt !== 'Pausar movimento') fail('movimento', `estado após retomar inesperado: ${JSON.stringify(estadoAtivo)}`); else ok('«Retomar movimento» volta ao estado ativo');
  }
  if (erros.length) fail('consola', erros.join(' | '));
  await ctx.close();
}

/* 3. Teclado, CSP, ligações CNE e impressão */
console.log('\nTeclado, CSP e impressão');
{
  const { page, ctx, erros } = await novaPagina();
  await page.keyboard.press('Tab');
  const foco = await page.evaluate(() => document.activeElement && document.activeElement.id);
  if (foco !== 'saltar') fail('teclado', `primeiro foco em "${foco}" e não na ligação «saltar»`); else ok('primeira paragem do teclado: «Saltar para o conteúdo»');
  await page.keyboard.press('Enter');
  const dentro = await page.evaluate(() => document.activeElement && document.activeElement.id);
  if (dentro !== 'conteudo') fail('teclado', 'a ligação «saltar» não leva ao conteúdo'); else ok('«saltar» leva ao conteúdo principal');
  const csp = await page.evaluate(() => document.querySelector('meta[http-equiv="Content-Security-Policy"]').content);
  if (/unsafe-inline|unsafe-eval/.test(csp)) fail('CSP', 'CSP permite inline/eval'); else ok('CSP sem unsafe-inline nem unsafe-eval');
  const inline = await page.evaluate(() => document.querySelectorAll('[style], script:not([src])').length);
  if (inline) fail('CSP', `${inline} elementos com estilo/script inline`); else ok('sem estilos nem scripts inline');
  const subRecursosExternos = await page.evaluate(() => [...document.querySelectorAll('[src], link[href]')].map(e => e.getAttribute('src') || e.getAttribute('href')).filter(u => /^https?:/.test(u)));
  if (subRecursosExternos.length) fail('privacidade', `pedidos externos de sub-recursos: ${subRecursosExternos.join(', ')}`); else ok('sem pedidos externos de sub-recursos');
  const linksExternos = await page.evaluate(() => [...document.querySelectorAll('a[href]')].map(a => ({ href: a.getAttribute('href'), rel: a.getAttribute('rel') || '' })).filter(x => /^https?:/.test(x.href)));
  const foraCne = linksExternos.filter(x => !/^https:\/\/([a-z0-9-]+\.)?escutismo\.pt(\/|$)/.test(x.href));
  const semRel = linksExternos.filter(x => !/\bnoopener\b/.test(x.rel) || !/\bnoreferrer\b/.test(x.rel));
  if (foraCne.length) fail('privacidade', `ligações externas fora de escutismo.pt: ${foraCne.map(x => x.href).join(', ')}`);
  else if (semRel.length) fail('segurança', `ligações externas sem rel="noopener noreferrer": ${semRel.map(x => x.href).join(', ')}`);
  else if (linksExternos.length < 5) fail('ferramentas-cne', `esperadas ligações oficiais CNE no rodapé (encontradas ${linksExternos.length})`);
  else ok(`${linksExternos.length} ligações oficiais *.escutismo.pt com rel="noopener noreferrer"`);
  await entrar(page, E.cons);
  await irPara(page, '/documentos/d2');
  await page.emulateMedia({ media: 'print' });
  const vis = await page.evaluate(() => ({ faixa: getComputedStyle(document.querySelector('.faixa')).display, nav: getComputedStyle(document.querySelector('#reservada')).display }));
  if (vis.faixa !== 'none' || vis.nav !== 'none') fail('impressão', 'faixa/navegação visíveis ao imprimir'); else ok('impressão sem faixa nem navegação');
  if (erros.length) fail('consola', erros.join(' | '));
  await ctx.close();
}

await browser.close();
server.close();
console.log(failures.length ? `\n${failures.length} falha(s)` : '\nTudo certo.');
process.exit(failures.length ? 1 : 0);
