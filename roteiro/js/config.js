/* Configuração do «Roteiro 1246»: nomes, navegação e cenários de teste próprios. Carrega antes do motor. */
(function (root) {
  'use strict';
  root.DEMO = root.DEMO || {};
  var DIRECAO = 'Quadro de rota';
  root.DEMO.config = {
    sufixoTitulo: ' · Roteiro 1246',
    nomePainel: DIRECAO,
    navPublica: function (link, caminho, comSessao) {
      return [
        link('#/conhecer', 'Quero conhecer', caminho),
        link('#/calendario', 'O ano no trilho', caminho),
        link('#/jornais', 'Jornais', caminho),
        link('#/noticias', 'Notícias', caminho),
        comSessao ? link('#/area', 'Acampamento base', caminho) : link('#/entrar', 'Conselheiros', caminho)
      ];
    },
    navReservada: function (link, caminho, eu, editor) {
      var its = [link('#/area', 'Acampamento base', caminho, true), link('#/documentos', 'Documentos', caminho), link('#/calendario-interno', 'Calendário completo', caminho),
        link('#/escrever', 'Escrever artigo', caminho), link('#/meus-artigos', 'Os meus artigos', caminho)];
      if (editor) its.push(link('#/revisao', 'Revisão de artigos', caminho));
      if (eu.papel === 'direcao') its.push(link('#/direcao', DIRECAO, caminho));
      return its;
    },
    aoRenderizar: function (caminho) { root.document.body.setAttribute('data-rota', caminho === '/' ? 'inicio' : 'outra'); },
    cenariosExtra: [
      { id: 'r1', t: 'Descobrir a secção pela idade (site novo)', passos: ['No Início, vá a «Quantos anos tem?» e escreva 7, depois 12, 16 e 20.', 'Experimente também 5, 25, uma letra e um número com vírgula.'],
        esp: 'Aparece Alcateia, Expedição, Comunidade e Clã. Aos 5 diz que ainda não e quando; aos 25 diz que pode ser conselheiro; entradas inválidas pedem só um número.' },
      { id: 'r2', t: '«Quero conhecer»: contactar sem deixar dados', passos: ['Carregue em «Quero conhecer», escolha uma idade e leia o texto preparado.', 'Use «Copiar texto» e depois «Abrir no meu email».'],
        esp: 'O texto vem escrito e editável. O endereço é de exemplo. Nada do que escrever fica guardado nem é enviado por este site.' },
      { id: 'r3', t: 'Primeira impressão (3 segundos)', passos: ['Abra o Início no telemóvel e olhe 3 segundos. Depois responda por escrito.'],
        esp: 'Nota livre: percebeu o que é o Agrupamento e o que fazer a seguir? O aspeto transmite o que o Agrupamento é?' },
      { id: 'r4', t: 'Acampamento base e Quadro de rota', passos: ['Entre como Inês e veja o que a página inicial lhe pede primeiro.', 'Entre como Marta e veja «o que falta decidir hoje».'],
        esp: 'Cada pessoa começa pelo que tem para fazer, sem ter de procurar. A pré-visualização «o que o público vê» nunca mostra locais.' }
    ],
    diferencasExtra: [
      'As fotografias são ilustrativas. Na versão real usam-se fotografias do Agrupamento, com consentimento de imagem e sem rostos identificáveis de menores.',
      'Os passos de «Como entrar», as perguntas frequentes, o sábado-tipo e as faixas etárias são texto de exemplo: a Direção confirma o processo e os números reais.',
      'O endereço de email de «Quero conhecer» é fictício. Se a Direção quiser uma lista de pedidos dentro da plataforma, é uma decisão nova (consentimento e prazo de retenção).'
    ]
  };
})(window);
