/* Vistas públicas e entrada. Só mostram o que a API pública devolve (lista branca: sem locais, sem autores). */
(function (root) {
  'use strict';
  var U = root.DEMO.ui, h = U.h, N = U.N;

  function mes(iso) { var p = U.fmtData(iso).split(' de '); return p[1] + ' de ' + p[2]; }
  function itemAtividade(a, interno) {
    var meta = [h('span', { text: U.fmtDia(a.data) }), U.chipSeccao(a.seccao)];
    if (interno) { meta.push(h('span', { class: 'chip ' + (a.publica ? 'est-ok' : 'est-neutro'), text: a.publica ? 'Pública no site' : 'Só interna' })); }
    var li = h('li', {}, h('h3', { text: interno ? a.titulo : a.titulo }), h('div', { class: 'meta' }, meta));
    if (interno) {
      li.appendChild(h('p', { text: 'Local: ' + (a.local || '—') + ' · Horário: ' + (a.horario || '—') }));
      if (a.notas) li.appendChild(h('p', { class: 'pequeno', text: 'Notas: ' + a.notas }));
    }
    return li;
  }
  function listaAgrupada(atividades, interno) {
    var out = [], atual = null, ul = null;
    atividades.forEach(function (a) {
      var m = mes(a.data);
      if (m !== atual) { atual = m; out.push(h('h2', { text: m.charAt(0).toUpperCase() + m.slice(1) })); ul = h('ul', { class: 'lista' }); out.push(ul); }
      ul.appendChild(itemAtividade(a, interno));
    });
    return out;
  }
  function artigoCartao(a, nomePub) {
    return h('li', {}, h('h3', {}, h('a', { href: '#/artigo/' + a.id, text: a.titulo })),
      h('div', { class: 'meta' }, [h('span', { text: 'Por ' + a.equipa }), h('span', { text: 'Atividade de ' + U.fmtData(a.dataAtividade) }), nomePub ? h('span', { class: 'chip sec-agrupamento', text: nomePub }) : null]),
      h('p', { text: a.texto.length > 140 ? a.texto.slice(0, 140).replace(/\s+\S*$/, '') + '…' : a.texto.split('\n')[0] }));
  }

  U.rota('/', 'publico', function () {
    var cal = U.api('publico.calendario').atividades.slice(0, 3);
    var tudo = U.api('publico.tudo');
    var noticias = tudo.artigos.filter(function (a) { return a.publicacaoId === 'noticias'; }).slice(0, 3);
    var hero = h('section', { class: 'hero on-dark', 'aria-labelledby': 'h-hero' },
      h('div', { class: 'centro' },
        h('h1', { id: 'h-hero', text: 'Agrupamento 1246 — São Pedro e São João do Estoril' }),
        h('p', { text: 'Descobrir, crescer e servir. Aqui encontra as próximas atividades, as notícias e os jornais das nossas secções.' }),
        h('a', { class: 'btn', href: '#/calendario', text: 'Ver o calendário' })));
    var corpo = h('div', { class: 'centro' },
      h('div', { class: 'dois' },
        h('section', { 'aria-labelledby': 'h-prox' }, h('h2', { id: 'h-prox', text: 'Próximas atividades' }),
          h('ul', { class: 'lista' }, cal.map(function (a) { return itemAtividade(a, false); })),
          h('p', { class: 'pequeno', text: 'Por segurança (Escutismo Movimento Seguro), os locais só são comunicados aos conselheiros e às famílias.' }),
          h('p', {}, h('a', { href: '#/calendario', text: 'Todo o calendário' }))),
        h('section', { 'aria-labelledby': 'h-not' }, h('h2', { id: 'h-not', text: 'Últimas notícias' }),
          h('ul', { class: 'lista' }, noticias.map(function (a) { return artigoCartao(a); })),
          h('p', {}, h('a', { href: '#/noticias', text: 'Todas as notícias' })))),
      h('section', { 'aria-labelledby': 'h-jor' }, h('h2', { id: 'h-jor', text: 'Jornais do Agrupamento' }),
        h('div', { class: 'grelha' }, tudo.publicacoes.filter(function (p) { return p.id !== 'noticias'; }).map(function (p) {
          return h('div', { class: 'cartao' }, h('h3', {}, h('a', { href: '#/jornais/' + p.id, text: p.nome })), U.chipSeccao(p.seccao));
        }))),
      h('section', { 'aria-labelledby': 'h-con' }, h('h2', { id: 'h-con', text: 'Para conselheiros' }),
        h('div', { class: 'cartao' }, h('p', { text: 'Circulares, ordens de serviço e atas ficam numa área reservada. Entre com o email registado: enviamos-lhe um código.' }),
          h('a', { class: 'btn', href: '#/entrar', text: 'Entrar na área reservada' }))));
    return { titulo: 'Início', nodo: h('div', {}, hero, corpo) };
  });

  U.rota('/calendario', 'publico', function () {
    var todas = U.api('publico.calendario').atividades;
    var lista = h('div', { id: 'lista-cal' });
    var sel = h('select', { id: 'filtro-seccao' }, h('option', { value: '', text: 'Todas' }),
      ['agrupamento'].concat(N.SECCOES).map(function (s) { return h('option', { value: s, text: N.NOMES_SECCAO[s] }); }));
    function desenhar() {
      var f = sel.value, sub = todas.filter(function (a) { return !f || a.seccao === f; });
      lista.replaceChildren.apply(lista, sub.length ? listaAgrupada(sub, false) : [h('p', { text: 'Não há atividades públicas para esta escolha.' })]);
      U.anunciar(sub.length + (sub.length === 1 ? ' atividade' : ' atividades') + ' na lista.');
    }
    sel.addEventListener('change', desenhar);
    desenhar();
    return { titulo: 'Calendário', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Calendário de atividades' }),
      h('p', { class: 'aviso' , text: 'Mostramos que a atividade vai acontecer, mas não onde: por segurança, os locais são comunicados só aos conselheiros e às famílias.' }),
      h('div', { class: 'campo' }, h('label', { for: 'filtro-seccao', text: 'Filtrar por secção' }), sel), lista) };
  });

  U.rota('/noticias', 'publico', function () {
    var arts = U.api('publico.tudo').artigos.filter(function (a) { return a.publicacaoId === 'noticias'; });
    return { titulo: 'Notícias', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Notícias do Agrupamento' }),
      h('p', { text: 'Só publicamos depois de as atividades acontecerem e de a Direção (ou quem ela delega) aprovar.' }),
      h('ul', { class: 'lista' }, arts.map(function (a) { return artigoCartao(a); }))) };
  });

  U.rota('/jornais', 'publico', function () {
    var t = U.api('publico.tudo');
    return { titulo: 'Jornais', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Jornais do Agrupamento' }),
      h('p', { text: 'Cada secção pode ter o seu jornal, e há um jornal do Agrupamento onde todos contribuem.' }),
      h('div', { class: 'grelha' }, t.publicacoes.filter(function (p) { return p.id !== 'noticias'; }).map(function (p) {
        var n = t.artigos.filter(function (a) { return a.publicacaoId === p.id; }).length;
        return h('div', { class: 'cartao' }, h('h2', {}, h('a', { href: '#/jornais/' + p.id, text: p.nome })), U.chipSeccao(p.seccao), h('p', { text: n + (n === 1 ? ' artigo publicado' : ' artigos publicados') }));
      }))) };
  });

  U.rota('/jornais/:id', 'publico', function (p) {
    var t = U.api('publico.tudo'), pub = t.publicacoes.filter(function (x) { return x.id === p.id; })[0];
    if (!pub) return { titulo: 'Jornal não encontrado', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Jornal não encontrado' }), h('a', { href: '#/jornais', text: 'Ver todos os jornais' })) };
    var arts = t.artigos.filter(function (a) { return a.publicacaoId === pub.id; });
    return { titulo: pub.nome, nodo: h('div', { class: 'centro' }, h('h1', { text: pub.nome }), U.chipSeccao(pub.seccao),
      arts.length ? h('ul', { class: 'lista' }, arts.map(function (a) { return artigoCartao(a); })) : h('p', { text: 'Ainda não há artigos publicados.' }),
      h('p', {}, h('a', { href: '#/jornais', text: '← Todos os jornais' }))) };
  });

  U.rota('/artigo/:id', 'publico', function (p) {
    var t = U.api('publico.tudo'), a = t.artigos.filter(function (x) { return x.id === p.id; })[0];
    if (!a) return { titulo: 'Artigo não encontrado', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Artigo não encontrado' }), h('a', { href: '#/noticias', text: 'Ver as notícias' })) };
    var pub = t.publicacoes.filter(function (x) { return x.id === a.publicacaoId; })[0];
    return { titulo: a.titulo, nodo: h('article', { class: 'centro corpo' }, h('h1', { text: a.titulo }),
      h('div', { class: 'meta' }, [h('span', { text: 'Por ' + a.equipa }), h('span', { text: 'Atividade de ' + U.fmtData(a.dataAtividade) }), h('span', { class: 'chip sec-agrupamento', text: pub ? pub.nome : '' })]),
      U.paragrafos(a.texto),
      h('div', { class: 'acoes' }, h('a', { class: 'btn btn-sec', href: a.publicacaoId === 'noticias' ? '#/noticias' : '#/jornais/' + a.publicacaoId, text: '← Voltar' }),
        h('button', { type: 'button', class: 'btn btn-sec', onclick: function () { window.print(); }, text: 'Imprimir' }))) };
  });

  /* ---------- entrada ---------- */
  var PERSONAS = [
    ['Direção (Marta, Chefe de Agrupamento)', 'marta.demo@exemplo.invalid'],
    ['Direção (Rui, Secretário)', 'rui.demo@exemplo.invalid'],
    ['Conselheira (Inês, Chefe da Alcateia)', 'ines.demo@exemplo.invalid'],
    ['Editor delegado (Jorge, Diário de Bordo)', 'jorge.demo@exemplo.invalid'],
    ['Caminheira (Leonor)', 'leonor.demo@exemplo.invalid'],
    ['Caminheiro (Mateus, sai na importação de teste)', 'mateus.demo@exemplo.invalid'],
    ['Pessoa que NÃO está na lista', 'visitante@exemplo.invalid']
  ];
  U.rota('/entrar', 'publico', function () {
    if (U.sessao()) return { titulo: 'Entrar', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Já tem sessão iniciada' }), h('p', {}, h('a', { class: 'btn', href: '#/area', text: 'Ir para a área reservada' }))) };
    var caixa = h('div', {});
    var emailAtual = '';
    function passo1(valor) {
      var inp = h('input', { type: 'email', id: 'email', name: 'email', autocomplete: 'email', required: true, value: valor || '', spellcheck: 'false' });
      var form = h('form', { novalidate: true, onsubmit: function (ev) {
        ev.preventDefault();
        if (!inp.value.trim()) { U.aviso('erro', 'Escreva o seu email.', true); inp.focus(); return; }
        emailAtual = inp.value; U.api('pedirCodigo', { email: emailAtual }); passo2();
      } },
        h('div', { class: 'campo' }, h('label', { for: 'email', text: 'O seu email' }, h('span', { class: 'dica', text: 'O email registado no SIIE.' })), inp),
        h('button', { type: 'submit', class: 'btn', text: 'Pedir código' }));
      var atalhos = h('details', { class: 'cartao' }, h('summary', { text: 'Atalhos de teste (não existem na plataforma real)' }),
        h('p', { class: 'pequeno', text: 'Escolha uma pessoa de teste para preencher o email. O resto do processo é igual ao real.' }),
        h('ul', { class: 'lista' }, PERSONAS.map(function (pe) {
          return h('li', {}, h('button', { type: 'button', class: 'btn btn-sec', onclick: function () { inp.value = pe[1]; inp.focus(); }, text: pe[0] }), h('span', { class: 'pequeno', text: ' ' + pe[1] }));
        })));
      caixa.replaceChildren(form, atalhos);
    }
    function passo2() {
      var cod = h('input', { type: 'text', id: 'codigo', name: 'codigo', class: 'codigo-entrada', inputmode: 'text', autocomplete: 'one-time-code', autocapitalize: 'characters', maxlength: '12', spellcheck: 'false', required: true });
      var form = h('form', { novalidate: true, onsubmit: function (ev) {
        ev.preventDefault();
        var r = U.api('entrar', { email: emailAtual, codigo: cod.value });
        if (!r.ok) { U.aviso('erro', 'Código inválido ou expirado. Peça um novo código.', true); cod.value = ''; cod.focus(); return; }
        U.iniciarSessao(r.token); U.abrirCorreio(false); U.ir('#/area');
      } },
        h('p', { text: 'Se o email estiver registado, enviámos um código de 8 símbolos (letras e algarismos). Vale 10 minutos e só pode ser usado uma vez.' }),
        h('p', { class: 'pequeno', text: 'Nesta demonstração, o email aparece na «Caixa de correio simulada», no topo da página.' }),
        h('div', { class: 'campo' }, h('label', { for: 'codigo', text: 'Código de entrada' }, h('span', { class: 'dica', text: 'Exemplo: K7M2-QX4P. Pode escrever em maiúsculas ou minúsculas.' })), cod),
        h('div', { class: 'acoes' },
          h('button', { type: 'submit', class: 'btn', text: 'Entrar' }),
          h('button', { type: 'button', class: 'btn btn-sec', onclick: function () { U.api('pedirCodigo', { email: emailAtual }); U.aviso('sucesso', 'Se o email estiver registado, enviámos um novo código.', true); }, text: 'Pedir novo código' }),
          h('button', { type: 'button', class: 'btn btn-sec', onclick: function () { U.limparAviso(); passo1(emailAtual); }, text: 'Mudar de email' })));
      caixa.replaceChildren(form);
      U.aviso('sucesso', 'Se o email estiver registado, enviámos um código. Veja a caixa de correio simulada.', false);
      cod.focus();
    }
    passo1('');
    return { titulo: 'Entrar', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Entrar na área reservada' }),
      h('p', { text: 'Só para conselheiros (dirigentes, candidatos a dirigentes e caminheiros). Sem palavra-passe: enviamos um código para o seu email.' }), caixa) };
  });
})(window);
