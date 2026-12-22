/* Configuração do «Estúdio Cinético 1246»: nomes, navegação, View Transitions e cenários próprios. Carrega antes do motor. */
(function (root) {
  'use strict';
  root.DEMO = root.DEMO || {};
  var DIRECAO = 'Sala de comando';
  root.DEMO.config = {
    sufixoTitulo: ' · Estúdio Cinético · Agr. 1246',
    nomePainel: DIRECAO,
    transicaoVista: true,
    navPublica: function (link, caminho, comSessao) {
      return [
        link('#/conhecer', 'Quero conhecer', caminho),
        link('#/calendario', 'Calendário', caminho),
        link('#/jornais', 'Jornais', caminho),
        link('#/noticias', 'Notícias', caminho),
        comSessao ? link('#/area', 'Estação 1246', caminho) : link('#/entrar', 'Conselheiros', caminho)
      ];
    },
    navReservada: function (link, caminho, eu, editor) {
      var its = [
        link('#/area', 'Estação 1246', caminho, true),
        link('#/documentos', 'Documentos', caminho),
        link('#/calendario-interno', 'Calendário completo', caminho),
        link('#/escrever', 'Escrever artigo', caminho),
        link('#/meus-artigos', 'Os meus artigos', caminho)
      ];
      if (editor) its.push(link('#/revisao', 'Revisão de artigos', caminho));
      if (eu.papel === 'direcao') its.push(link('#/direcao', DIRECAO, caminho));
      return its;
    },
    aoRenderizar: function (caminho) {
      root.document.body.setAttribute('data-rota', caminho === '/' ? 'inicio' : 'outra');
      if (root.DEMO.movimento && caminho !== '/') root.DEMO.movimento.pararPalavra();
    },
    cenariosExtra: [
      {
        id: 'k1',
        t: 'Controlo explícito de movimento (WCAG 2.2.2)',
        passos: [
          'No Início, observe a palavra dinâmica no título, a fita das secções e a barra de progresso ao fazer scroll.',
          'Carregue em «Pausar movimento» na faixa superior e depois em «Retomar movimento».'
        ],
        esp: 'Ao pausar, todas as animações (título, fita, barra de progresso e transições de ecrã) param de imediato sem esconder texto. O botão alterna o rótulo claramente.'
      },
      {
        id: 'k2',
        t: 'Descobrir a secção pela idade sem guardar dados',
        passos: ['No Ato 01, escreva 8, depois 12, 15, 19 e por fim 4 e «abc».'],
        esp: 'Destaca Alcateia, Expedição, Comunidade e Clã com aria-current; aos 4 indica entrada aos 6 anos; texto inválido pede só um número. Nada é guardado.'
      },
      {
        id: 'k3',
        t: '«Quero conhecer» com rascunho pronto e zero recolha',
        passos: ['Abra «Quero conhecer», indique uma idade e teste «Copiar texto» e «Abrir no meu email».'],
        esp: 'Preenche o email de exemplo sem guardar dados no navegador nem enviar nada pelo site.'
      },
      {
        id: 'k4',
        t: 'Transições de vista e áreas reservadas (Estação 1246 / Sala de comando)',
        passos: ['Entre como Inês (conselheira) e navegue entre Estação 1246 e Documentos; depois entre como Marta (Direção).'],
        esp: 'As mudanças de ecrã são suaves (ou instantâneas se o movimento estiver pausado) e a vista pública nunca revela locais de atividades.'
      }
    ],
    diferencasExtra: [
      'Nota técnica sobre Google Sites: páginas nativas do Google Sites são estáticas. Efeitos cinéticos (barra de progresso, fita, transições) funcionam apenas na Web App ou em blocos Embed.',
      'As fotografias são ilustrativas. Na versão final entram fotografias do Agrupamento com consentimento verificado no SIIE e sem rostos identificáveis de menores.',
      'O email em «Quero conhecer» é fictício e as redes sociais são ativadas pela Direção no lançamento, sem cookies nem rastreadores.'
    ]
  };
})(window);
