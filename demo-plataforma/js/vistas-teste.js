/* Página «Para quem testa»: cenários guiados, relógio de teste, repor dados, notas exportáveis. */
(function (root) {
  'use strict';
  var U = root.DEMO.ui, h = U.h;
  var CENARIOS = [
    { id: 'c1', t: 'Entrar como conselheira', passos: ['Vá a «Entrar» e escolha o atalho «Conselheira (Inês…)».', 'Peça o código. Abra o «Correio simulado» (botão no topo), copie o código e escreva-o em minúsculas.'],
      esp: 'Entra na área reservada e a faixa de cima mostra o seu nome. O código funciona com maiúsculas ou minúsculas e com ou sem hífen.' },
    { id: 'c2', t: 'Pessoa que não está na lista', passos: ['Em «Entrar», escolha «Pessoa que NÃO está na lista» e peça o código.', 'Tente entrar com um código inventado.'],
      esp: 'A mensagem é igual à de um email registado, e não chega nenhum email. Com um código inventado só aparece «Código inválido ou expirado».' },
    { id: 'c3', t: 'Código errado, expirado e repetido', passos: ['Peça um código e falhe 5 vezes. Depois escreva o certo.', 'Peça outro código, entre, saia, e tente usar o mesmo código outra vez.', 'Peça outro código e avance o relógio de teste 11 minutos (mais abaixo). Tente entrar.'],
      esp: 'Depois de 5 erros o código deixa de servir. Um código só serve uma vez. Passados 10 minutos já não serve.' },
    { id: 'c4', t: 'Ler uma ordem de serviço e «Tomei conhecimento»', passos: ['Como Inês: Documentos → «Regras de segurança nas atividades de inverno».', 'Carregue duas vezes seguidas em «Tomei conhecimento».'],
      esp: 'Fica registado uma só vez e passa a «Confirmado em (data)». Na lista de documentos aparece «Confirmado».' },
    { id: 'c5', t: 'O que um conselheiro NÃO vê', passos: ['Como Inês: veja a lista de documentos.', 'Tente abrir o endereço da Direção: acrescente «#/direcao» ao endereço da página.'],
      esp: 'Não há atas da Direção, rascunhos nem a ata do Conselho ainda por aprovar. A página da Direção diz que não tem permissão.' },
    { id: 'c6', t: 'Emitir uma ordem de serviço', passos: ['Como Marta (Direção): Painel → Documentos → Novo documento.', 'Crie uma ordem de serviço com «Tomei conhecimento», e publique.', 'Entre como Inês e confirme.'],
      esp: 'O número é o seguinte (OS ano/00N). Depois de publicada, os conselheiros veem-na e o painel mostra «Lida por 1 de 19».' },
    { id: 'c7', t: 'Atas do Conselho e da Direção', passos: ['Como Marta: abra a ata do Conselho «Em aprovação» e registe a aprovação com a data da reunião.', 'Entre como Inês e procure a ata.', 'Como Marta, crie uma nova versão da ata aprovada.'],
      esp: 'Só depois de registada como aprovada é que os conselheiros a veem. A versão nova começa em rascunho e a anterior continua visível até a nova ser aprovada. A ata da Direção nunca aparece aos conselheiros.' },
    { id: 'c8', t: 'Circular pronta a copiar', passos: ['Como Marta: abra a circular «Acampamento de agrupamento…» e use «Copiar texto».'],
      esp: 'O texto vem completo, com número, data e público-alvo, pronto a colar num email ou no WhatsApp. A plataforma não envia nada.' },
    { id: 'c9', t: 'Calendário em duas camadas', passos: ['Como Marta: Atividades → Nova atividade, pública, com um local.', 'Veja o calendário no site público (sem sessão). Depois veja o «Calendário completo» como Inês.', 'Tente escrever o local no título público.'],
      esp: 'No site público aparecem só a data, a secção e um título genérico. O local só aparece na área reservada. A plataforma recusa um título público que revele o local.' },
    { id: 'c10', t: 'Artigo em nome de uma equipa', passos: ['Como Leonor: Escrever artigo para «Rota do Clã», em nome de uma equipa, com a data de uma atividade já passada.', 'Como Marta: Revisão de artigos. Veja que «Publicar» está inativo, assinale os 4 pontos e publique.', 'Veja o artigo no site público. Tente também um artigo com data futura.'],
      esp: 'Sem os 4 pontos não há publicação. O artigo público mostra a equipa e nunca o nome de quem escreveu. Uma atividade futura não se publica.' },
    { id: 'c11', t: 'Delegar um editor', passos: ['Como Marta: Publicações e editores → delegue «Rota do Clã» em Tiago.', 'Entre como Tiago (Editor).'],
      esp: 'Tiago passa a ver «Revisão de artigos» e só revê os artigos dessa publicação.' },
    { id: 'c12', t: 'Devolver um artigo', passos: ['Como Jorge (editor do Diário de Bordo): em Revisão, devolva «Os nós que aprendemos» com um comentário.', 'Entre como Ana (ou use a conta de quem submeteu) e veja «Os meus artigos».'],
      esp: 'O comentário é obrigatório. Quem escreveu vê o comentário e pode corrigir e reenviar. (Proposta nova: avalie se faz falta.)' },
    { id: 'c13', t: 'Importar a lista do SIIE', passos: ['Como Marta: Conselheiros → «Usar exemplo» → Pré-visualizar → Aplicar.', 'Tente entrar como Mateus.', 'Experimente apagar todo o texto e pré-visualizar.'],
      esp: 'A pré-visualização mostra quem entra e quem sai antes de mexer em nada. Mateus perde o acesso de imediato. Um ficheiro vazio, ou que removesse mais de metade, é recusado. A Direção nunca é removida pela importação.' },
    { id: 'c14', t: 'Texto com símbolos estranhos', passos: ['Como Marta: crie uma ordem de serviço com o título «<b>teste</b>» e o texto «=SOMA(1;1)».'],
      esp: 'Aparece exatamente como foi escrito, sem negrito e sem cálculo.' },
    { id: 'c15', t: 'Acessibilidade e telemóvel', passos: ['Percorra a entrada e um documento só com o teclado (Tab, Enter, Esc).', 'Aumente o zoom para 200 %.', 'Abra no telemóvel, na vertical. Experimente imprimir um documento.'],
      esp: 'Tudo se alcança com o teclado, o foco vê-se sempre, nada fica cortado ao ampliar, e a impressão mostra só o documento.' },
    { id: 'c16', t: 'Linguagem e clareza', passos: ['Leia os textos como se fosse um dirigente que nunca viu a plataforma.'],
      esp: 'Nota livre: o que não se percebe, o que falta e o que sobra.' }
  ];
  var DIFERENCAS_BASE = [
    'O email é simulado (na plataforma real é enviado pelo Google, a partir da conta do Agrupamento).',
    'Aqui o código fica guardado em claro; na plataforma real guarda-se só um resumo (hash) dele.',
    'Os dados ficam só neste browser (na plataforma real vivem numa folha na Drive Partilhada do Agrupamento).',
    'Não há anexos PDF nem fotografias nesta demonstração.',
    'Não se valida aqui o que depende do Google: login anónimo, quotas de email, PDFs privados e comportamento dentro do Google Sites. Isso é o teste técnico da Fase 0.',
    'São propostas novas, a avaliar pela Direção: devolver artigos com comentário, o autor não aprovar o próprio artigo, o título público nunca revelar o local, e a ata da Direção visível só à Direção.'
  ];

  var CENARIOS_TODOS = CENARIOS.concat((root.DEMO.config && root.DEMO.config.cenariosExtra) || []);
  var DIFERENCAS = DIFERENCAS_BASE.concat((root.DEMO.config && root.DEMO.config.diferencasExtra) || []);

  U.rota('/teste', 'publico', function () {
    var notas = U.notas();
    var rel = h('output', { id: 'hora-sim', 'aria-live': 'polite' });
    function hora() { rel.textContent = U.fmtQuando(new Date(Date.now() + (U.estado().offsetMs || 0)).toISOString()) + ((U.estado().offsetMs || 0) ? ' (relógio avançado ' + Math.round(U.estado().offsetMs / 60000) + ' min)' : ''); }
    function avancar(min) { U.estado().offsetMs = (U.estado().offsetMs || 0) + min * 60000; U.guardar(); hora(); }
    hora();
    var repor = h('div', { class: 'acoes' });
    function pedirRepor() {
      var sim = h('button', { type: 'button', class: 'btn btn-perigo', text: 'Sim, repor os dados fictícios' });
      var nao = h('button', { type: 'button', class: 'btn btn-sec', text: 'Cancelar' });
      sim.addEventListener('click', function () { U.repor(); U.avisoDepois('sucesso', 'Dados repostos. As suas notas de teste mantêm-se.'); U.ir('#/'); });
      nao.addEventListener('click', function () { repor.replaceChildren(h('button', { type: 'button', class: 'btn btn-sec', text: 'Repor dados fictícios', onclick: pedirRepor })); });
      repor.replaceChildren(h('p', { text: 'Isto apaga o que fez na demonstração e volta aos dados iniciais.' }), sim, nao); sim.focus();
    }
    repor.appendChild(h('button', { type: 'button', class: 'btn btn-sec', text: 'Repor dados fictícios', onclick: pedirRepor }));

    var cartoes = CENARIOS_TODOS.map(function (c, i) {
      var n = notas[c.id] || {};
      var ok = h('input', { type: 'checkbox', id: 'ok-' + c.id }); if (n.ok) ok.checked = true;
      var tx = h('textarea', { id: 'nota-' + c.id }); tx.value = n.nota || '';
      function guardar() { var all = U.notas(); all[c.id] = { ok: ok.checked, nota: tx.value }; U.guardarNotas(all); }
      ok.addEventListener('change', guardar); tx.addEventListener('input', guardar);
      return h('details', { class: 'cartao' }, h('summary', { text: (i + 1) + '. ' + c.t }),
        h('h3', { text: 'O que fazer' }), h('ol', {}, c.passos.map(function (p) { return h('li', { text: p }); })),
        h('h3', { text: 'O que deve acontecer' }), h('p', { text: c.esp }),
        h('div', { class: 'campo' }, h('label', { class: 'marcar', for: 'ok-' + c.id }, ok, h('span', { text: 'Funcionou como esperado' }))),
        h('div', { class: 'campo' }, h('label', { for: 'nota-' + c.id, text: 'As suas notas (opcional)' }), tx));
    });
    var relatorio = h('textarea', { id: 'relatorio', readonly: true, 'aria-label': 'Relatório de testes' });
    function gerar() {
      var all = U.notas(), linhas = ['Relatório de testes da demonstração — ' + new Date().toLocaleDateString('pt-PT'), ''];
      CENARIOS_TODOS.forEach(function (c, i) { var n = all[c.id] || {}; linhas.push((n.ok ? '[x] ' : '[ ] ') + (i + 1) + '. ' + c.t + (n.nota ? '\n    Notas: ' + n.nota : '')); });
      relatorio.value = linhas.join('\n'); U.anunciar('Relatório gerado.');
    }
    return { titulo: 'Para quem testa', nodo: h('div', { class: 'centro' }, h('h1', { text: 'Para quem testa' }),
      h('p', { text: 'Obrigado por testar! Esta demonstração mostra como a plataforma funcionaria, com pessoas e dados inventados. Percorra os cenários, assinale o que funcionou e escreva o que estranhou. Nada do que fizer aqui afeta dados reais.' }),
      h('section', { 'aria-labelledby': 'h-dif' }, h('h2', { id: 'h-dif', text: 'O que esta demonstração não é' }), h('ul', {}, DIFERENCAS.map(function (d) { return h('li', { text: d }); }))),
      h('section', { class: 'cartao', 'aria-labelledby': 'h-fer' }, h('h2', { id: 'h-fer', text: 'Ferramentas de teste' }),
        h('p', {}, 'Hora simulada: ', rel), h('div', { class: 'acoes' },
          h('button', { type: 'button', class: 'btn btn-sec', text: 'Avançar 11 minutos (o código expira)', onclick: function () { avancar(11); } }),
          h('button', { type: 'button', class: 'btn btn-sec', text: 'Avançar 5 horas (a sessão expira)', onclick: function () { avancar(300); } }),
          h('button', { type: 'button', class: 'btn btn-sec', text: 'Repor relógio', onclick: function () { U.estado().offsetMs = 0; U.guardar(); hora(); } })), repor),
      h('section', { 'aria-labelledby': 'h-cen' }, h('h2', { id: 'h-cen', text: 'Cenários de teste' }), h('div', { class: 'lista' }, cartoes)),
      h('section', { class: 'cartao', 'aria-labelledby': 'h-rel' }, h('h2', { id: 'h-rel', text: 'Relatório para enviar' }),
        h('p', { text: 'Gere o relatório e copie-o para uma mensagem. As notas ficam guardadas neste browser.' }), h('div', { class: 'campo' }, relatorio),
        h('div', { class: 'acoes' }, h('button', { type: 'button', class: 'btn', text: 'Gerar relatório', onclick: gerar }),
          h('button', { type: 'button', class: 'btn btn-sec', text: 'Copiar relatório', onclick: function () {
            if (!relatorio.value) gerar();
            if (root.navigator.clipboard && root.navigator.clipboard.writeText) root.navigator.clipboard.writeText(relatorio.value).then(function () { U.aviso('sucesso', 'Relatório copiado.', true); }, function () { U.aviso('atencao', 'Selecione o texto e copie com Ctrl+C.', true); });
            else U.aviso('atencao', 'Selecione o texto e copie com Ctrl+C.', true);
          } })))) };
  });
})(window);
