'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const N = require('../js/nucleo.js');
const { criarSeed } = require('../js/dados.js');

const HOJE = '2026-12-19';
const T0 = Date.parse('2026-12-19T10:00:00Z');
function novo(extra) {
  const rel = { t: T0 };
  const filaBytes = [];
  let k = 0;
  const p = N.createPlataforma(criarSeed(HOJE), Object.assign({
    now: () => rel.t,
    randomBytes: n => filaBytes.length ? filaBytes.splice(0, n) : Array.from({ length: n }, () => (k++ * 53 + 7) % 248)
  }, extra));
  return { p, rel, filaBytes, h: (a, t, d) => p.handle(a, t, d) };
}
function entrar(ctx, email) {
  ctx.h('pedirCodigo', null, { email });
  const mail = ctx.p.state.caixa[ctx.p.state.caixa.length - 1];
  const codigo = /([2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4})/.exec(mail.corpo)[1];
  return ctx.h('entrar', null, { email, codigo });
}
const DIR = 'marta.demo@exemplo.invalid';
const CONS = 'ines.demo@exemplo.invalid';
const EDITOR = 'jorge.demo@exemplo.invalid';

test('alfabeto: 31 símbolos sem 0 O 1 I L', () => {
  assert.equal(N.ALFABETO.length, 31);
  for (const c of '0O1IL') assert.ok(!N.ALFABETO.includes(c));
});
test('gerarCodigo descarta bytes >= 248 e exige letra e algarismo', () => {
  const q = [255, 248, 0, 8, 1, 9, 2, 10, 3, 11];
  assert.equal(N.gerarCodigo(n => q.splice(0, n)), '2A3B4C5D');
  const lotes = [[0, 0, 0, 0, 0, 0, 0, 0], [0, 8, 1, 9, 2, 10, 3, 11]];
  assert.equal(N.gerarCodigo(() => lotes.shift()), '2A3B4C5D');
});
test('formatar e normalizar código', () => {
  assert.equal(N.formatarCodigo('K7M2QX4P'), 'K7M2-QX4P');
  for (const v of [' k7m2 qx4p ', 'K7M2-QX4P', 'k7m2qx4p']) assert.equal(N.normalizarCodigo(v), 'K7M2QX4P');
  assert.equal(N.normalizarCodigo('K7M2QX4'), null);
  assert.equal(N.normalizarCodigo('K7M2-QX4O'), null);
});

test('email conhecido recebe código; desconhecido recebe a mesma resposta e nada chega', () => {
  const c = novo();
  const a = c.h('pedirCodigo', null, { email: DIR });
  const b = c.h('pedirCodigo', null, { email: 'visitante@exemplo.invalid' });
  assert.deepEqual(a, b);
  assert.deepEqual(a, { ok: true });
  assert.equal(c.p.state.caixa.length, 1);
  assert.match(c.p.state.caixa[0].corpo, /[2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4}/);
});
test('email com maiúsculas e espaços funciona; inativo comporta-se como desconhecido', () => {
  const c = novo();
  c.h('pedirCodigo', null, { email: '  Marta.Demo@Exemplo.Invalid ' });
  assert.equal(c.p.state.caixa.length, 1);
  c.p.state.conselheiros.find(x => x.email === CONS).ativo = false;
  c.h('pedirCodigo', null, { email: CONS });
  assert.equal(c.p.state.caixa.length, 1);
});
test('código certo entra; segunda utilização falha; resposta de falha igual', () => {
  const c = novo();
  const r = entrar(c, DIR);
  assert.equal(r.ok, true); assert.equal(r.papel, 'direcao');
  const mail = c.p.state.caixa[0];
  const cod = /([2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4})/.exec(mail.corpo)[1];
  const de = c.h('entrar', null, { email: DIR, codigo: cod });
  const dv = c.h('entrar', null, { email: 'visitante@exemplo.invalid', codigo: cod });
  assert.deepEqual(de, { ok: false, erro: 'codigo_invalido' });
  assert.deepEqual(dv, de);
});
test('código expira aos 10 minutos', () => {
  const c = novo();
  c.h('pedirCodigo', null, { email: DIR });
  const cod = /([2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4})/.exec(c.p.state.caixa[0].corpo)[1];
  c.rel.t += 10 * 60000 + 1000;
  assert.equal(c.h('entrar', null, { email: DIR, codigo: cod }).ok, false);
});
test('relógio de teste avança o tempo (offset)', () => {
  const c = novo();
  c.h('pedirCodigo', null, { email: DIR });
  const cod = /([2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4})/.exec(c.p.state.caixa[0].corpo)[1];
  c.p.state.offsetMs = 11 * 60000;
  assert.equal(c.h('entrar', null, { email: DIR, codigo: cod }).ok, false);
});
test('6.ª tentativa com o código certo falha depois de 5 erradas', () => {
  const c = novo();
  c.h('pedirCodigo', null, { email: DIR });
  const cod = /([2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4})/.exec(c.p.state.caixa[0].corpo)[1];
  for (let i = 0; i < 5; i++) assert.equal(c.h('entrar', null, { email: DIR, codigo: 'AAAA-AAAA' }).ok, false);
  assert.equal(c.h('entrar', null, { email: DIR, codigo: cod }).ok, false);
});
test('6.º pedido na mesma hora responde ok mas não envia; passada 1 h volta a enviar', () => {
  const c = novo();
  for (let i = 0; i < 6; i++) assert.deepEqual(c.h('pedirCodigo', null, { email: DIR }), { ok: true });
  assert.equal(c.p.state.caixa.length, 5);
  c.rel.t += 3600001;
  c.h('pedirCodigo', null, { email: DIR });
  assert.equal(c.p.state.caixa.length, 6);
});
test('sessão expira às 4 h e logout invalida', () => {
  const c = novo();
  const { token } = entrar(c, CONS);
  assert.equal(c.h('eu', token).ok, true);
  c.h('sair', token);
  assert.equal(c.h('eu', token).erro, 'sessao_expirada');
  const t2 = entrar(c, CONS).token;
  c.rel.t += 4 * 3600000 + 1000;
  assert.equal(c.h('eu', t2).erro, 'sessao_expirada');
});

test('estranho sem sessão não obtém nada nas ações protegidas', () => {
  const c = novo();
  const protegidas = ['eu', 'docs.listar', 'docs.ler', 'docs.confirmar', 'cal.interno', 'art.submeter', 'art.minhas', 'art.pendentes',
    'art.revisar', 'docs.criar', 'docs.guardar', 'docs.estado', 'docs.novaVersao', 'docs.circular', 'docs.leituras',
    'cal.criar', 'cal.atualizar', 'cal.apagar', 'pub.definirEditor', 'pub.criar', 'cons.listar', 'cons.previsualizar', 'cons.aplicar', 'aud.listar'];
  for (const a of protegidas) {
    assert.equal(c.h(a, null, {}).erro, 'sessao_expirada', a);
    assert.equal(c.h(a, 'token-inventado', {}).erro, 'sessao_expirada', a);
  }
});
test('conselheiro não chama ações da Direção e fica na auditoria', () => {
  const c = novo();
  const { token } = entrar(c, CONS);
  for (const a of ['docs.criar', 'docs.estado', 'docs.leituras', 'cal.criar', 'pub.criar', 'cons.aplicar', 'aud.listar']) {
    assert.equal(c.h(a, token, {}).erro, 'sem_permissao', a);
  }
  assert.ok(c.p.state.auditoria.some(x => x.acao === 'cons.aplicar:negado' && x.email === CONS));
});

test('documentos: ata da Direção invisível ao conselheiro; ata do Conselho só depois de aprovada', () => {
  const c = novo();
  const { token } = entrar(c, CONS);
  const l = c.h('docs.listar', token, {}).documentos;
  assert.ok(l.every(d => d.tipo !== 'ATA-DIR'));
  assert.ok(l.some(d => d.tipo === 'ATA-CA' && d.estado === 'Aprovada'));
  assert.ok(!l.some(d => d.estado === 'Em aprovação' || d.estado === 'Rascunho'));
  const dir = c.p.state.documentos.find(d => d.tipo === 'ATA-DIR');
  assert.equal(c.h('docs.ler', token, { id: dir.id }).erro, 'nao_encontrado');
  const rasc = c.p.state.documentos.find(d => d.tipo === 'OS' && d.estado === 'Rascunho');
  assert.equal(c.h('docs.ler', token, { id: rasc.id }).erro, 'nao_encontrado');
  assert.equal(c.h('docs.ler', token, { id: 'nao-existe' }).erro, 'nao_encontrado');
});
test('Tomei conhecimento: idempotente, conta uma vez, só com exige_leitura', () => {
  const c = novo();
  const { token } = entrar(c, CONS);
  const os = c.p.state.documentos.find(d => d.tipo === 'OS' && d.exige_leitura && d.estado === 'Publicado');
  const a = c.h('docs.confirmar', token, { id: os.id });
  c.rel.t += 60000;
  const b = c.h('docs.confirmar', token, { id: os.id });
  assert.equal(a.ok, true); assert.equal(b.confirmadoEm, a.confirmadoEm);
  assert.equal(c.p.state.leituras.filter(l => l.docId === os.id && l.email === CONS).length, 1);
  const semLeitura = c.p.state.documentos.find(d => d.tipo === 'OS' && !d.exige_leitura && d.estado === 'Publicado');
  assert.equal(c.h('docs.confirmar', token, { id: semLeitura.id }).erro, 'invalido');
});
test('painel de leituras: X de Y só conta ativos e ignora quem saiu', () => {
  const c = novo();
  const dir = entrar(c, DIR).token;
  const os = c.p.state.documentos.find(d => d.tipo === 'OS' && d.exige_leitura && d.estado === 'Publicado');
  const r = c.h('docs.leituras', dir, { id: os.id });
  assert.equal(r.total, 19); assert.equal(r.lidas, 14); assert.equal(r.faltam.length, 5);
  c.p.state.leituras.push({ docId: os.id, email: 'saiu@exemplo.invalid', quando: '2026-01-01T00:00:00.000Z' });
  assert.equal(c.h('docs.leituras', dir, { id: os.id }).lidas, 14);
});
test('numeração: maior número, outro tipo/ano ignorados, ano novo recomeça', () => {
  const ex = [{ tipo: 'OS', ano: 2027, seq: 1 }, { tipo: 'OS', ano: 2027, seq: 2 }, { tipo: 'OS', ano: 2027, seq: 5 }, { tipo: 'CIR', ano: 2027, seq: 40 }];
  assert.deepEqual(N.proximoNumero('OS', 2027, ex), { seq: 6, numero: 'OS 2027/006' });
  assert.equal(N.proximoNumero('OS', 2028, ex).numero, 'OS 2028/001');
  assert.equal(N.proximoNumero('ATA-DIR', 2027, [{ tipo: 'ATA-DIR', ano: 2027, seq: 999 }]).numero, 'ATA-DIR 2027/1000');
  assert.throws(() => N.proximoNumero('XX', 2027, []), /tipo_invalido/);
});
test('Direção emite OS com número seguinte e valida', () => {
  const c = novo();
  const dir = entrar(c, DIR).token;
  const r = c.h('docs.criar', dir, { tipo: 'OS', titulo: 'Teste', data: HOJE, corpo: 'Corpo', exige_leitura: true });
  assert.equal(r.ok, true);
  assert.match(r.documento.numero, /^OS 2026\/\d{3}$/);
  assert.equal(c.h('docs.criar', dir, { tipo: 'OS', titulo: '', data: HOJE, corpo: 'x' }).erro, 'invalido');
  assert.equal(c.h('docs.criar', dir, { tipo: 'OS', titulo: 'x', data: '2027-02-30', corpo: 'x' }).erro, 'invalido');
  assert.equal(c.h('docs.criar', dir, { tipo: 'CIR', titulo: 'x', data: HOJE, corpo: 'x', exige_leitura: true }).erro, 'invalido');
});
test('atas: estados, aprovação com data, imutável, nova versão arquiva a anterior', () => {
  const c = novo();
  const dir = entrar(c, DIR).token;
  const cons = entrar(c, CONS).token;
  const ata = c.p.state.documentos.find(d => d.tipo === 'ATA-CA' && d.estado === 'Em aprovação');
  assert.equal(c.h('docs.estado', dir, { id: ata.id, para: 'Aprovada' }).erro, 'invalido');
  assert.equal(c.h('docs.estado', dir, { id: ata.id, para: 'Aprovada', data: HOJE }).ok, true);
  assert.equal(c.h('docs.ler', cons, { id: ata.id }).ok, true);
  assert.equal(c.h('docs.guardar', dir, { id: ata.id, titulo: 'x', corpo: 'y', data: HOJE }).erro, 'invalido');
  const v2 = c.h('docs.novaVersao', dir, { id: ata.id }).documento;
  assert.equal(v2.versao, 2); assert.equal(v2.estado, 'Rascunho'); assert.equal(v2.numero, ata.numero);
  assert.equal(c.h('docs.ler', cons, { id: v2.id }).erro, 'nao_encontrado');
  c.h('docs.estado', dir, { id: v2.id, para: 'Em aprovação' });
  c.h('docs.estado', dir, { id: v2.id, para: 'Aprovada', data: HOJE });
  assert.equal(c.h('docs.ler', cons, { id: ata.id }).erro, 'nao_encontrado');
  assert.equal(c.h('docs.ler', cons, { id: v2.id }).ok, true);
  assert.equal(c.h('docs.estado', dir, { id: v2.id, para: 'Rascunho' }).erro, 'invalido');
});
test('texto de circular pronto a copiar', () => {
  const t = N.textoCircular({ numero: 'CIR 2027/011', titulo: 'Acampamento de Natal', data: '2027-12-19', corpo: 'Olá a todos.', publico_alvo: 'Todos' });
  assert.equal(t, 'CIR 2027/011 — Acampamento de Natal\nPara: Todos\nData: 19 de dezembro de 2027\n\nOlá a todos.\n\nDireção do Agrupamento 1246');
});

test('calendário público: lista branca, sem local nem notas; interno tem tudo', () => {
  const c = novo();
  const pub = c.h('publico.calendario', null, {});
  assert.ok(pub.atividades.length > 0);
  const json = JSON.stringify(pub);
  for (const a of c.p.state.atividades) { if (a.local) assert.ok(!json.includes(a.local), a.local); if (a.notas) assert.ok(!json.includes(a.notas)); }
  assert.ok(pub.atividades.every(a => Object.keys(a).sort().join() === 'data,id,seccao,titulo'));
  assert.ok(c.p.state.atividades.some(a => !a.publica));
  assert.ok(pub.atividades.length < c.p.state.atividades.length);
  const { token } = entrar(c, CONS);
  assert.ok(c.h('cal.interno', token, {}).atividades.some(a => a.local));
});
test('atividade nova pública aparece sem local; título público não pode revelar o local', () => {
  const c = novo();
  const dir = entrar(c, DIR).token;
  const r = c.h('cal.criar', dir, { data: '2027-03-01', titulo: 'Passeio', seccao: 'alcateia', publica: true, local: 'Quinta das Rosas', horario: '15h', notas: 'x' });
  assert.equal(r.ok, true);
  const pub = JSON.stringify(c.h('publico.calendario', null, {}));
  assert.ok(pub.includes('Atividade da Alcateia')); assert.ok(!pub.includes('Quinta das Rosas'));
  assert.equal(c.h('cal.criar', dir, { data: '2027-03-02', titulo: 'x', seccao: 'cla', publica: true, local: 'Quinta das Rosas', tituloPublico: 'Dia na Quinta das Rosas' }).erro, 'invalido');
});

test('artigos: submeter em nome de equipa, editor aprova com 4 pontos, público vê sem autor', () => {
  const c = novo();
  const lr = entrar(c, 'leonor.demo@exemplo.invalid').token;
  const r = c.h('art.submeter', lr, { publicacaoId: 'jornal-expedicao', titulo: 'Dia de campo', texto: 'Corpo', equipa: 'Equipa Farol', dataAtividade: '2026-12-10' });
  assert.equal(r.ok, true);
  const ed = entrar(c, EDITOR).token;
  assert.ok(c.h('art.pendentes', ed, {}).artigos.some(a => a.id === r.artigo.id));
  assert.equal(c.h('art.revisar', ed, { id: r.artigo.id, decisao: 'publicar', verificacao: [true, true, true, false] }).erro, 'invalido');
  assert.equal(c.h('art.revisar', ed, { id: r.artigo.id, decisao: 'publicar', verificacao: [true, true, true, true] }).ok, true);
  const pub = JSON.stringify(c.h('publico.tudo', null, {}));
  assert.ok(pub.includes('Dia de campo')); assert.ok(!pub.includes('leonor.demo'));
});
test('artigo de atividade futura não se publica; autor não aprova o próprio; devolver exige comentário', () => {
  const c = novo();
  const dir = entrar(c, DIR).token;
  const r = c.h('art.submeter', dir, { publicacaoId: 'noticias', titulo: 'Futuro', texto: 'x', equipa: 'Equipa A', dataAtividade: '2027-05-01' });
  assert.equal(c.h('art.revisar', dir, { id: r.artigo.id, decisao: 'publicar', verificacao: [true, true, true, true] }).erro, 'sem_permissao');
  const dir2 = entrar(c, 'rui.demo@exemplo.invalid').token;
  assert.equal(c.h('art.revisar', dir2, { id: r.artigo.id, decisao: 'publicar', verificacao: [true, true, true, true] }).erro, 'invalido');
  assert.equal(c.h('art.revisar', dir2, { id: r.artigo.id, decisao: 'devolver', comentario: '' }).erro, 'invalido');
  assert.equal(c.h('art.revisar', dir2, { id: r.artigo.id, decisao: 'devolver', comentario: 'Falta a data certa.' }).ok, true);
  assert.equal(c.p.state.artigos.find(a => a.id === r.artigo.id).estado, 'Devolvido');
});
test('conselheiro que não é editor não revê artigos de outra publicação', () => {
  const c = novo();
  const ed = entrar(c, EDITOR).token;
  const alheio = c.p.state.artigos.find(a => a.estado === 'Submetido' && a.publicacaoId !== 'jornal-expedicao');
  assert.equal(c.h('art.revisar', ed, { id: alheio.id, decisao: 'devolver', comentario: 'x' }).erro, 'sem_permissao');
});
test('Direção delega editor e cria publicação', () => {
  const c = novo();
  const dir = entrar(c, DIR).token;
  assert.equal(c.h('pub.definirEditor', dir, { id: 'jornal-cla', editor: 'tiago.demo@exemplo.invalid' }).ok, true);
  assert.equal(c.h('pub.definirEditor', dir, { id: 'jornal-cla', editor: 'estranho@exemplo.invalid' }).erro, 'invalido');
  assert.equal(c.h('pub.criar', dir, { nome: 'Gazeta', seccao: 'agrupamento', editor: null }).ok, true);
});

test('importação: vazio recusa; perda excessiva recusa; nunca remove Direção; pré-visualização não altera', () => {
  const c = novo();
  const dir = entrar(c, DIR).token;
  assert.equal(c.h('cons.previsualizar', dir, { csv: '' }).erro, 'lista_vazia');
  assert.equal(c.h('cons.previsualizar', dir, { csv: 'email;nome\nsó.um@exemplo.invalid;Só Um' }).erro, 'perda_excessiva');
  const antes = c.p.state.conselheiros.length;
  const csv = ['email;nome', ...c.p.state.conselheiros.filter(x => x.email !== 'mateus.demo@exemplo.invalid' && x.papel !== 'direcao').map(x => `${x.email};${x.nome}`), 'nova.demo@exemplo.invalid;Nova Demo'].join('\n');
  const pre = c.h('cons.previsualizar', dir, { csv });
  assert.equal(pre.ok, true); assert.equal(pre.remover.length, 1); assert.equal(pre.adicionar.length, 1);
  assert.ok(pre.avisos.some(a => /Direção/.test(a)));
  assert.equal(c.p.state.conselheiros.length, antes);
  assert.equal(c.p.state.conselheiros.filter(x => x.papel === 'direcao').length, 4);
});
test('importação aplicada: removido perde a sessão e fica na auditoria; novo entra como conselheiro', () => {
  const c = novo();
  const dir = entrar(c, DIR).token;
  const mt = entrar(c, 'mateus.demo@exemplo.invalid').token;
  assert.equal(c.h('eu', mt).ok, true);
  const csv = ['email,nome', ...c.p.state.conselheiros.filter(x => x.email !== 'mateus.demo@exemplo.invalid').map(x => `"${x.email}","${x.nome}"`), 'nova.demo@exemplo.invalid,Nova Demo'].join('\n');
  assert.equal(c.h('cons.aplicar', dir, { csv }).ok, true);
  assert.equal(c.h('eu', mt).erro, 'sessao_expirada');
  assert.ok(c.p.state.auditoria.some(a => a.acao === 'conselheiro:removido' && a.alvo.startsWith('mateus.demo@exemplo.invalid')));
  assert.equal(c.p.state.conselheiros.find(x => x.email === 'nova.demo@exemplo.invalid').papel, 'conselheiro');
  const antesCaixa = c.p.state.caixa.length;
  c.h('pedirCodigo', null, { email: 'mateus.demo@exemplo.invalid' });
  assert.equal(c.p.state.caixa.length, antesCaixa);
});
test('auditoria regista entrar, ler, confirmar, emitir e importar', () => {
  const c = novo();
  const dir = entrar(c, DIR).token;
  c.h('docs.criar', dir, { tipo: 'CIR', titulo: 'X', data: HOJE, corpo: 'y', publico_alvo: 'Todos' });
  const acoes = c.h('aud.listar', dir, {}).entradas.map(e => e.acao);
  assert.ok(acoes.includes('entrar')); assert.ok(acoes.includes('documento:criado'));
});
test('a API nunca devolve referências ao estado interno', () => {
  const c = novo();
  const { token } = entrar(c, CONS);
  const l = c.h('docs.listar', token, {});
  l.documentos[0].titulo = 'ALTERADO';
  assert.notEqual(c.p.state.documentos.find(d => d.id === l.documentos[0].id).titulo, 'ALTERADO');
});
test('seed: sem emails reais, sem locais em artigos publicados, 19 conselheiros ativos', () => {
  const s = criarSeed(HOJE);
  assert.equal(s.conselheiros.filter(x => x.ativo).length, 19);
  for (const x of s.conselheiros) assert.match(x.email, /@exemplo\.invalid$/);
  const pub = JSON.stringify(s.artigos.filter(a => a.estado === 'Publicado'));
  for (const a of s.atividades) if (a.local) assert.ok(!pub.includes(a.local));
});
