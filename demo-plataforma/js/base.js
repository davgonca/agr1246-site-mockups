/* Base da interface: estado, sessão, rotas, ajudantes de DOM. Todo o conteúdo entra como TEXTO (nunca innerHTML). */
(function (root) {
  'use strict';
  var N = root.DEMO.nucleo, S = root.DEMO.dados, CFG = root.DEMO.config || {};
  var K_ESTADO = 'demo1246:v1', K_NOTAS = 'demo1246:notas', K_TOKEN = 'demo1246:token';
  var memoria = {};

  function ler(store, k) { try { return root[store].getItem(k); } catch (e) { return memoria[store + k] || null; } }
  function gravar(store, k, v) { try { root[store].setItem(k, v); } catch (e) { memoria[store + k] = v; } }
  function apagar(store, k) { try { root[store].removeItem(k); } catch (e) { delete memoria[store + k]; } }

  function randomBytes(n) { var a = new Uint8Array(n); root.crypto.getRandomValues(a); return Array.prototype.slice.call(a); }
  function carregar() {
    try {
      var t = ler('localStorage', K_ESTADO);
      if (t) {
        var e = JSON.parse(t);
        if (e && e.v === 1) {
          (e.publicacoes || []).forEach(function (p) { if (p.id === 'jornal-agrupamento' && p.nome === 'Voz do Estoril (jornal do Agrupamento)') p.nome = 'Impisa (jornal do Agrupamento)'; });
          (e.artigos || []).forEach(function (a) { if (a.equipa === 'Redação da Voz') a.equipa = 'Redação do Impisa'; });
          return e;
        }
      }
    } catch (x) { /* estado corrompido: recomeça */ }
    return S.criarSeed(N.hojeIso(Date.now()));
  }
  var estado, plataforma, correioVisto = 0;
  function criar(e) {
    estado = e;
    plataforma = N.createPlataforma(estado, { randomBytes: randomBytes, onChange: function (s) { gravar('localStorage', K_ESTADO, JSON.stringify(s)); } });
    gravar('localStorage', K_ESTADO, JSON.stringify(estado));
  }
  criar(carregar());

  /* ---------- DOM ---------- */
  function h(tag, props) {
    var el = document.createElement(tag);
    Object.keys(props || {}).forEach(function (k) {
      var v = props[k];
      if (v == null || v === false) return;
      if (k === 'class') el.className = v;
      else if (k === 'text') el.textContent = v;
      else if (k.indexOf('on') === 0) el.addEventListener(k.slice(2), v);
      else if (v === true) el.setAttribute(k, '');
      else el.setAttribute(k, v);
    });
    for (var i = 2; i < arguments.length; i++) acrescentar(el, arguments[i]);
    return el;
  }
  function acrescentar(el, c) {
    if (c == null || c === false) return;
    if (Array.isArray(c)) { c.forEach(function (x) { acrescentar(el, x); }); return; }
    el.appendChild(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  function $(sel) { return document.querySelector(sel); }

  /* ---------- formatação ---------- */
  var DIAS = ['domingo', 'segunda-feira', 'terça-feira', 'quarta-feira', 'quinta-feira', 'sexta-feira', 'sábado'];
  function fmtData(iso) { return N.dataLonga(iso); }
  function fmtDia(iso) { return DIAS[new Date(iso + 'T00:00:00Z').getUTCDay()] + ', ' + N.dataLonga(iso); }
  function fmtQuando(iso) {
    try { return new Date(iso).toLocaleString('pt-PT', { dateStyle: 'long', timeStyle: 'short', timeZone: 'Europe/Lisbon' }); } catch (e) { return iso; }
  }
  function paragrafos(texto) { return String(texto).split(/\n{2,}/).map(function (p) { return h('p', { text: p }); }); }
  function chipSeccao(id) { return h('span', { class: 'chip sec-' + id, text: N.NOMES_SECCAO[id] || id }); }
  var ESTADO_CLASSE = { 'Publicado': 'est-ok', 'Aprovada': 'est-ok', 'Em aprovação': 'est-pend', 'Submetido': 'est-pend', 'Rascunho': 'est-neutro', 'Devolvido': 'est-erro' };
  function chipEstado(e) { return h('span', { class: 'chip ' + (ESTADO_CLASSE[e] || 'est-neutro'), text: e }); }
  var TIPO_NOME = { 'OS': 'Ordem de serviço', 'CIR': 'Circular', 'ATA-CA': 'Ata do Conselho de Agrupamento', 'ATA-DIR': 'Ata da Direção' };
  function larguraClasse(pct) { return 'l-' + (Math.round(pct / 10) * 10); }

  /* ---------- mensagens e anúncios ---------- */
  function limparAviso() { $('#mensagem').replaceChildren(); }
  function aviso(tipo, conteudo, focar) {
    var caixa = h('div', { class: 'aviso ' + tipo });
    if (Array.isArray(conteudo) && conteudo.length > 1) caixa.appendChild(h('ul', {}, conteudo.map(function (t) { return h('li', { text: t }); })));
    else caixa.appendChild(h('p', { text: Array.isArray(conteudo) ? conteudo[0] : conteudo }));
    $('#mensagem').replaceChildren(caixa);
    if (focar) $('#mensagem').focus();
  }
  var pendente = null;
  function avisoDepois(tipo, conteudo) { pendente = [tipo, conteudo]; }
  function anunciar(t) { var a = $('#avisos'); a.textContent = ''; setTimeout(function () { a.textContent = t; }, 30); }

  /* ---------- sessão e API ---------- */
  var sessaoAtual = null;
  function token() { return ler('sessionStorage', K_TOKEN); }
  function api(acao, dados) {
    var r = plataforma.handle(acao, token(), dados || {});
    if (estado.caixa.length !== correioVisto) atualizarCorreio();
    if (r.erro === 'sessao_expirada' && token()) {
      apagar('sessionStorage', K_TOKEN); sessaoAtual = null;
      atualizarCasca();
      avisoDepois('atencao', 'A sessão terminou. Entre outra vez.');
      ir('#/entrar');
    }
    return r;
  }
  function atualizarSessao() {
    sessaoAtual = null;
    if (!token()) return;
    var r = plataforma.handle('eu', token(), {});
    if (r.ok) sessaoAtual = r.utilizador; else apagar('sessionStorage', K_TOKEN);
  }
  function iniciarSessao(t) { gravar('sessionStorage', K_TOKEN, t); atualizarSessao(); atualizarCasca(); }
  function terminarSessao() { plataforma.handle('sair', token(), {}); apagar('sessionStorage', K_TOKEN); sessaoAtual = null; atualizarCasca(); }
  function sessao() { return sessaoAtual; }
  function ehEditor() {
    if (!sessaoAtual) return false;
    if (sessaoAtual.papel === 'direcao') return true;
    return estado.publicacoes.some(function (p) { return p.editor === sessaoAtual.email; });
  }

  /* ---------- rotas ---------- */
  var rotas = [];
  function rota(padrao, nivel, fn) {
    var chaves = [];
    var re = new RegExp('^' + padrao.replace(/:([a-z]+)/g, function (m, k) { chaves.push(k); return '([^/]+)'; }) + '/?$');
    var nova = { padrao: padrao, re: re, chaves: chaves, nivel: nivel, fn: fn };
    for (var i = 0; i < rotas.length; i++) if (rotas[i].padrao === padrao) { rotas[i] = nova; return; }
    rotas.push(nova);
  }
  function ir(hash) { if (location.hash === hash) renderizar(false); else location.hash = hash; }

  function vistaSimples(titulo, filhos) { return { titulo: titulo, nodo: h('div', { class: 'centro' }, h('h1', { text: titulo }), filhos) }; }
  function vistaPrecisaEntrar() {
    return vistaSimples('Precisa de entrar', [h('p', { text: 'Esta página é só para conselheiros. Entre com o seu email para continuar.' }), h('p', {}, h('a', { class: 'btn', href: '#/entrar', text: 'Entrar' }))]);
  }
  function vistaSemPermissao() {
    return vistaSimples('Sem permissão', [h('p', { text: 'Esta página é só para a Direção. A plataforma verifica isto no servidor, não apenas no ecrã.' }), h('p', {}, h('a', { class: 'btn btn-sec', href: '#/area', text: 'Voltar à área reservada' }))]);
  }
  function vistaNaoEncontrada() {
    return vistaSimples('Página não encontrada', [h('p', {}, h('a', { class: 'btn', href: '#/', text: 'Ir para o início' }))]);
  }

  var renderSeq = 0;
  function renderizar(primeira) {
    var meuSeq = ++renderSeq;
    limparAviso();
    var tinhaAviso = !!pendente;
    var caminho = (location.hash || '#/').slice(1).split('?')[0] || '/';
    var m = null, params = {};
    for (var i = 0; i < rotas.length && !m; i++) {
      var r = rotas[i].re.exec(caminho);
      if (r) { m = rotas[i]; m.chaves.forEach(function (k, j) { params[k] = decodeURIComponent(r[j + 1]); }); }
    }
    atualizarSessao();
    var vista;
    if (!m) vista = vistaNaoEncontrada();
    else if (m.nivel !== 'publico' && !sessaoAtual) vista = vistaPrecisaEntrar();
    else if (m.nivel === 'direcao' && sessaoAtual.papel !== 'direcao') vista = vistaSemPermissao();
    else vista = m.fn(params);
    var main = $('#conteudo');
    var mudouRota = caminho !== ultimoCaminho;
    ultimoCaminho = caminho;
    function aplicar() {
      if (meuSeq !== renderSeq) return;
      main.replaceChildren(vista.nodo);
      main.setAttribute('data-rota-atual', caminho);
      document.title = vista.titulo + (CFG.sufixoTitulo || ' · Demonstração · Agr. 1246');
      atualizarCasca(caminho);
      if (CFG.aoRenderizar) CFG.aoRenderizar(caminho);
      window.scrollTo(0, 0);
      if (pendente) { aviso(pendente[0], pendente[1], true); pendente = null; }
    }
    function focarTitulo() {
      if (meuSeq !== renderSeq || primeira || tinhaAviso) return;
      if (document.activeElement && main.contains(document.activeElement)) return;
      var h1 = main.querySelector('h1');
      if (h1) { h1.setAttribute('tabindex', '-1'); h1.focus(); }
    }
    var querVT = !primeira && mudouRota && CFG.transicaoVista && typeof document.startViewTransition === 'function'
      && document.documentElement.getAttribute('data-movimento') !== 'pausado'
      && (!root.matchMedia || root.matchMedia('(prefers-reduced-motion: no-preference)').matches);
    if (querVT) {
      var tr = document.startViewTransition(aplicar);
      if (tr) {
        if (tr.ready) tr.ready.catch(function () {});
        if (tr.finished) tr.finished.catch(function () {});
        if (tr.updateCallbackDone) tr.updateCallbackDone.then(focarTitulo, focarTitulo);
        else focarTitulo();
      } else {
        focarTitulo();
      }
    } else {
      aplicar();
      focarTitulo();
    }
  }

  /* ---------- casca: navegação, sessão, correio ---------- */
  var ultimoCaminho = '/';
  function link(href, texto, caminho, exato) {
    var alvo = href.slice(1);
    var atual = exato ? caminho === alvo : (caminho === alvo || caminho.indexOf(alvo + '/') === 0);
    return h('li', {}, h('a', { href: href, 'aria-current': atual ? 'page' : null, text: texto }));
  }
  function atualizarCasca(caminho) {
    if (caminho) ultimoCaminho = caminho;
    caminho = ultimoCaminho;
    var pub = CFG.navPublica ? CFG.navPublica(link, caminho, !!sessaoAtual) :
      [link('#/', 'Início', caminho, true), link('#/calendario', 'Calendário', caminho), link('#/noticias', 'Notícias', caminho), link('#/jornais', 'Jornais', caminho)];
    if (!CFG.navPublica && !sessaoAtual) pub.push(link('#/entrar', 'Entrar', caminho));
    $('#nav-publica').replaceChildren.apply($('#nav-publica'), pub);
    var res = $('#reservada');
    if (sessaoAtual) {
      var its = CFG.navReservada ? CFG.navReservada(link, caminho, sessaoAtual, ehEditor()) : [link('#/area', 'Início da área', caminho, true), link('#/documentos', 'Documentos', caminho), link('#/calendario-interno', 'Calendário completo', caminho),
        link('#/escrever', 'Escrever artigo', caminho), link('#/meus-artigos', 'Os meus artigos', caminho)];
      if (!CFG.navReservada && ehEditor()) its.push(link('#/revisao', 'Revisão de artigos', caminho));
      if (!CFG.navReservada && sessaoAtual.papel === 'direcao') its.push(link('#/direcao', 'Painel da Direção', caminho));
      $('#nav-reservada').replaceChildren.apply($('#nav-reservada'), its);
      res.hidden = false;
      $('#sessao-info').textContent = 'Sessão: ' + sessaoAtual.nome + ' (' + (sessaoAtual.papel === 'direcao' ? 'Direção' : 'Conselheiro') + ')';
      $('#btn-sair').hidden = false;
    } else {
      res.hidden = true; $('#sessao-info').textContent = 'Sem sessão (visitante)'; $('#btn-sair').hidden = true;
    }
    atualizarCorreio();
  }
  function atualizarCorreio() {
    var n = estado.caixa.length;
    $('#n-correio').textContent = '(' + n + ')';
    var lista = $('#lista-correio');
    lista.replaceChildren();
    if (!n) lista.appendChild(h('p', { text: 'Sem mensagens.' }));
    estado.caixa.slice().reverse().forEach(function (m) {
      var cod = /([2-9A-HJKMNP-Z]{4}-[2-9A-HJKMNP-Z]{4})/.exec(m.corpo);
      lista.appendChild(h('article', { class: 'email-sim' },
        h('h3', { text: 'Para: ' + m.para }),
        h('p', { class: 'pequeno', text: fmtQuando(m.quando) + ' · Assunto: ' + m.assunto }),
        h('p', { text: m.corpo }),
        cod ? h('p', {}, 'Código: ', h('span', { class: 'codigo', text: cod[1] })) : null));
    });
    if (n) lista.appendChild(h('button', { type: 'button', class: 'btn btn-sec', onclick: function () { estado.caixa.length = 0; correioVisto = 0; gravar('localStorage', K_ESTADO, JSON.stringify(estado)); atualizarCorreio(); } }, 'Limpar caixa'));
    if (n > correioVisto) { abrirCorreio(true); anunciar('Chegou um email simulado à caixa de correio.'); }
    correioVisto = n;
  }
  function abrirCorreio(abrir) {
    $('#painel-correio').hidden = !abrir; $('#btn-correio').setAttribute('aria-expanded', abrir ? 'true' : 'false');
  }

  function repor() {
    apagar('sessionStorage', K_TOKEN); sessaoAtual = null; correioVisto = 0;
    criar(S.criarSeed(N.hojeIso(Date.now())));
    abrirCorreio(false);
  }
  function notas() { try { return JSON.parse(ler('localStorage', K_NOTAS) || '{}'); } catch (e) { return {}; } }
  function guardarNotas(o) { gravar('localStorage', K_NOTAS, JSON.stringify(o)); }

  function iniciar() {
    $('#saltar').addEventListener('click', function (ev) { ev.preventDefault(); $('#conteudo').focus(); });
    $('#btn-correio').addEventListener('click', function () { abrirCorreio($('#painel-correio').hidden); });
    $('#btn-sair').addEventListener('click', function () { terminarSessao(); avisoDepois('sucesso', 'Sessão terminada.'); ir('#/'); });
    window.addEventListener('hashchange', function () { renderizar(false); });
    renderizar(true);
  }

  root.DEMO.ui = {
    h: h, $: $, api: api, avisoDepois: avisoDepois, rota: rota, ir: ir, iniciar: iniciar, aviso: aviso, limparAviso: limparAviso, anunciar: anunciar,
    sessao: sessao, iniciarSessao: iniciarSessao, ehEditor: ehEditor, repor: repor, renderizar: renderizar, abrirCorreio: abrirCorreio,
    fmtData: fmtData, fmtDia: fmtDia, fmtQuando: fmtQuando, paragrafos: paragrafos, chipSeccao: chipSeccao, chipEstado: chipEstado,
    TIPO_NOME: TIPO_NOME, larguraClasse: larguraClasse, notas: notas, guardarNotas: guardarNotas, vistaSimples: vistaSimples,
    estado: function () { return estado; }, guardar: function () { gravar('localStorage', K_ESTADO, JSON.stringify(estado)); }, N: N
  };
})(window);
