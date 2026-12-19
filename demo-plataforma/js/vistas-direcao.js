/* Painel da Direção. Cada ação é validada outra vez no servidor (núcleo). */
(function (root) {
  'use strict';
  var U = root.DEMO.ui, h = U.h, N = U.N;
  var campo = U.campo, erros = U.erros;
  function hoje() { return N.hojeIso(Date.now() + (U.estado().offsetMs || 0)); }
  var NOME_PAINEL = (root.DEMO.config && root.DEMO.config.nomePainel) || 'Painel da Direção';
  function pagina(titulo, filhos) { return { titulo: titulo, nodo: h('div', { class: 'centro' }, titulo === NOME_PAINEL ? null : h('p', { class: 'pequeno' }, h('a', { href: '#/direcao', text: '← ' + NOME_PAINEL })), h('h1', { text: titulo }), filhos) }; }
  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }
  function refrescar(tipo, msg) { U.avisoDepois(tipo, msg); U.ir(location.hash); }

  U.rota('/direcao', 'direcao', function () {
    var docs = U.api('docs.listar').documentos;
    var rasc = docs.filter(function (d) { return d.estado === 'Rascunho'; }).length;
    var aprov = docs.filter(function (d) { return d.estado === 'Em aprovação'; }).length;
    var pend = U.api('art.pendentes').artigos.length;
    var os = docs.filter(function (d) { return d.exige_leitura && d.estado === 'Publicado' && !d.substituida; });
    var leituras = os.map(function (d) {
      var r = U.api('docs.leituras', { id: d.id });
      return h('li', {}, h('a', { href: '#/direcao/documentos/' + d.id, text: d.numero + ' — ' + d.titulo }), h('p', { class: 'pequeno', text: 'Lida por ' + r.lidas + ' de ' + r.total + '.' }));
    });
    function cartao(titulo, texto, href, bt) { return h('div', { class: 'cartao' }, h('h2', { text: titulo }), h('p', { text: texto }), h('a', { class: 'btn btn-sec', href: href, text: bt })); }
    return pagina('Painel da Direção', [
      h('div', { class: 'grelha' },
        cartao('Documentos', plural(rasc, 'rascunho', 'rascunhos') + ' · ' + plural(aprov, 'ata em aprovação', 'atas em aprovação'), '#/direcao/documentos', 'Gerir documentos'),
        cartao('Calendário', 'Atividades públicas e internas. Só a Direção cria e edita.', '#/direcao/atividades', 'Gerir atividades'),
        cartao('Notícias e jornais', plural(pend, 'artigo', 'artigos') + ' à espera de revisão. Escolha os editores de cada publicação.', '#/direcao/publicacoes', 'Publicações e editores'),
        cartao('Conselheiros', 'Lista importada do SIIE. Entradas e saídas com pré-visualização.', '#/direcao/conselheiros', 'Gerir conselheiros'),
        cartao('Auditoria', 'Quem fez o quê e quando. Só se acrescenta; nunca se apaga.', '#/direcao/auditoria', 'Ver auditoria')),
      h('h2', { text: 'Ordens de serviço com «Tomei conhecimento»' }), leituras.length ? h('ul', { class: 'lista' }, leituras) : h('p', { text: 'Nenhuma ordem de serviço a aguardar confirmações.' }),
      pend ? h('p', {}, h('a', { class: 'btn', href: '#/revisao', text: 'Rever artigos (' + pend + ')' })) : null]);
  });

  U.rota('/direcao/documentos', 'direcao', function () {
    var docs = U.api('docs.listar').documentos;
    return pagina('Documentos (Direção)', [h('div', { class: 'acoes' }, h('a', { class: 'btn', href: '#/direcao/documentos/novo', text: 'Novo documento' })),
      h('p', { class: 'pequeno', text: 'A Direção vê tudo, incluindo rascunhos, versões antigas e as atas da Direção. Os conselheiros veem só o que está publicado ou aprovado.' }),
      h('ul', { class: 'lista' }, docs.map(function (d) { return U.itemDocumento(d, '#/direcao/documentos/'); }))]);
  });

  function formularioDoc(doc, aoGuardar) {
    var tipo = h('select', { id: 'd-tipo' }, N.TIPOS.map(function (t) { return h('option', { value: t, text: U.TIPO_NOME[t], selected: doc && doc.tipo === t ? true : null }); }));
    if (doc) tipo.disabled = true;
    var tit = h('input', { type: 'text', id: 'd-tit', maxlength: '200', required: true, value: doc ? doc.titulo : '' });
    var data = h('input', { type: 'date', id: 'd-data', required: true, value: doc ? doc.data : hoje() });
    var corpo = h('textarea', { id: 'd-corpo', maxlength: '20000', required: true }); corpo.value = doc ? doc.corpo : '';
    var leit = h('input', { type: 'checkbox', id: 'd-leit' }); if (doc && doc.exige_leitura) leit.checked = true;
    var alvo = h('select', { id: 'd-alvo' }, N.PUBLICOS_ALVO.map(function (a) { return h('option', { value: a, text: a, selected: doc && doc.publico_alvo === a ? true : null }); }));
    var blocoLeit = h('div', { class: 'campo' }, h('label', { class: 'marcar', for: 'd-leit' }, leit, h('span', { text: 'Pedir «Tomei conhecimento» aos conselheiros' })));
    var blocoAlvo = h('div', { class: 'campo' }, h('label', { for: 'd-alvo' }, 'Público-alvo (etiqueta informativa)', h('span', { class: 'dica', text: 'A plataforma não envia circulares: o envio continua por email e WhatsApp.' })), alvo);
    function mostrar() { blocoLeit.hidden = tipo.value !== 'OS'; blocoAlvo.hidden = tipo.value !== 'CIR'; }
    tipo.addEventListener('change', mostrar); mostrar();
    var form = h('form', { novalidate: true, onsubmit: function (ev) {
      ev.preventDefault();
      aoGuardar({ tipo: tipo.value, titulo: tit.value, data: data.value, corpo: corpo.value, exige_leitura: tipo.value === 'OS' && leit.checked, publico_alvo: tipo.value === 'CIR' ? alvo.value : null });
    } }, campo('d-tipo', 'Tipo de documento', tipo, 'A numeração é automática: OS, CIR, ATA-CA (Conselho de Agrupamento) ou ATA-DIR (Direção).'),
      campo('d-tit', 'Título', tit), campo('d-data', 'Data', data), campo('d-corpo', 'Texto', corpo), blocoLeit, blocoAlvo,
      h('div', { class: 'acoes' }, h('button', { type: 'submit', class: 'btn', text: doc ? 'Guardar rascunho' : 'Criar rascunho' })));
    return form;
  }

  U.rota('/direcao/documentos/novo', 'direcao', function () {
    return pagina('Novo documento', formularioDoc(null, function (d) {
      var r = U.api('docs.criar', d);
      if (!r.ok) { U.aviso('erro', erros(r), true); return; }
      U.avisoDepois('sucesso', 'Rascunho criado: ' + r.documento.numero + '. Ainda ninguém o vê.'); U.ir('#/direcao/documentos/' + r.documento.id);
    }));
  });

  var QUEM_VE = {
    'OS': { 'Rascunho': 'Só a Direção.', 'Publicado': 'Todos os conselheiros.' },
    'CIR': { 'Rascunho': 'Só a Direção.', 'Publicado': 'Todos os conselheiros.' },
    'ATA-CA': { 'Rascunho': 'Só a Direção.', 'Em aprovação': 'Só a Direção, até ser aprovada na reunião seguinte.', 'Aprovada': 'Todos os conselheiros.' },
    'ATA-DIR': { 'Rascunho': 'Só a Direção.', 'Em aprovação': 'Só a Direção.', 'Aprovada': 'Só a Direção (os conselheiros nunca a veem).' }
  };

  U.rota('/direcao/documentos/:id', 'direcao', function (p) {
    var r = U.api('docs.ler', { id: p.id });
    if (!r.ok) return pagina('Documento não encontrado', h('p', { text: 'Não existe.' }));
    var d = r.documento, blocos = [];
    var meta = [h('span', { text: U.TIPO_NOME[d.tipo] }), h('span', { text: U.fmtData(d.data) }), U.chipEstado(d.estado), h('span', { text: 'versão ' + d.versao })];
    if (d.aprovada_em) meta.push(h('span', { text: (d.tipo === 'ATA-CA' ? 'Aprovada na reunião de ' : 'Aprovada pela Direção em ') + U.fmtData(d.aprovada_em) }));
    if (d.substituida) meta.push(h('span', { class: 'chip est-neutro', text: 'Substituída por versão mais recente' }));
    blocos.push(h('div', { class: 'meta' }, meta));
    blocos.push(h('p', { class: 'aviso', text: 'Quem vê este documento: ' + (d.substituida ? 'só a Direção (arquivada).' : (QUEM_VE[d.tipo][d.estado] || '')) }));

    function estado(para, data, msg) {
      var x = U.api('docs.estado', { id: d.id, para: para, data: data });
      if (!x.ok) { U.aviso('erro', erros(x), true); return; }
      refrescar('sucesso', msg);
    }
    var acoes = [];
    if (d.estado === 'Rascunho') {
      blocos.push(h('h2', { text: 'Editar rascunho' }));
      blocos.push(formularioDoc(d, function (v) {
        var g = U.api('docs.guardar', { id: d.id, titulo: v.titulo, data: v.data, corpo: v.corpo, exige_leitura: v.exige_leitura, publico_alvo: v.publico_alvo });
        if (!g.ok) { U.aviso('erro', erros(g), true); return; }
        refrescar('sucesso', 'Rascunho guardado.');
      }));
      if (d.tipo === 'OS' || d.tipo === 'CIR') acoes.push(h('button', { type: 'button', class: 'btn', text: 'Publicar (passa a visível a todos os conselheiros)', onclick: function () { estado('Publicado', null, d.numero + ' publicado.'); } }));
      else acoes.push(h('button', { type: 'button', class: 'btn', text: 'Enviar para aprovação', onclick: function () { estado('Em aprovação', null, 'Enviada para aprovação.'); } }));
    } else {
      blocos.push(h('div', { class: 'corpo' }, U.paragrafos(d.corpo)));
    }
    if (d.estado === 'Em aprovação') {
      var dt = h('input', { type: 'date', id: 'ap-data', value: hoje() });
      blocos.push(h('section', { class: 'painel-estado', 'aria-labelledby': 'h-apr' }, h('h2', { id: 'h-apr', text: d.tipo === 'ATA-CA' ? 'Registar aprovação na reunião seguinte' : 'Registar aprovação da Direção' }),
        h('p', { text: d.tipo === 'ATA-CA' ? 'Os conselheiros aprovam a ata na reunião. A Direção só regista aqui a data. A plataforma não recolhe votos.' : 'A Direção aprova a ata.' }),
        campo('ap-data', d.tipo === 'ATA-CA' ? 'Aprovada na reunião de' : 'Aprovada em', dt),
        h('div', { class: 'acoes' }, h('button', { type: 'button', class: 'btn', text: 'Registar como aprovada', onclick: function () { estado('Aprovada', dt.value, 'Aprovação registada.'); } }),
          h('button', { type: 'button', class: 'btn btn-sec', text: 'Voltar a rascunho', onclick: function () { estado('Rascunho', null, 'Voltou a rascunho.'); } }))));
    }
    if ((d.estado === 'Aprovada' || d.estado === 'Publicado') && !d.substituida) {
      acoes.push(h('button', { type: 'button', class: 'btn btn-sec', text: 'Criar nova versão (correção)', onclick: function () {
        var x = U.api('docs.novaVersao', { id: d.id });
        if (!x.ok) { U.aviso('erro', erros(x), true); return; }
        U.avisoDepois('sucesso', 'Criada a versão ' + x.documento.versao + ' (rascunho). A anterior continua visível até a nova ser publicada.'); U.ir('#/direcao/documentos/' + x.documento.id);
      } }));
      blocos.push(h('p', { class: 'pequeno', text: 'Documentos aprovados ou publicados não se editam. Uma correção cria uma nova versão e arquiva a anterior.' }));
    }
    if (acoes.length) blocos.push(h('div', { class: 'acoes' }, acoes));

    if (d.exige_leitura && d.estado === 'Publicado') {
      var l = U.api('docs.leituras', { id: d.id });
      var pct = l.total ? (100 * l.lidas / l.total) : 0;
      blocos.push(h('section', { class: 'cartao', 'aria-labelledby': 'h-lei' }, h('h2', { id: 'h-lei', text: 'Quem tomou conhecimento' }),
        h('p', { class: 'numero-grande', text: 'Lida por ' + l.lidas + ' de ' + l.total }),
        h('div', { class: 'barra', role: 'img', 'aria-label': Math.round(pct) + '% confirmaram' }, h('span', { class: U.larguraClasse(pct) })),
        h('div', { class: 'dois' },
          h('div', {}, h('h3', { text: 'Faltam (' + l.faltam.length + ')' }), h('ul', {}, l.faltam.map(function (c) { return h('li', { text: c.nome }); }))),
          h('div', {}, h('h3', { text: 'Confirmaram (' + l.confirmadas.length + ')' }), h('ul', {}, l.confirmadas.map(function (c) { return h('li', { text: c.nome + ' — ' + U.fmtQuando(c.quando) }); })))),
        h('p', { class: 'pequeno', text: 'A plataforma não envia lembretes: fale com quem falta. Os registos guardam-se 2 anos.' })));
    }
    if (d.tipo === 'CIR') {
      var t = U.api('docs.circular', { id: d.id });
      var area = h('div', { class: 'pre', id: 'texto-circular', tabindex: '0', role: 'region', 'aria-label': 'Texto da circular pronto a copiar', text: t.texto });
      blocos.push(h('section', { class: 'cartao', 'aria-labelledby': 'h-cir' }, h('h2', { id: 'h-cir', text: 'Texto pronto a copiar' }),
        h('p', { text: 'A plataforma não envia circulares. Copie este texto e envie por email e WhatsApp, com as listas do SIIE.' }), area,
        h('div', { class: 'acoes' }, h('button', { type: 'button', class: 'btn btn-sec', text: 'Copiar texto', onclick: function () {
          var ok = function () { U.aviso('sucesso', 'Texto copiado.', true); };
          if (root.navigator.clipboard && root.navigator.clipboard.writeText) root.navigator.clipboard.writeText(t.texto).then(ok, function () { U.aviso('atencao', 'Não foi possível copiar automaticamente. Selecione o texto e copie com Ctrl+C.', true); });
          else U.aviso('atencao', 'Selecione o texto e copie com Ctrl+C.', true);
        } }))));
    }
    if (r.documento.versoes && r.documento.versoes.length > 1) {
      blocos.push(h('section', { 'aria-labelledby': 'h-ver' }, h('h2', { id: 'h-ver', text: 'Versões' }), h('ul', {}, r.documento.versoes.map(function (v) { return h('li', {}, h('a', { href: '#/direcao/documentos/' + v.id, text: 'Versão ' + v.versao }), ' — ' + v.estado); }))));
    }
    return pagina(d.numero + ' — ' + d.titulo, [blocos, h('p', {}, h('a', { href: '#/direcao/documentos', text: '← Todos os documentos' }))]);
  });

  /* ---------- atividades ---------- */
  U.rota('/direcao/atividades', 'direcao', function () {
    var lista = h('ul', { class: 'lista' }), formBox = h('div', {});
    function desenharLista() {
      var atividades = U.api('cal.interno').atividades;
      lista.replaceChildren.apply(lista, atividades.map(function (a) {
        var apagar = h('button', { type: 'button', class: 'btn btn-sec', text: 'Apagar' });
        apagar.addEventListener('click', function () {
          var conf = h('button', { type: 'button', class: 'btn btn-perigo', text: 'Confirmar: apagar «' + a.titulo + '»' });
          conf.addEventListener('click', function () { U.api('cal.apagar', { id: a.id }); U.aviso('sucesso', 'Atividade apagada.', true); desenharLista(); });
          apagar.replaceWith(conf); conf.focus();
        });
        return h('li', {}, h('h3', { text: a.titulo }), h('div', { class: 'meta' }, [h('span', { text: U.fmtDia(a.data) }), U.chipSeccao(a.seccao), h('span', { class: 'chip ' + (a.publica ? 'est-ok' : 'est-neutro'), text: a.publica ? 'Pública' : 'Só interna' })]),
          h('p', { class: 'pequeno', text: 'Local: ' + (a.local || '—') + ' · ' + (a.horario || '—') }),
          h('div', { class: 'acoes' }, h('button', { type: 'button', class: 'btn btn-sec', text: 'Editar', onclick: function () { formulario(a); } }), apagar));
      }));
    }
    function formulario(a) {
      a = a || {};
      var data = h('input', { type: 'date', id: 'a-data', required: true, value: a.data || '' });
      var tit = h('input', { type: 'text', id: 'a-tit', maxlength: '120', required: true, value: a.titulo || '' });
      var tp = h('input', { type: 'text', id: 'a-tp', maxlength: '120', value: a.tituloPublico || '' });
      var sec = h('select', { id: 'a-sec' }, ['agrupamento'].concat(N.SECCOES).map(function (s) { return h('option', { value: s, text: N.NOMES_SECCAO[s], selected: a.seccao === s ? true : null }); }));
      var pub = h('input', { type: 'checkbox', id: 'a-pub' }); if (a.publica) pub.checked = true;
      var loc = h('input', { type: 'text', id: 'a-loc', value: a.local || '' });
      var hor = h('input', { type: 'text', id: 'a-hor', value: a.horario || '' });
      var notas = h('textarea', { id: 'a-notas' }); notas.value = a.notas || '';
      var pre = h('div', { class: 'cartao', 'aria-live': 'polite' });
      function previsao() {
        var generico = { alcateia: 'Atividade da Alcateia', expedicao: 'Atividade da Expedição', comunidade: 'Atividade da Comunidade', cla: 'Atividade do Clã', agrupamento: 'Atividade do Agrupamento' }[sec.value];
        pre.replaceChildren(h('h3', { text: 'Como aparece no site público' }),
          pub.checked ? h('p', { text: (data.value ? U.fmtDia(data.value) : 'Data por escolher') + ' — ' + (tp.value.trim() || generico) + ' (' + N.NOMES_SECCAO[sec.value] + '). Sem local nem horário.' }) : h('p', { text: 'Não aparece no site público (atividade só interna).' }));
      }
      [data, tp, sec, pub].forEach(function (e) { e.addEventListener('input', previsao); e.addEventListener('change', previsao); });
      previsao();
      var form = h('form', { novalidate: true, onsubmit: function (ev) {
        ev.preventDefault();
        var dados = { id: a.id, data: data.value, titulo: tit.value, tituloPublico: tp.value, seccao: sec.value, publica: pub.checked, local: loc.value, horario: hor.value, notas: notas.value };
        var r = U.api(a.id ? 'cal.atualizar' : 'cal.criar', dados);
        if (!r.ok) { U.aviso('erro', erros(r), true); return; }
        U.aviso('sucesso', a.id ? 'Atividade atualizada.' : 'Atividade criada.', true); formBox.replaceChildren(); desenharLista();
      } }, h('h2', { text: a.id ? 'Editar atividade' : 'Nova atividade' }),
        campo('a-data', 'Data', data), campo('a-tit', 'Título (interno)', tit), campo('a-sec', 'Secção', sec),
        h('div', { class: 'campo' }, h('label', { class: 'marcar', for: 'a-pub' }, pub, h('span', { text: 'Aparece no site público (sem local)' }))),
        campo('a-tp', 'Título público (opcional)', tp, 'Se ficar vazio, usa um título genérico. Não pode revelar o local.'),
        campo('a-loc', 'Local (só interno)', loc), campo('a-hor', 'Horário (só interno)', hor), campo('a-notas', 'Notas (só internas)', notas), pre,
        h('div', { class: 'acoes' }, h('button', { type: 'submit', class: 'btn', text: a.id ? 'Guardar alterações' : 'Criar atividade' }),
          h('button', { type: 'button', class: 'btn btn-sec', text: 'Cancelar', onclick: function () { formBox.replaceChildren(); } })));
      formBox.replaceChildren(form);
      data.focus();
    }
    desenharLista();
    return pagina('Atividades (calendário)', [h('p', { text: 'Só a Direção cria e edita atividades. O calendário público mostra apenas a data, a secção e um título genérico.' }),
      h('div', { class: 'acoes' }, h('button', { type: 'button', class: 'btn', text: 'Nova atividade', onclick: function () { formulario(null); } })), formBox, lista]);
  });

  /* ---------- publicações ---------- */
  U.rota('/direcao/publicacoes', 'direcao', function () {
    var cons = U.api('cons.listar').conselheiros.filter(function (c) { return c.ativo; });
    function opcoes(atual) { return [h('option', { value: '', text: 'Direção (sem delegação)' })].concat(cons.map(function (c) { return h('option', { value: c.email, text: c.nome + ' — ' + (c.funcao || c.papel), selected: atual === c.email ? true : null }); })); }
    var pubs = U.api('pub.listar').publicacoes;
    var lista = h('ul', { class: 'lista' }, pubs.map(function (p) {
      var sel = h('select', { id: 'ed-' + p.id }, opcoes(p.editor));
      return h('li', {}, h('h3', { text: p.nome }), h('div', { class: 'meta' }, [U.chipSeccao(p.seccao), h('span', { text: 'Editor responsável: ' + p.editorNome })]),
        h('div', { class: 'campo' }, h('label', { for: 'ed-' + p.id, text: 'Delegar a' }), sel),
        h('button', { type: 'button', class: 'btn btn-sec', text: 'Guardar editor', onclick: function () {
          var r = U.api('pub.definirEditor', { id: p.id, editor: sel.value || null });
          if (r.ok) refrescar('sucesso', 'Editor de «' + p.nome + '» atualizado.'); else U.aviso('erro', erros(r), true);
        } }));
    }));
    var nome = h('input', { type: 'text', id: 'p-nome', maxlength: '80', required: true });
    var sec = h('select', { id: 'p-sec' }, ['agrupamento'].concat(N.SECCOES).map(function (s) { return h('option', { value: s, text: N.NOMES_SECCAO[s] }); }));
    var ed = h('select', { id: 'p-ed' }, opcoes(null));
    var form = h('form', { novalidate: true, onsubmit: function (ev) {
      ev.preventDefault();
      var r = U.api('pub.criar', { nome: nome.value, seccao: sec.value, editor: ed.value || null });
      if (r.ok) refrescar('sucesso', 'Publicação criada.'); else U.aviso('erro', erros(r), true);
    } }, h('h2', { text: 'Nova publicação (jornal)' }), campo('p-nome', 'Nome do jornal', nome, 'Cada secção escolhe o nome que quiser.'), campo('p-sec', 'Secção', sec), campo('p-ed', 'Editor responsável', ed),
      h('button', { type: 'submit', class: 'btn', text: 'Criar publicação' }));
    return pagina('Publicações e editores', [h('p', { text: 'A Direção aprova os artigos ou delega essa tarefa num conselheiro.' }), lista, form]);
  });

  /* ---------- conselheiros ---------- */
  U.rota('/direcao/conselheiros', 'direcao', function () {
    var cons = U.api('cons.listar').conselheiros;
    var area = h('textarea', { id: 'csv', spellcheck: 'false' });
    var resultado = h('div', { 'aria-live': 'polite' });
    var aplicar = h('button', { type: 'button', class: 'btn', text: 'Aplicar importação', disabled: true });
    function exemplo() {
      var linhas = ['email;nome'];
      cons.forEach(function (c) { if (c.email !== 'mateus.demo@exemplo.invalid') linhas.push(c.email + ';' + c.nome); });
      linhas.push('nova1.demo@exemplo.invalid;Nova Um Demo', 'nova2.demo@exemplo.invalid;Nova Dois Demo');
      area.value = linhas.join('\n'); aplicar.disabled = true; resultado.replaceChildren();
    }
    var MSG = { lista_vazia: 'O ficheiro não tem ninguém. Por segurança, não se aplica.', perda_excessiva: 'A importação removeria mais de metade dos conselheiros. Verifique se o ficheiro está completo.' };
    function previsualizar() {
      var r = U.api('cons.previsualizar', { csv: area.value });
      aplicar.disabled = true;
      if (!r.ok) { U.aviso('erro', MSG[r.erro] || erros(r), true); resultado.replaceChildren(); return; }
      U.limparAviso();
      resultado.replaceChildren(h('h3', { text: 'Pré-visualização (ainda nada foi alterado)' }),
        h('p', { text: 'Vão entrar ' + r.adicionar.length + ', sair ' + r.remover.length + ' e manter-se ' + r.manter + '.' }),
        r.adicionar.length ? h('div', {}, h('h4', { text: 'Entram' }), h('ul', {}, r.adicionar.map(function (c) { return h('li', { text: c.nome + ' (' + c.email + ')' }); }))) : null,
        r.remover.length ? h('div', {}, h('h4', { text: 'Saem (perdem o acesso de imediato)' }), h('ul', {}, r.remover.map(function (c) { return h('li', { text: c.nome + ' (' + c.email + ')' }); }))) : null,
        r.avisos.length ? h('div', { class: 'aviso atencao' }, h('ul', {}, r.avisos.map(function (a) { return h('li', { text: a }); }))) : null,
        r.erros.length ? h('div', { class: 'aviso atencao' }, h('p', { text: 'Linhas ignoradas:' }), h('ul', {}, r.erros.map(function (e) { return h('li', { text: 'Linha ' + e.linha + ': ' + e.motivo }); }))) : null);
      aplicar.disabled = false;
    }
    aplicar.addEventListener('click', function () {
      var r = U.api('cons.aplicar', { csv: area.value });
      if (r.ok) refrescar('sucesso', 'Importação aplicada: entraram ' + r.adicionados + ' e saíram ' + r.removidos + '.'); else U.aviso('erro', MSG[r.erro] || erros(r), true);
    });
    area.addEventListener('input', function () { aplicar.disabled = true; });
    return pagina('Conselheiros', [
      h('p', { text: 'A lista vem do SIIE. Na plataforma real, a Direção importa o ficheiro CSV exportado do SIIE sempre que mudar.' }),
      h('section', { class: 'cartao', 'aria-labelledby': 'h-imp' }, h('h2', { id: 'h-imp', text: 'Importar lista do SIIE' }),
        campo('csv', 'Conteúdo do CSV (colunas «email» e «nome»)', area, 'Separador «;» ou «,». Nesta demonstração cole texto ou use o exemplo.'),
        h('div', { class: 'acoes' }, h('button', { type: 'button', class: 'btn btn-sec', text: 'Usar exemplo (1 sai, 2 entram)', onclick: exemplo }), h('button', { type: 'button', class: 'btn btn-sec', text: 'Pré-visualizar', onclick: previsualizar }), aplicar), resultado),
      h('h2', { text: 'Conselheiros ativos (' + cons.filter(function (c) { return c.ativo; }).length + ')' }),
      h('ul', { class: 'lista' }, cons.map(function (c) { return h('li', {}, h('h3', { text: c.nome }), h('div', { class: 'meta' }, [h('span', { class: 'chip ' + (c.papel === 'direcao' ? 'est-ok' : 'est-neutro'), text: c.papel === 'direcao' ? 'Direção' : 'Conselheiro' }), h('span', { text: c.funcao || '—' }), h('span', { text: c.email })])); }))]);
  });

  U.rota('/direcao/auditoria', 'direcao', function () {
    var e = U.api('aud.listar').entradas;
    return pagina('Auditoria', [h('p', { text: 'Registo só de acrescentar: não há forma de apagar ou editar. Guarda-se 5 anos.' }),
      h('ol', { class: 'lista' }, e.map(function (x) { return h('li', {}, h('strong', { text: x.acao }), h('div', { class: 'meta' }, [h('span', { text: U.fmtQuando(x.quando) }), h('span', { text: x.email || 'sem identificação' }), h('span', { text: x.alvo })])); }))]);
  });
})(window);
