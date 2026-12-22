/* Controlo de movimento (WCAG 2.2.2) e tipografia cinética com baseline estável (inspirado em Leonxlnx/cinetic).
   Não altera localStorage nem sessionStorage ao carregar a página; só guarda preferência quando a pessoa carrega no botão. */
(function (root) {
  'use strict';
  var K_MOV = 'cinetico1246:mov';
  var PALAVRAS = ['aventura.', 'equipa.', 'serviço.', 'comunidade.'];
  var timer = null, idx = 0, alvoAtual = null;

  function prefereReduzido() {
    return root.matchMedia && root.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }
  function estaPausado() {
    return root.document.documentElement.getAttribute('data-movimento') === 'pausado';
  }
  function anunciar(msg) {
    if (root.DEMO && root.DEMO.ui && root.DEMO.ui.anunciar) root.DEMO.ui.anunciar(msg);
  }
  function atualizarBotao() {
    var btn = root.document.getElementById('btn-movimento');
    if (!btn) return;
    btn.textContent = estaPausado() ? 'Retomar movimento' : 'Pausar movimento';
  }
  function definirPausa(pausar, persistir) {
    if (pausar) root.document.documentElement.setAttribute('data-movimento', 'pausado');
    else root.document.documentElement.removeAttribute('data-movimento');
    if (persistir) {
      try { root.sessionStorage.setItem(K_MOV, pausar ? 'pausado' : 'ativo'); } catch (e) { /* modo privado */ }
    }
    atualizarBotao();
    if (pausar) {
      pararPalavra();
      if (alvoAtual) { alvoAtual.classList.remove('palavra-sair'); alvoAtual.textContent = PALAVRAS[0]; }
      anunciar('Movimento pausado.');
    } else {
      if (alvoAtual) iniciarPalavra(alvoAtual);
      anunciar('Movimento retomado.');
    }
  }

  function pararPalavra() {
    if (timer) { root.clearInterval(timer); timer = null; }
  }
  function iniciarPalavra(el) {
    pararPalavra();
    alvoAtual = el;
    if (!el) return;
    el.classList.remove('palavra-sair');
    el.textContent = PALAVRAS[idx % PALAVRAS.length];
    if (estaPausado() || prefereReduzido()) return;
    timer = root.setInterval(function () {
      if (!alvoAtual || !root.document.body.contains(alvoAtual) || estaPausado() || prefereReduzido()) {
        pararPalavra();
        return;
      }
      alvoAtual.classList.add('palavra-sair');
      root.setTimeout(function () {
        if (!alvoAtual || estaPausado()) {
          if (alvoAtual) alvoAtual.classList.remove('palavra-sair');
          return;
        }
        idx = (idx + 1) % PALAVRAS.length;
        alvoAtual.textContent = PALAVRAS[idx];
        alvoAtual.classList.remove('palavra-sair');
      }, 280);
    }, 3400);
  }

  function iniciarControlo() {
    try {
      if (root.sessionStorage.getItem(K_MOV) === 'pausado') {
        root.document.documentElement.setAttribute('data-movimento', 'pausado');
      }
    } catch (e) { /* sem acesso */ }
    atualizarBotao();
    var btn = root.document.getElementById('btn-movimento');
    if (btn) {
      btn.addEventListener('click', function () {
        definirPausa(!estaPausado(), true);
      });
    }
  }

  if (root.document.readyState === 'loading') root.document.addEventListener('DOMContentLoaded', iniciarControlo);
  else iniciarControlo();

  root.DEMO = root.DEMO || {};
  root.DEMO.movimento = { iniciarPalavra: iniciarPalavra, pararPalavra: pararPalavra, estaPausado: estaPausado };
})(window);
