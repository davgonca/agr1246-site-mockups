/* Área reservada (conselheiros). A API verifica a sessão e as permissões em cada pedido. */
(function (root) {
  'use strict';
  var U = root.DEMO.ui, h = U.h, N = U.N;
  var VERIFICACAO = [
    'A atividade já aconteceu.',
    'Só aparece o primeiro nome de menores, ou o nome de uma equipa.',
    'As fotografias, se existirem, têm consentimento de imagem verificado por mim no SIIE.',
    'Não há local, nem referências que permitam localizar menores.'
  ];
  U.VERIFICACAO = VERIFICACAO;

  function primeiroNome(n) { return String(n).split(' ')[0]; }
  function campo(id, rotulo, ctrl, dica) { return h('div', { class: 'campo' }, h('label', { for: id }, rotulo, dica ? h('span', { class: 'dica', text: dica }) : null), ctrl); }
  function erros(r) { return r.detalhes && r.detalhes.length ? r.detalhes : ['Não foi possível concluir. Verifique os dados.']; }
  function itemDocumento(d, base) {
    var meta = [h('span', { text: U.TIPO_NOME[d.tipo] }), h('span', { text: U.fmtData(d.data) }), U.chipEstado(d.estado)];
    if (d.versao > 1) meta.push(h('span', { text: 'versão ' + d.versao }));
    if (d.substituida) meta.push(h('span', { class: 'chip est-neutro', text: 'Substituída' }));
    if (d.aprovada_em) meta.push(h('span', { text: 'Aprovada na reunião de ' + U.fmtData(d.aprovada_em) }));
    if (d.exige_leitura && d.estado === 'Publicado') meta.push(h('span', { class: 'chip ' + (d.confirmadoEm ? 'est-ok' : 'est-pend'), text: d.confirmadoEm ? 'Confirmado' : 'Por confirmar' }));
    return h('li', {}, h('h3', {}, h('a', { href: base + d.id, text: d.numero + ' — ' + d.titulo })), h('div', { class: 'meta' }, meta));
  }

  U.campo = campo; U.erros = erros; U.itemDocumento = itemDocumento;

  U.rota('/area', 'conselheiro', function () {
    var eu = U.sessao(), docs = U.api('docs.listar').documentos;
    var porConfirmar = docs.filter(function (d) { return d.exige_leitura && d.estado === 'Publicado' && !d.confirmadoEm; });
    var hoje = N.hojeIso(Date.now() + (U.estado().offsetMs || 0));
    var prox = U.api('cal.interno').atividades.filter(function (a) { return a.data >= hoje; }).slice(0, 4);
    var pend = U.ehEditor() ? U.api('art.pendentes').artigos.length : 0;
    var blocos = [
      h('section', { class: 'cartao', 'aria-labelledby': 'h-conf' }, h('h2', { id: 'h-conf', text: 'Por confirmar' }),
        porConfirmar.length ? h('ul', { class: 'lista' }, porConfirmar.map(function (d) { return itemDocumento(d, '#/documentos/'); })) : h('p', { text: 'Não tem ordens de serviço por confirmar. Bom trabalho!' })),
      h('section', { class: 'cartao', 'aria-labelledby': 'h-rec' }, h('h2', { id: 'h-rec', text: 'Documentos mais recentes' }),
        h('ul', { class: 'lista' }, docs.slice(0, 4).map(function (d) { return itemDocumento(d, '#/documentos/'); })),
        h('p', {}, h('a', { href: '#/documentos', text: 'Todos os documentos' }))),
      h('section', { class: 'cartao', 'aria-labelledby': 'h-prox' }, h('h2', { id: 'h-prox', text: 'Próximas atividades (calendário completo)' }),
        h('ul', { class: 'lista' }, prox.map(function (a) { return h('li', {}, h('h3', { text: a.titulo }), h('div', { class: 'meta' }, [h('span', { text: U.fmtDia(a.data) }), U.chipSeccao(a.seccao)]), h('p', { class: 'pequeno', text: 'Local: ' + (a.local || '—') + ' · ' + (a.horario || '') })); })),
        h('p', {}, h('a', { href: '#/calendario-interno', text: 'Calendário completo' })))
    ];
    if (U.ehEditor()) blocos.push(h('section', { class: 'cartao', 'aria-labelledby': 'h-rev' }, h('h2', { id: 'h-rev', text: 'Artigos para rever' }),
      h('p', { text: pend ? 'Tem ' + pend + (pend === 1 ? ' artigo' : ' artigos') + ' à espera de revisão.' : 'Não há artigos à espera de revisão.' }), h('a', { class: 'btn btn-sec', href: '#/revisao', text: 'Ir para a revisão' })));
    return { titulo: 'Área reservada', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Olá, ' + primeiroNome(eu.nome) }),
      h('p', { text: 'Bem-vindo(a) à área reservada. ' + (eu.funcao ? 'Função: ' + eu.funcao + '.' : '') }), h('div', { class: 'grelha' }, blocos)) };
  });

  U.rota('/documentos', 'conselheiro', function () {
    var docs = U.api('docs.listar').documentos;
    var sel = h('select', { id: 'filtro-tipo' }, h('option', { value: '', text: 'Todos' }), N.TIPOS.filter(function (t) { return docs.some(function (d) { return d.tipo === t; }); }).map(function (t) { return h('option', { value: t, text: U.TIPO_NOME[t] }); }));
    var lista = h('ul', { class: 'lista' });
    function desenhar() {
      var sub = docs.filter(function (d) { return !sel.value || d.tipo === sel.value; });
      lista.replaceChildren.apply(lista, sub.length ? sub.map(function (d) { return itemDocumento(d, '#/documentos/'); }) : [h('li', { text: 'Não há documentos para esta escolha.' })]);
      U.anunciar(sub.length + (sub.length === 1 ? ' documento' : ' documentos') + ' na lista.');
    }
    sel.addEventListener('change', desenhar); desenhar();
    return { titulo: 'Documentos', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Documentos' }),
      h('p', { text: 'Circulares, ordens de serviço e atas do Conselho de Agrupamento. Só os conselheiros veem esta página.' }), campo('filtro-tipo', 'Tipo de documento', sel), lista) };
  });

  U.rota('/documentos/:id', 'conselheiro', function (p) {
    var r = U.api('docs.ler', { id: p.id });
    if (!r.ok) return { titulo: 'Documento não encontrado', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Documento não encontrado' }), h('p', { text: 'Não existe ou não tem acesso a este documento.' }), h('a', { class: 'btn btn-sec', href: '#/documentos', text: '← Documentos' })) };
    var d = r.documento, eu = U.sessao();
    var meta = [h('span', { text: U.TIPO_NOME[d.tipo] }), h('span', { text: U.fmtData(d.data) }), U.chipEstado(d.estado)];
    if (d.aprovada_em) meta.push(h('span', { text: 'Aprovada na reunião de ' + U.fmtData(d.aprovada_em) }));
    if (d.tipo === 'CIR') meta.push(h('span', { text: 'Para: ' + d.publico_alvo }));
    var extra = [];
    if (d.exige_leitura && d.estado === 'Publicado') {
      var estadoLeitura = h('p', { 'aria-live': 'polite' });
      var btn = h('button', { type: 'button', class: 'btn', text: 'Tomei conhecimento' });
      function mostrar(quando) {
        estadoLeitura.textContent = quando ? 'Confirmou que tomou conhecimento em ' + U.fmtQuando(quando) + '.' : 'Esta ordem de serviço pede-lhe que confirme que tomou conhecimento.';
        btn.hidden = !!quando;
      }
      btn.addEventListener('click', function () {
        btn.disabled = true;
        var c = U.api('docs.confirmar', { id: d.id });
        if (c.ok) { mostrar(c.confirmadoEm); U.anunciar('Confirmação registada.'); } else { btn.disabled = false; U.aviso('erro', erros(c), true); }
      });
      mostrar(d.confirmadoEm);
      extra.push(h('section', { class: 'painel-estado', 'aria-labelledby': 'h-tc' }, h('h2', { id: 'h-tc', text: 'Tomei conhecimento' }), estadoLeitura, btn));
    }
    var acoes = [h('a', { class: 'btn btn-sec', href: '#/documentos', text: '← Documentos' }), h('button', { type: 'button', class: 'btn btn-sec', onclick: function () { window.print(); }, text: 'Imprimir' })];
    if (eu.papel === 'direcao') acoes.push(h('a', { class: 'btn', href: '#/direcao/documentos/' + d.id, text: 'Gerir (Direção)' }));
    return { titulo: d.numero + ' ' + d.titulo, nodo: h('article', { class: 'centro corpo' }, h('h1', { text: d.numero + ' — ' + d.titulo }), h('div', { class: 'meta' }, meta), U.paragrafos(d.corpo), extra, h('div', { class: 'acoes' }, acoes)) };
  });

  U.rota('/calendario-interno', 'conselheiro', function () {
    var todas = U.api('cal.interno').atividades;
    var hoje = N.hojeIso(Date.now() + (U.estado().offsetMs || 0));
    var futuras = todas.filter(function (a) { return a.data >= hoje; });
    return { titulo: 'Calendário completo', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Calendário completo' }),
      h('p', { class: 'aviso atencao', text: 'Aqui aparecem os locais e as notas. Não partilhe esta informação fora do Agrupamento.' }),
      h('ul', { class: 'lista' }, futuras.map(function (a) {
        return h('li', {}, h('h3', { text: a.titulo }), h('div', { class: 'meta' }, [h('span', { text: U.fmtDia(a.data) }), U.chipSeccao(a.seccao), h('span', { class: 'chip ' + (a.publica ? 'est-ok' : 'est-neutro'), text: a.publica ? 'Aparece no site (sem local)' : 'Só interna' })]),
          h('p', { text: 'Local: ' + (a.local || '—') + ' · Horário: ' + (a.horario || '—') }), a.notas ? h('p', { class: 'pequeno', text: 'Notas: ' + a.notas }) : null);
      }))) };
  });

  function formularioArtigo(existente) {
    var pubs = U.api('pub.listar').publicacoes;
    var a = existente || {};
    var selPub = h('select', { id: 'f-pub', required: true }, h('option', { value: '', text: 'Escolha…' }), pubs.map(function (x) { return h('option', { value: x.id, text: x.nome, selected: a.publicacaoId === x.id ? true : null }); }));
    var tit = h('input', { type: 'text', id: 'f-tit', maxlength: '120', required: true, value: a.titulo || '' });
    var txt = h('textarea', { id: 'f-txt', maxlength: '5000', required: true }); txt.value = a.texto || '';
    var eq = h('input', { type: 'text', id: 'f-eq', maxlength: '60', required: true, value: a.equipa || '' });
    var dt = h('input', { type: 'date', id: 'f-dt', required: true, value: a.dataAtividade || '' });
    var fot = h('input', { type: 'checkbox', id: 'f-fot' }); if (a.fotografias) fot.checked = true;
    var form = h('form', { novalidate: true, onsubmit: function (ev) {
      ev.preventDefault();
      var r = U.api('art.submeter', { id: a.id, publicacaoId: selPub.value, titulo: tit.value, texto: txt.value, equipa: eq.value, dataAtividade: dt.value, fotografias: fot.checked });
      if (!r.ok) { U.aviso('erro', erros(r), true); return; }
      U.avisoDepois('sucesso', 'Artigo submetido. O editor da publicação ou a Direção vai revê-lo.'); U.ir('#/meus-artigos');
    } },
      campo('f-pub', 'Publicação', selPub), campo('f-tit', 'Título', tit), campo('f-txt', 'Texto', txt, 'Só o primeiro nome de menores, ou o nome da equipa. Sem locais.'),
      campo('f-eq', 'Em nome de que equipa?', eq, 'Exemplo: Equipa Farol. É assim que aparece no site.'), campo('f-dt', 'Data em que a atividade aconteceu', dt, 'Só se publica depois de a atividade acontecer.'),
      h('div', { class: 'campo' }, h('label', { class: 'marcar', for: 'f-fot' }, fot, h('span', { text: 'O artigo inclui fotografias (nesta demonstração não se carregam imagens)' }))),
      h('div', { class: 'acoes' }, h('button', { type: 'submit', class: 'btn', text: existente ? 'Reenviar para revisão' : 'Submeter para revisão' })));
    return form;
  }
  var AVISO_REGRAS = h('aside', { class: 'cartao', 'aria-labelledby': 'h-reg' }, h('h2', { id: 'h-reg', text: 'O que será verificado antes de publicar' }),
    h('ol', {}, VERIFICACAO.map(function (t) { return h('li', { text: t }); })));
  U.rota('/escrever', 'conselheiro', function () {
    return { titulo: 'Escrever artigo', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Escrever um artigo' }),
      h('p', { text: 'Submete em nome de uma equipa. Quem escreve pode ser um escuteiro; o conselheiro submete o texto.' }), h('div', { class: 'dois' }, formularioArtigo(null), AVISO_REGRAS)) };
  });
  U.rota('/escrever/:id', 'conselheiro', function (p) {
    var a = U.api('art.minhas').artigos.filter(function (x) { return x.id === p.id && x.estado === 'Devolvido'; })[0];
    if (!a) return { titulo: 'Artigo não encontrado', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Artigo não encontrado' }), h('a', { href: '#/meus-artigos', text: 'Os meus artigos' })) };
    return { titulo: 'Corrigir artigo', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Corrigir artigo devolvido' }), h('div', { class: 'aviso atencao' }, h('p', { text: 'Comentário da revisão: ' + a.comentario })), h('div', { class: 'dois' }, formularioArtigo(a), AVISO_REGRAS)) };
  });
  U.rota('/meus-artigos', 'conselheiro', function () {
    var arts = U.api('art.minhas').artigos;
    return { titulo: 'Os meus artigos', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Os meus artigos' }),
      h('div', { class: 'acoes' }, h('a', { class: 'btn', href: '#/escrever', text: 'Escrever artigo' })),
      arts.length ? h('ul', { class: 'lista' }, arts.map(function (a) {
        return h('li', {}, h('h3', { text: a.titulo }), h('div', { class: 'meta' }, [U.chipEstado(a.estado), h('span', { text: a.publicacao }), h('span', { text: 'Em nome de ' + a.equipa })]),
          a.estado === 'Devolvido' ? [h('p', { text: 'Comentário: ' + a.comentario }), h('a', { class: 'btn btn-sec', href: '#/escrever/' + a.id, text: 'Corrigir e reenviar' })] : null,
          a.estado === 'Publicado' ? h('a', { href: '#/artigo/' + a.id, text: 'Ver no site' }) : null);
      })) : h('p', { text: 'Ainda não submeteu artigos.' })) };
  });

  U.rota('/revisao', 'conselheiro', function () {
    var eu = U.sessao();
    if (!U.ehEditor()) return { titulo: 'Revisão', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Revisão de artigos' }), h('p', { text: 'Só a Direção e os editores responsáveis revêem artigos.' })) };
    var pend = U.api('art.pendentes').artigos;
    var lista = h('ul', { class: 'lista' });
    pend.forEach(function (a) {
      var li = h('li', {}, h('h3', { text: a.titulo }), h('div', { class: 'meta' }, [h('span', { text: a.publicacao }), h('span', { text: 'Em nome de ' + a.equipa }), h('span', { text: 'Submetido por ' + a.autor }), h('span', { text: 'Atividade de ' + U.fmtData(a.dataAtividade) }), a.fotografias ? h('span', { class: 'chip est-pend', text: 'Inclui fotografias' }) : null]), U.paragrafos(a.texto));
      if (a.autorEmail === eu.email) { li.appendChild(h('p', { class: 'aviso atencao', text: 'Escreveu este artigo. Outra pessoa tem de o rever.' })); lista.appendChild(li); return; }
      var checks = VERIFICACAO.map(function (t, i) { var c = h('input', { type: 'checkbox', id: 'v-' + a.id + '-' + i }); return { c: c, nodo: h('label', { class: 'marcar', for: 'v-' + a.id + '-' + i }, c, h('span', { text: t })) }; });
      var pub = h('button', { type: 'button', class: 'btn', disabled: true, text: 'Publicar' });
      var dica = h('p', { class: 'pequeno', id: 'dica-' + a.id, text: 'O botão «Publicar» só fica ativo com os 4 pontos assinalados.' });
      pub.setAttribute('aria-describedby', 'dica-' + a.id);
      checks.forEach(function (x) { x.c.addEventListener('change', function () { pub.disabled = !checks.every(function (y) { return y.c.checked; }); }); });
      function concluir(msg) { li.remove(); U.aviso('sucesso', msg, true); if (!lista.children.length) lista.replaceWith(h('p', { text: 'Não há mais artigos para rever.' })); }
      pub.addEventListener('click', function () {
        var r = U.api('art.revisar', { id: a.id, decisao: 'publicar', verificacao: checks.map(function (x) { return x.c.checked; }) });
        if (r.ok) concluir('Artigo publicado no site.'); else U.aviso('erro', erros(r), true);
      });
      var com = h('textarea', { id: 'com-' + a.id }); 
      var dev = h('button', { type: 'button', class: 'btn btn-sec', text: 'Devolver com comentário' });
      dev.addEventListener('click', function () {
        var r = U.api('art.revisar', { id: a.id, decisao: 'devolver', comentario: com.value });
        if (r.ok) concluir('Artigo devolvido a quem o escreveu.'); else { U.aviso('erro', erros(r), true); com.focus(); }
      });
      li.appendChild(h('fieldset', {}, h('legend', { text: 'Lista de verificação (Escutismo Movimento Seguro)' }), checks.map(function (x) { return x.nodo; })));
      li.appendChild(h('div', { class: 'acoes' }, pub)); li.appendChild(dica);
      li.appendChild(h('div', { class: 'campo' }, h('label', { for: 'com-' + a.id, text: 'Comentário (obrigatório para devolver)' }), com, dev));
      lista.appendChild(li);
    });
    return { titulo: 'Revisão de artigos', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Revisão de artigos' }),
      h('p', { text: 'Publica-se só depois de a atividade acontecer e com os 4 pontos da lista assinalados. Quem escreveu não pode aprovar o próprio artigo.' }),
      pend.length ? lista : h('p', { text: 'Não há artigos à espera de revisão.' })) };
  });
})(window);
