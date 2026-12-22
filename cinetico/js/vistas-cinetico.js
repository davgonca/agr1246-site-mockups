/* Vistas próprias do «Estúdio Cinético 1246»: início cinético em atos, «Quero conhecer», Estação 1246 e Sala de comando.
   Reutiliza integralmente o motor demo-plataforma/js/nucleo.js e o cálculo de idades de roteiro/js/idades.js.
   Todo o conteúdo entra como TEXTO (nunca innerHTML) e a vista pública nunca mostra locais nem autores. */
(function (root) {
  'use strict';
  var U = root.DEMO.ui, h = U.h, N = U.N, I = root.DEMO.idades, M = root.DEMO.movimento;
  var CONTACTO_EXEMPLO = 'contacto@exemplo.invalid';

  var SECCOES = {
    alcateia: { nome: 'Alcateia', idades: '6–9', lema: 'Da melhor vontade', frase: 'Jogos, imaginário da Selva e descoberta em Bando — o primeiro passo no ar livre.' },
    expedicao: { nome: 'Expedição', idades: '10–13', lema: 'Sempre Alerta', frase: 'Vida de Patrulha, orientação, pioneirismo e primeiras noites de campo com autonomia.' },
    comunidade: { nome: 'Comunidade', idades: '14–17', lema: 'Sempre Alerta', frase: 'Empreendimentos escolhidos pelos jovens, redação de jornal e serviço na freguesia.' },
    cla: { nome: 'Clã', idades: '18–21', lema: 'Servir', frase: 'Caminho, projeto pessoal de vida e serviço à comunidade — a ponte para ser dirigente.' }
  };
  var ORDEM = ['alcateia', 'expedicao', 'comunidade', 'cla'];
  var MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }
  function primeiroNome(n) { return String(n).split(' ')[0]; }
  function nota(texto) { return h('p', { class: 'exemplo', text: texto }); }

  function fitaItem(texto) {
    return [h('span', { text: texto }), h('span', { class: 'fita-ponto', 'aria-hidden': 'true' })];
  }

  /* ---------- Início (Palco Cinético + 5 Atos) ---------- */
  U.rota('/', 'publico', function () {
    var tudo = U.api('publico.tudo');
    var cal = U.api('publico.calendario').atividades.slice(0, 5);
    var nJornais = tudo.publicacoes.filter(function (p) { return p.id !== 'noticias'; }).length;

    /* ATO 0 · Palco de abertura com tipografia cinética de baseline estável */
    var palavra = h('span', { class: 'palavra-caixa', text: 'aventura.' });
    var abertura = h('section', { class: 'palco-ato palco-hero', 'aria-labelledby': 'h-palco' },
      h('img', {
        class: 'palco-foto',
        src: '../img/banner-campo-960.webp',
        srcset: '../img/banner-campo-480.webp 480w, ../img/banner-campo-960.webp 960w, ../img/banner-campo.webp 1280w',
        sizes: '100vw',
        alt: '',
        width: '1280',
        height: '720',
        fetchpriority: 'high'
      }),
      h('div', { class: 'palco-conteudo centro' },
        h('div', {},
          h('p', { class: 'etiqueta-ato', text: 'Agr. 1246 · São Pedro e São João do Estoril' }),
          h('h1', { id: 'h-palco' }, 'Aqui cresce-se em ', palavra),
          h('p', { class: 'palco-sub', text: 'Escutismo dos 6 aos 21 anos entre o pinhal e o mar — um site vivo para famílias, jornais de secção e gestão protegida para conselheiros.' }),
          h('div', { class: 'palco-acoes' },
            h('a', { class: 'btn btn-pulso', href: '#/conhecer', text: 'Quero conhecer o 1246' }),
            h('a', { class: 'ligacao-clara', href: '#/calendario', text: 'Calendário público' }),
            h('a', { class: 'ligacao-clara', href: '#/entrar', text: 'Entrar (conselheiros)' }))),
        h('aside', { class: 'palco-metricas', 'aria-label': 'Resumo do agrupamento em números' },
          h('dl', {},
            h('div', {}, h('dt', { text: 'Idades' }), h('dd', { text: '6–21 anos' })),
            h('div', {}, h('dt', { text: 'Onde começar' }), h('dd', { text: '4 secções' })),
            h('div', {}, h('dt', { text: 'Jornais ativos' }), h('dd', { text: String(nJornais) })),
            h('div', {}, h('dt', { text: 'Locais públicos' }), h('dd', { text: '0 (E:MS)' }))),
          h('p', { class: 'pequeno', text: 'Pode pausar todas as animações a qualquer momento no botão «Pausar movimento» no topo.' }))),
      h('p', { class: 'legenda-foto', text: 'Imagem ilustrativa' }));

    /* Fita cinética entre o palco e o Ato 01 */
    var itensFita = [
      'I · Alcateia (6–9)', 'II · Expedição (10–13)', 'III · Comunidade (14–17)',
      'IV · Clã (18–21)', 'Escutismo Movimento Seguro', 'Sempre Alerta para Servir'
    ];
    var grupoFita = function (oculto) {
      var nós = [];
      itensFita.forEach(function (t) { nós = nós.concat(fitaItem(t)); });
      return h('div', { class: oculto ? 'fita-grupo fita-copia' : 'fita-grupo', 'aria-hidden': oculto ? 'true' : null }, nós);
    };
    var fita = h('div', { class: 'fita-cinetica', role: 'region', 'aria-label': 'Secções e valores do Agrupamento 1246' },
      h('div', { class: 'fita-pista' }, grupoFita(false), grupoFita(true)));

    /* ATO 01 · Descobre a secção pela idade */
    var inp = h('input', { type: 'text', id: 'idade', inputmode: 'numeric', autocomplete: 'off', maxlength: '2', size: '3', 'aria-describedby': 'idade-ajuda idade-resposta' });
    var resposta = h('p', { id: 'idade-resposta', class: 'resposta-idade', role: 'status', 'aria-live': 'polite', text: 'Escreva uma idade e destacamos logo a secção certa.' });
    var degraus = h('ol', { class: 'degraus' }, ORDEM.map(function (s) {
      return h('li', { class: 'degrau sec-' + s, id: 'degrau-' + s },
        h('div', { class: 'degrau-topo' },
          h('span', { class: 'degrau-idades', text: SECCOES[s].idades }),
          h('span', { class: 'degrau-lema', text: SECCOES[s].lema })),
        h('h3', { text: SECCOES[s].nome }),
        h('p', { text: SECCOES[s].frase }));
    }));
    function atualizarIdade() {
      var r = I.secaoPorIdade(inp.value);
      ORDEM.forEach(function (s) {
        var li = degraus.querySelector('#degrau-' + s);
        if (r.estado === 'seccao' && r.seccao === s) li.setAttribute('aria-current', 'true');
        else li.removeAttribute('aria-current');
      });
      var t;
      if (!inp.value.trim()) t = 'Escreva uma idade e destacamos logo a secção certa.';
      else if (r.estado === 'seccao') t = 'Com ' + inp.value.trim() + ' anos, o lugar é na ' + SECCOES[r.seccao].nome + ' (' + SECCOES[r.seccao].idades + ' anos).';
      else if (r.estado === 'cedo') t = 'Ainda é cedo: a Alcateia começa aos ' + r.entraAos + ' anos. Fale connosco para saber quando abrir a lista.';
      else if (r.estado === 'adulto') t = 'Já passou das secções, mas há espaço para si como conselheiro ou dirigente voluntário.';
      else t = 'Escreva apenas um número, por exemplo 11.';
      resposta.textContent = t;
    }
    inp.addEventListener('input', atualizarIdade);
    var ato1 = h('section', { class: 'ato ato-anim', 'aria-labelledby': 'h-ato1' },
      h('div', { class: 'centro' },
        h('p', { class: 'ato-num', text: 'Ato 01 · 4 secções onde começar e caminhar' }),
        h('h2', { id: 'h-ato1', text: 'Quantos anos tem?' }),
        h('div', { class: 'idade-painel' },
          h('div', { class: 'campo-idade' }, h('label', { for: 'idade', text: 'Idade em anos' }), inp),
          resposta),
        h('p', { id: 'idade-ajuda', class: 'pequeno', text: 'Não guardamos nem enviamos o que escreve.' }),
        degraus,
        nota('Texto de exemplo. A Direção confirma as faixas etárias e descrições finais.')));

    /* ATO 02 · Um sábado em 5 tempos */
    var tempos = [
      ['15h00', 'Roda de abertura', 'Chegada, saudação à secção e energia para a tarde.'],
      ['15h20', 'Jogo em equipa', 'Dinâmica ativa para quebrar o gelo e integrar quem chega.'],
      ['16h00', 'Atividade da secção', 'Aprender a fazer: pioneirismo, natureza, serviço ou projeto.'],
      ['17h15', 'Lanche e canção', 'Partilha ao ar livre e espírito de bando, patrulha ou equipa.'],
      ['17h45', 'Roda final', 'Avaliação breve, avisos para casa e despedida.']
    ];
    var ato2 = h('section', { class: 'ato ato-anim', 'aria-labelledby': 'h-ato2' },
      h('div', { class: 'centro' },
        h('p', { class: 'ato-num', text: 'Ato 02 · Ritmo semanal' }),
        h('h2', { id: 'h-ato2', text: 'Um sábado, em cinco tempos' }),
        h('ol', { class: 'tempos' }, tempos.map(function (x) {
          return h('li', {}, h('span', { class: 'tempo-hora', text: x[0] }), h('h3', { text: x[1] }), h('p', { text: x[2] }));
        })),
        nota('Horário ilustrativo de uma reunião habitual de secção.')));

    /* ATO 03 · Calendário em duas camadas + Escudo E:MS */
    var marcos = cal.length ? h('ol', { class: 'marcos' }, cal.map(function (a) {
      var d = a.data.split('-'), cls = a.seccao === 'agrupamento' ? 'sec-agrupamento' : 'sec-' + a.seccao;
      return h('li', { class: 'marco ' + cls },
        h('span', { class: 'marco-data', 'aria-hidden': 'true' }, h('strong', { text: String(parseInt(d[2], 10)) }), MESES[parseInt(d[1], 10) - 1]),
        h('div', {}, h('h3', { text: a.titulo }), h('p', { text: U.fmtDia(a.data) + ' · ' + (N.NOMES_SECCAO[a.seccao] || a.seccao) })));
    })) : h('p', { text: 'Ainda não há atividades públicas marcadas.' });
    var ato3 = h('section', { class: 'ato ato-anim', 'aria-labelledby': 'h-ato3' },
      h('div', { class: 'centro' },
        h('p', { class: 'ato-num', text: 'Ato 03 · Agenda protegida' }),
        h('div', { class: 'ato-cabeca' },
          h('h2', { id: 'h-ato3', text: 'Próximas datas, zero locais públicos' }),
          h('a', { class: 'btn btn-sec', href: '#/calendario', text: 'Ver calendário completo' })),
        h('div', { class: 'ato-grelha' },
          h('div', {}, marcos),
          h('aside', { class: 'escudo-ems', 'aria-labelledby': 'h-ems' },
            h('p', { class: 'ato-num', text: 'Escutismo Movimento Seguro' }),
            h('h3', { id: 'h-ems', text: 'Proteção de menores de raiz' }),
            h('ul', {}, [
              'Os locais nunca aparecem neste site público — chegam só às famílias e conselheiros.',
              'Zero fichas clínicas ou contactos de menores fora do SIIE (RGPD Art. 9.º).',
              'Notícias e jornais só saem após a atividade e com 4 verificações E:MS aprovadas.',
              'Fotografias publicadas apenas com consentimento verificado no SIIE.'
            ].map(function (t) { return h('li', { text: t }); })),
            h('p', { class: 'pequeno', text: 'Regras aplicadas automaticamente pelo motor da plataforma.' })))));

    /* ATO 04 · Jornais das secções */
    var jornais = tudo.publicacoes.filter(function (p) { return p.id !== 'noticias'; });
    var ato4 = h('section', { class: 'ato ato-anim', 'aria-labelledby': 'h-ato4' },
      h('div', { class: 'centro' },
        h('p', { class: 'ato-num', text: 'Ato 04 · Voz das secções' }),
        h('div', { class: 'ato-cabeca' },
          h('h2', { id: 'h-ato4', text: 'Jornais e notícias do Agrupamento' }),
          h('a', { class: 'btn btn-sec', href: '#/noticias', text: 'Ler últimas notícias' })),
        h('p', { class: 'lead', text: 'Cada secção pode ter o seu jornal — incluindo a redação dos Pioneiros — e há um jornal comum do Agrupamento. Tudo passa por revisão editorial E:MS antes de publicar.' }),
        h('ul', { class: 'jornais-lista' }, jornais.map(function (p) {
          var arts = tudo.artigos.filter(function (a) { return a.publicacaoId === p.id; });
          return h('li', { class: 'sec-' + p.seccao },
            h('a', { href: '#/jornais/' + p.id, text: p.nome }),
            h('span', { class: 'jornal-meta', text: (N.NOMES_SECCAO[p.seccao] || '') + ' · ' + plural(arts.length, 'artigo publicado', 'artigos publicados') }));
        }))));

    /* ATO 05 · Duas portas finais (Famílias e Conselheiros) */
    var ato5 = h('section', { class: 'palco-ato palco-fecho', 'aria-labelledby': 'h-ato5' },
      h('div', { class: 'centro' },
        h('p', { class: 'ato-num', text: 'Ato 05 · Próximo passo' }),
        h('h2', { id: 'h-ato5', class: 'sr-only', text: 'Como participar ou aceder à área reservada' }),
        h('div', { class: 'fecho-grelha' },
          h('div', { class: 'fecho-caixa destaque-fecho' },
            h('div', {},
              h('h3', { text: 'Quero conhecer o 1246' }),
              h('p', { text: 'Preparamos-lhe um email simples com a idade da criança para combinar uma visita a uma reunião — sem formulários nem recolha de dados neste site.' })),
            h('div', {}, h('a', { class: 'btn btn-pulso', href: '#/conhecer', text: 'Preparar contacto' }))),
          h('div', { class: 'fecho-caixa' },
            h('div', {},
              h('h3', { text: 'Estação 1246 · Conselheiros' }),
              h('p', { text: 'Ordens de serviço com «Tomei conhecimento», circulares, atas, calendário completo e revisão de jornais. Entrada por código enviado para o email do SIIE.' })),
            h('div', {}, h('a', { class: 'btn btn-creme', href: '#/entrar', text: 'Entrar com o meu email' }))))));

    if (M) M.iniciarPalavra(palavra);
    return { titulo: 'Início', nodo: h('div', { class: 'inicio' }, abertura, fita, ato1, ato2, ato3, ato4, ato5) };
  });

  /* ---------- Quero conhecer (zero armazenamento) ---------- */
  U.rota('/conhecer', 'publico', function () {
    var idade = h('input', { type: 'text', id: 'c-idade', inputmode: 'numeric', autocomplete: 'off', maxlength: '2', size: '3' });
    var texto = h('textarea', { id: 'c-texto', rows: '9', 'aria-describedby': 'c-ajuda' });
    var abrir = h('a', { class: 'btn btn-pulso', id: 'c-abrir', href: '#', text: 'Abrir no meu email' });
    var estado = h('p', { id: 'c-estado', role: 'status', 'aria-live': 'polite', class: 'pequeno' });
    function rascunho() {
      var r = I.secaoPorIdade(idade.value);
      var linha = r.estado === 'seccao' ? 'O meu filho/a minha filha tem ' + idade.value.trim() + ' anos (parece ser a ' + SECCOES[r.seccao].nome + ').' : 'O meu filho/a minha filha tem ___ anos.';
      return 'Olá,\n\nGostava de conhecer o Agrupamento 1246. ' + linha + '\n\nPodem indicar-me como podemos visitar uma reunião de secção e como funciona a inscrição?\n\nObrigado(a).\n';
    }
    var alterado = false;
    function sincronizar() {
      if (!alterado) texto.value = rascunho();
      abrir.setAttribute('href', 'mailto:' + CONTACTO_EXEMPLO + '?subject=' + encodeURIComponent('Quero conhecer o Agrupamento') + '&body=' + encodeURIComponent(texto.value));
    }
    idade.addEventListener('input', sincronizar);
    texto.addEventListener('input', function () { alterado = true; sincronizar(); });
    sincronizar();
    function copiar() {
      var ok = function () { estado.textContent = 'Texto copiado.'; };
      var falha = function () { texto.focus(); texto.select(); estado.textContent = 'Selecionámos o texto: copie com Ctrl+C.'; };
      if (root.navigator.clipboard && root.navigator.clipboard.writeText) root.navigator.clipboard.writeText(texto.value).then(ok, falha); else falha();
    }
    var nodo = h('div', { class: 'centro conhecer' },
      h('h1', { text: 'Quero conhecer o Agrupamento' }),
      h('p', { class: 'lead', text: 'Preparamos-lhe um email já escrito. Edite como quiser e envie para o Agrupamento.' }),
      h('div', { class: 'conhecer-grelha' },
        h('div', {},
          h('div', { class: 'campo' }, h('label', { for: 'c-idade', text: 'Idade da criança (opcional)' }), idade),
          h('div', { class: 'campo' }, h('label', { for: 'c-texto', text: 'O texto do email' }, h('span', { class: 'dica', id: 'c-ajuda', text: 'Não escreva o nome completo da criança; basta a idade.' })), texto),
          h('div', { class: 'acoes' }, abrir, h('button', { type: 'button', class: 'btn btn-sec', text: 'Copiar texto', onclick: copiar })), estado),
        h('aside', { class: 'depois', 'aria-labelledby': 'c-depois' }, h('h2', { id: 'c-depois', text: 'E depois?' }),
          h('ol', {}, ['Recebemos o seu email na caixa da Direção.', 'Respondemos e combinamos uma visita a uma reunião de secção.', 'Se gostarem, a inscrição trata-se diretamente connosco.'].map(function (t) { return h('li', { text: t }); })),
          h('p', { class: 'pequeno', text: 'Este site não guarda nem envia nada do que escrever aqui. O endereço «' + CONTACTO_EXEMPLO + '» é de exemplo.' }))),
      nota('Texto de exemplo: o processo real é o que a Direção definir.'));
    return { titulo: 'Quero conhecer', nodo: nodo };
  });

  /* ---------- Estação 1246 (Conselheiros) ---------- */
  U.rota('/area', 'conselheiro', function () {
    var eu = U.sessao(), docs = U.api('docs.listar').documentos;
    var porConfirmar = docs.filter(function (d) { return d.exige_leitura && d.estado === 'Publicado' && !d.confirmadoEm; });
    var hoje = N.hojeIso(Date.now() + (U.estado().offsetMs || 0));
    var prox = U.api('cal.interno').atividades.filter(function (a) { return a.data >= hoje; }).slice(0, 4);
    var pend = U.ehEditor() ? U.api('art.pendentes').artigos.length : 0;

    var porLer = h('section', { class: 'bloco-principal', 'aria-labelledby': 'h-ler' },
      h('h2', { id: 'h-ler', text: porConfirmar.length ? 'Precisa da sua confirmação' : 'Tudo confirmado' }),
      porConfirmar.length
        ? h('ul', { class: 'lista' }, porConfirmar.map(function (d) {
          return h('li', {}, h('h3', {}, d.numero + ' — ' + d.titulo),
            h('div', { class: 'meta' }, [h('span', { text: U.TIPO_NOME[d.tipo] }), h('span', { text: U.fmtData(d.data) })]),
            h('p', {}, h('a', { class: 'btn btn-pulso', href: '#/documentos/' + d.id, text: 'Ler e confirmar' })));
        }))
        : h('p', { class: 'lead', text: 'Não há ordens de serviço por confirmar.' }));

    var semana = h('section', { 'aria-labelledby': 'h-sem' }, h('h2', { id: 'h-sem', text: 'Próximas atividades (com local interno)' }),
      prox.length ? h('ol', { class: 'marcos' }, prox.map(function (a) {
        var d = a.data.split('-');
        return h('li', { class: 'marco sec-' + a.seccao },
          h('span', { class: 'marco-data', 'aria-hidden': 'true' }, h('strong', { text: String(parseInt(d[2], 10)) }), MESES[parseInt(d[1], 10) - 1]),
          h('div', {}, h('h3', { text: a.titulo }), h('p', { text: U.fmtDia(a.data) + ' · ' + (N.NOMES_SECCAO[a.seccao] || a.seccao) }),
            h('p', { class: 'pequeno', text: 'Local: ' + (a.local || '—') + ' · ' + (a.horario || '—') })));
      })) : h('p', { text: 'Não há atividades marcadas.' }),
      h('p', {}, h('a', { href: '#/calendario-interno', text: 'Calendário completo' })));

    var recentes = h('section', { 'aria-labelledby': 'h-rec' }, h('h2', { id: 'h-rec', text: 'Documentos recentes' }),
      h('ul', { class: 'lista' }, docs.slice(0, 4).map(function (d) { return U.itemDocumento(d, '#/documentos/'); })),
      h('p', {}, h('a', { href: '#/documentos', text: 'Todos os documentos' })));

    var lado = h('aside', { class: 'lado', 'aria-label': 'Atalhos' },
      pend ? h('div', { class: 'cartao destaque' }, h('h2', { text: 'Artigos para rever' }), h('p', { text: 'Tem ' + plural(pend, 'artigo', 'artigos') + ' à espera de revisão E:MS.' }), h('a', { class: 'btn btn-pulso', href: '#/revisao', text: 'Abrir revisão' })) : null,
      h('div', { class: 'cartao' }, h('h2', { text: 'Escrever para o jornal' }), h('p', { text: 'Submeta uma história depois da atividade, em nome da sua equipa.' }),
        h('a', { class: 'btn', href: '#/escrever', text: 'Escrever artigo' }),
        h('p', {}, h('a', { href: '#/meus-artigos', text: 'Os meus artigos' }))));

    return {
      titulo: 'Estação 1246',
      nodo: h('div', { class: 'centro area' },
        h('p', { class: 'selo-escuro', text: 'Estação 1246 · Conselheiros' }),
        h('h1', { text: 'Olá, ' + primeiroNome(eu.nome) }),
        h('p', { class: 'lead', text: eu.funcao ? 'Função: ' + eu.funcao + '.' : 'Bem-vindo(a).' }),
        h('div', { class: 'area-grelha' }, h('div', {}, porLer, semana, recentes), lado))
    };
  });

  /* ---------- Sala de comando (Direção) ---------- */
  U.rota('/direcao', 'direcao', function () {
    var docs = U.api('docs.listar').documentos;
    var rasc = docs.filter(function (d) { return d.estado === 'Rascunho'; }).length;
    var aprov = docs.filter(function (d) { return d.estado === 'Em aprovação'; }).length;
    var pend = U.api('art.pendentes').artigos.length;
    var os = docs.filter(function (d) { return d.exige_leitura && d.estado === 'Publicado' && !d.substituida; });
    var decidir = [];
    if (pend) decidir.push([plural(pend, 'artigo por rever', 'artigos por rever'), '#/revisao', 'Rever']);
    if (aprov) decidir.push([plural(aprov, 'ata em aprovação', 'atas em aprovação'), '#/direcao/documentos', 'Abrir']);
    if (rasc) decidir.push([plural(rasc, 'rascunho por emitir', 'rascunhos por emitir'), '#/direcao/documentos', 'Abrir']);

    var principal = h('section', { class: 'bloco-principal', 'aria-labelledby': 'h-decidir' },
      h('h2', { id: 'h-decidir', text: decidir.length ? 'O que falta decidir hoje' : 'Nada pendente' }),
      decidir.length
        ? h('ul', { class: 'lista' }, decidir.map(function (x) { return h('li', { class: 'tarefa' }, h('span', { text: x[0] }), h('a', { class: 'btn btn-pulso', href: x[1], text: x[2] })); }))
        : h('p', { class: 'lead', text: 'Não há artigos, atas nem rascunhos à espera.' }));

    var leituras = h('section', { 'aria-labelledby': 'h-lei' }, h('h2', { id: 'h-lei', text: '«Tomei conhecimento»' }),
      os.length ? h('ul', { class: 'lista' }, os.map(function (d) {
        var r = U.api('docs.leituras', { id: d.id }), pct = r.total ? Math.round(100 * r.lidas / r.total) : 0;
        return h('li', {}, h('a', { href: '#/direcao/documentos/' + d.id, text: d.numero + ' — ' + d.titulo }),
          h('p', { class: 'pequeno', text: 'Lida por ' + r.lidas + ' de ' + r.total + '.' }),
          h('div', { class: 'barra', role: 'img', 'aria-label': pct + ' por cento já leram' }, h('span', { class: U.larguraClasse(pct) })));
      })) : h('p', { text: 'Nenhuma ordem de serviço a aguardar confirmações.' }));

    var publico = U.api('publico.calendario').atividades.slice(0, 3);
    var vista = h('section', { class: 'cartao', 'aria-labelledby': 'h-pub' }, h('h2', { id: 'h-pub', text: 'O que o público vê' }),
      h('p', { class: 'pequeno', text: 'No site público aparece só a data, a secção e o título. Nunca o local.' }),
      h('ul', { class: 'lista curta' }, publico.map(function (a) { return h('li', {}, h('strong', { text: a.titulo }), h('br'), h('span', { class: 'pequeno', text: U.fmtDia(a.data) + ' · ' + (N.NOMES_SECCAO[a.seccao] || a.seccao) })); })),
      h('p', {}, h('a', { href: '#/calendario', text: 'Ver como o público vê' })));

    var mapa = [
      ['Documentos', plural(rasc, 'rascunho', 'rascunhos') + ' · ' + plural(aprov, 'ata em aprovação', 'atas em aprovação'), '#/direcao/documentos'],
      ['Atividades', 'Públicas e internas. Só a Direção cria e edita.', '#/direcao/atividades'],
      ['Notícias e jornais', 'Escolha os editores de cada publicação.', '#/direcao/publicacoes'],
      ['Conselheiros', 'Lista do SIIE, com pré-visualização antes de aplicar.', '#/direcao/conselheiros'],
      ['Auditoria', 'Quem fez o quê e quando. Só se acrescenta.', '#/direcao/auditoria']
    ];
    var atalhos = h('nav', { class: 'mapa', 'aria-label': 'Secções da sala de comando' }, h('h2', { text: 'Para onde ir' }),
      h('ul', {}, mapa.map(function (m) { return h('li', {}, h('a', { href: m[2], text: m[0] }), h('span', { class: 'pequeno', text: m[1] })); })));

    return {
      titulo: 'Sala de comando',
      nodo: h('div', { class: 'centro area' },
        h('p', { class: 'selo-escuro', text: 'Direção' }),
        h('h1', { text: 'Sala de comando' }),
        h('p', { class: 'lead', text: 'Decisões, documentos, calendário em duas camadas e revisão E:MS num só sítio.' }),
        h('div', { class: 'area-grelha' }, h('div', {}, principal, leituras, atalhos), h('aside', { class: 'lado' }, vista)))
    };
  });
})(window);
