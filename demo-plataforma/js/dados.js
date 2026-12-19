/* Dados FICTÍCIOS da demonstração. Nada aqui é real: pessoas e emails inventados (@exemplo.invalid),
 * locais inventados, menores só com primeiro nome ou nome de equipa. As datas são relativas a «hoje». */
(function (root) {
  'use strict';
  var N = (typeof module !== 'undefined' && module.exports) ? require('./nucleo.js') : root.DEMO.nucleo;
  var D = '@exemplo.invalid';

  function criarSeed(hoje) {
    function dia(n) { return N.addDias(hoje, n); }
    function iso(n, hora) { return dia(n) + 'T' + (hora || '19:30') + ':00.000Z'; }

    var gente = [
      ['marta', 'Marta Demo', 'direcao', 'Chefe de Agrupamento', ''],
      ['rui', 'Rui Demo', 'direcao', 'Secretário', ''],
      ['teresa', 'Teresa Demo', 'direcao', 'Tesoureira', ''],
      ['paulo', 'Paulo Demo', 'direcao', 'Vice-Chefe de Agrupamento', ''],
      ['ines', 'Inês Demo', 'conselheiro', 'Chefe de unidade', 'alcateia'],
      ['jorge', 'Jorge Demo', 'conselheiro', 'Chefe de unidade', 'expedicao'],
      ['sofia', 'Sofia Demo', 'conselheiro', 'Chefe de unidade', 'comunidade'],
      ['tiago', 'Tiago Demo', 'conselheiro', 'Chefe de unidade', 'cla'],
      ['carla', 'Carla Demo', 'conselheiro', 'Animadora', 'alcateia'],
      ['nuno', 'Nuno Demo', 'conselheiro', 'Animador', 'alcateia'],
      ['ana', 'Ana Demo', 'conselheiro', 'Animadora', 'expedicao'],
      ['pedro', 'Pedro Demo', 'conselheiro', 'Animador', 'expedicao'],
      ['helena', 'Helena Demo', 'conselheiro', 'Animadora', 'comunidade'],
      ['bruno', 'Bruno Demo', 'conselheiro', 'Candidato a dirigente', 'comunidade'],
      ['diana', 'Diana Demo', 'conselheiro', 'Candidata a dirigente', 'alcateia'],
      ['filipe', 'Filipe Demo', 'conselheiro', 'Caminheiro', 'cla'],
      ['leonor', 'Leonor Demo', 'conselheiro', 'Caminheira', 'cla'],
      ['mateus', 'Mateus Demo', 'conselheiro', 'Caminheiro', 'cla'],
      ['rita', 'Rita Demo', 'conselheiro', 'Caminheira', 'cla']
    ].map(function (g) { return { email: g[0] + '.demo' + D, nome: g[1], papel: g[2], ativo: true, funcao: g[3], seccao: g[4] }; });

    function em(n) { return n + '.demo' + D; }

    var docs = [
      { id: 'd1', tipo: 'OS', seq: 5, data: dia(-40), titulo: 'Calendário de reuniões do Conselho de Agrupamento', estado: 'Publicado', exige_leitura: false,
        corpo: 'O Conselho de Agrupamento reúne uma vez por mês, ao sábado, depois das atividades de secção.\n\nAs datas ficam no calendário interno da plataforma.\n\nA presença dos chefes de unidade é essencial.' },
      { id: 'd2', tipo: 'OS', seq: 6, data: dia(-9), titulo: 'Regras de segurança nas atividades de inverno', estado: 'Publicado', exige_leitura: true,
        corpo: 'A partir desta data, todas as atividades de inverno seguem as regras abaixo.\n\n1. Levar sempre uma farmácia de campo completa.\n2. Confirmar a previsão do tempo na véspera.\n3. Registar o plano de contingência na ficha da atividade.\n\nPede-se a todos os conselheiros que confirmem que tomaram conhecimento desta ordem de serviço.' },
      { id: 'd3', tipo: 'OS', seq: 7, data: dia(-1), titulo: 'Inscrições para o acampamento de agrupamento', estado: 'Rascunho', exige_leitura: true,
        corpo: 'Rascunho: abrem as inscrições para o acampamento. Rever datas e valores antes de publicar.' },
      { id: 'd4', tipo: 'CIR', seq: 10, data: dia(-30), titulo: 'Quotas do ano escutista', estado: 'Publicado', publico_alvo: 'Conselheiros',
        corpo: 'Lembramos que o pagamento das quotas deve ser feito até ao fim do mês.\n\nQualquer dúvida, falar com a Tesouraria.' },
      { id: 'd5', tipo: 'CIR', seq: 11, data: dia(-5), titulo: 'Acampamento de agrupamento: informações gerais', estado: 'Publicado', publico_alvo: 'Todos',
        corpo: 'Caros pais e escuteiros,\n\nO acampamento de agrupamento decorrerá no fim de semana indicado no calendário. O programa detalhado segue por email e WhatsApp, como habitualmente.\n\nBom caminho!' },
      { id: 'd6', tipo: 'ATA-CA', seq: 1, data: dia(-60), titulo: 'Ata da reunião do Conselho de Agrupamento', estado: 'Aprovada', aprovada_em: dia(-30),
        corpo: 'Presentes: conselheiros do agrupamento.\n\nPontos tratados: balanço do 1.º período, calendário de atividades e preparação do acampamento.\n\nAprovada na reunião seguinte.' },
      { id: 'd7', tipo: 'ATA-CA', seq: 2, data: dia(-30), titulo: 'Ata da reunião do Conselho de Agrupamento', estado: 'Em aprovação',
        corpo: 'Presentes: conselheiros do agrupamento.\n\nPontos tratados: ordens de serviço novas, regras de segurança e quotas.\n\nA aguardar aprovação na reunião seguinte.' },
      { id: 'd8', tipo: 'ATA-DIR', seq: 4, data: dia(-20), titulo: 'Ata da reunião de Direção', estado: 'Aprovada', aprovada_em: dia(-13),
        corpo: 'Reunião restrita à Direção. Assuntos internos de gestão (conteúdo fictício).' },
      { id: 'd9', tipo: 'ATA-DIR', seq: 5, data: dia(-3), titulo: 'Ata da reunião de Direção', estado: 'Rascunho',
        corpo: 'Rascunho da ata da última reunião de Direção (conteúdo fictício).' }
    ].map(function (d) {
      var ano = Number(d.data.slice(0, 4));
      return Object.assign({ ano: ano, numero: d.tipo + ' ' + ano + '/' + (d.seq < 10 ? '00' + d.seq : '0' + d.seq), versao: 1, exige_leitura: false,
        publico_alvo: null, aprovada_em: null, substituida: false, autor: em('marta') }, d);
    });

    var leitores = gente.filter(function (c) { return ['ines', 'mateus', 'rita', 'diana', 'bruno'].indexOf(c.email.split('.')[0]) < 0; });
    var leituras = leitores.map(function (c, i) { return { docId: 'd2', email: c.email, quando: iso(-8 + (i % 6), (10 + (i % 9)) + ':15') }; });

    var atividades = [
      { id: 'at1', data: dia(6), titulo: 'Reunião de secção', seccao: 'alcateia', publica: true, local: 'Sede (local fictício)', horario: '15h00–18h00', notas: 'Trazer lanche (nota interna fictícia).' },
      { id: 'at2', data: dia(7), titulo: 'Atividade de secção', seccao: 'expedicao', publica: true, local: 'Parque do Exemplo (local fictício)', horario: '14h30–18h30', notas: 'Ponto de encontro à porta da sede.' },
      { id: 'at3', data: dia(13), titulo: 'Atividade de agrupamento', seccao: 'agrupamento', publica: true, local: 'Pavilhão Inventado', horario: '10h00–17h00', notas: 'Almoço partilhado.' },
      { id: 'at4', data: dia(14), titulo: 'Reunião do Conselho de Agrupamento', seccao: 'agrupamento', publica: false, local: 'Sede (local fictício)', horario: '18h00–19h30', notas: 'Aprovar a ata em aprovação.' },
      { id: 'at5', data: dia(20), titulo: 'Atividade de secção', seccao: 'comunidade', publica: true, local: 'Biblioteca Imaginária', horario: '15h00–18h00', notas: '' },
      { id: 'at6', data: dia(27), titulo: 'Atividade de secção', seccao: 'cla', publica: true, local: 'Quinta Fictícia', horario: '09h00–17h00', notas: 'Levar cantil.' },
      { id: 'at7', data: dia(35), titulo: 'Reunião de Direção', seccao: 'agrupamento', publica: false, local: 'Casa da Direção (fictícia)', horario: '21h00', notas: 'Assuntos internos.' },
      { id: 'at8', data: dia(41), titulo: 'Acampamento de agrupamento', seccao: 'agrupamento', publica: true, local: 'Parque de campismo Imaginário', horario: 'Sábado e domingo', notas: 'Lista de material enviada por circular.' }
    ].map(function (a) { a.tituloPublico = ''; return a; });

    var publicacoes = [
      { id: 'noticias', nome: 'Notícias do Agrupamento', seccao: 'agrupamento', editor: null },
      { id: 'jornal-agrupamento', nome: 'Voz do Estoril (jornal do Agrupamento)', seccao: 'agrupamento', editor: null },
      { id: 'jornal-alcateia', nome: 'Uivo da Alcateia', seccao: 'alcateia', editor: em('ines') },
      { id: 'jornal-expedicao', nome: 'Diário de Bordo', seccao: 'expedicao', editor: em('jorge') },
      { id: 'jornal-comunidade', nome: 'Caderno de Pioneiros', seccao: 'comunidade', editor: em('sofia') },
      { id: 'jornal-cla', nome: 'Rota do Clã', seccao: 'cla', editor: null }
    ];

    function art(id, pub, titulo, texto, equipa, autor, dataAt, estado, extra) {
      return Object.assign({ id: id, publicacaoId: pub, titulo: titulo, texto: texto, equipa: equipa, autorEmail: em(autor), dataAtividade: dia(dataAt),
        estado: estado, comentario: '', fotografias: false, submetidoEm: iso(dataAt + 1), aprovadoEm: estado === 'Publicado' ? iso(dataAt + 3) : null,
        aprovadoPor: estado === 'Publicado' ? em('marta') : null }, extra || {});
    }
    var artigos = [
      art('a1', 'noticias', 'Festa de Natal do Agrupamento', 'No sábado passado, as quatro secções reuniram-se para a festa de Natal. Houve canções, jogos e um presépio feito por todos.\n\nObrigado a quem ajudou a preparar tudo!', 'Equipa de Natal', 'carla', -12, 'Publicado'),
      art('a2', 'noticias', 'Recolha de alimentos', 'As equipas recolheram alimentos para famílias da freguesia. O Tomás e a Beatriz ajudaram a separar os produtos por categoria.', 'Equipa Solidária', 'tiago', -20, 'Publicado'),
      art('a3', 'jornal-alcateia', 'A caça ao tesouro dos Lobitos', 'Os Lobitos seguiram pistas, resolveram enigmas e encontraram o tesouro: uma caixa com marcadores de livros desenhados por eles.', 'Seeonee', 'ines', -15, 'Publicado'),
      art('a4', 'jornal-expedicao', 'Dia de campo da Expedição', 'A patrulha montou um abrigo com cordas e lonas. Aprendemos três nós novos e a cozinhar numa fogueira.', 'Patrulha Farol', 'jorge', -18, 'Publicado'),
      art('a5', 'jornal-comunidade', 'Projeto de voluntariado dos Pioneiros', 'A equipa de projeto visitou um lar de idosos para ler histórias e jogar às cartas. Foi uma tarde de boa conversa.', 'Equipa Horizonte', 'sofia', -22, 'Publicado'),
      art('a6', 'jornal-cla', 'Caminhada de reflexão do Clã', 'Os caminheiros fizeram uma caminhada em silêncio e partilharam o que cada um levou no coração.', 'Clã Aurora', 'tiago', -25, 'Publicado'),
      art('a7', 'jornal-agrupamento', 'Entrevista ao chefe mais antigo', 'Conversámos com um dirigente sobre as suas memórias de escutismo e o que mudou ao longo dos anos.', 'Redação da Voz', 'diana', -8, 'Publicado'),
      art('a8', 'jornal-expedicao', 'Os nós que aprendemos', 'Escrevemos um guia ilustrado dos nós que aprendemos este período.', 'Patrulha Farol', 'ana', -5, 'Submetido'),
      art('a9', 'jornal-alcateia', 'A nossa mascote nova', 'Os Lobitos escolheram o nome da nova mascote da sede depois de uma votação cheia de risos.', 'Seeonee', 'carla', -4, 'Submetido'),
      art('a10', 'noticias', 'Jantar de agrupamento', 'Houve um jantar com pais e escuteiros para angariar fundos.', 'Equipa de Natal', 'filipe', -6, 'Submetido'),
      art('a11', 'jornal-cla', 'Passeio de bicicleta', 'O Clã fez um passeio de bicicleta e muitos quilómetros.', 'Clã Aurora', 'leonor', -9, 'Devolvido', { comentario: 'Falta contar o que aprenderam. Pode acrescentar duas frases?' })
    ];

    return {
      v: 1, offsetMs: 0, seqId: 100, hoje: hoje,
      conselheiros: gente, documentos: docs, leituras: leituras, atividades: atividades,
      publicacoes: publicacoes, artigos: artigos, auditoria: [], caixa: [], codigos: {}, sessoes: {}, pedidos: []
    };
  }

  var api = { criarSeed: criarSeed };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.DEMO = root.DEMO || {}; root.DEMO.dados = api; }
})(typeof self !== 'undefined' ? self : this);
