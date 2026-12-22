/* Vistas próprias do «Roteiro 1246»: início, «Quero conhecer», Acampamento base e Quadro de rota.
   As restantes páginas (calendário, jornais, documentos, painel…) são as da demonstração, com outro aspeto.
   Todo o conteúdo entra como TEXTO (nunca innerHTML). O site público só usa a lista branca da API pública: sem locais, sem autores. */
(function (root) {
  'use strict';
  var U = root.DEMO.ui, h = U.h, N = U.N, I = root.DEMO.idades;
  var CONTACTO_EXEMPLO = 'contacto@exemplo.invalid';

  var SECCOES = {
    alcateia: { nome: 'Alcateia', idades: '6 aos 10 anos', frase: 'Brincar a sério: jogos, histórias e a primeira vez que se faz algo sozinho, sempre em grupo.' },
    expedicao: { nome: 'Expedição', idades: '10 aos 14 anos', frase: 'Equipas, aventura e responsabilidades. Aprende-se a orientar, a acampar e a contar uns com os outros.' },
    comunidade: { nome: 'Comunidade', idades: '14 aos 18 anos', frase: 'Os projetos nascem de quem os faz. É a idade de escolher, decidir e servir.' },
    cla: { nome: 'Clã', idades: '18 aos 22 anos', frase: 'Caminho, serviço e escolhas de vida. Já se prepara para guiar os mais novos.' }
  };
  var ORDEM = ['alcateia', 'expedicao', 'comunidade', 'cla'];
  var MESES = ['jan', 'fev', 'mar', 'abr', 'mai', 'jun', 'jul', 'ago', 'set', 'out', 'nov', 'dez'];

  function plural(n, um, varios) { return n + ' ' + (n === 1 ? um : varios); }
  function primeiroNome(n) { return String(n).split(' ')[0]; }
  function nota(texto) { return h('p', { class: 'exemplo', text: texto }); }
  function passo(id, titulo, filhos, classe) {
    return h('section', { class: 'passo ' + (classe || ''), 'aria-labelledby': id }, h('h2', { id: id, text: titulo }), filhos);
  }

  /* ---------- Início ---------- */
  U.rota('/', 'publico', function () {
    var tudo = U.api('publico.tudo');
    var cal = U.api('publico.calendario').atividades.slice(0, 5);

    /* 1. Abertura */
    var abertura = h('section', { class: 'abertura', 'aria-labelledby': 'h-abertura' },
      h('img', {
        class: 'abertura-foto',
        src: '../img/banner-campo-960.webp',
        srcset: '../img/banner-campo-480.webp 480w, ../img/banner-campo-960.webp 960w, ../img/banner-campo.webp 1280w',
        sizes: '100vw',
        alt: '',
        width: '1280',
        height: '720',
        fetchpriority: 'high'
      }),
      h('div', { class: 'abertura-texto centro' },
        h('p', { class: 'selo', text: 'Agrupamento 1246 · Estoril' }),
        h('h1', { id: 'h-abertura', text: 'Aqui cresce-se ao ar livre.' }),
        h('p', { class: 'abertura-sub', text: 'Escutismo para quem tem de 6 a 22 anos, entre o pinhal e o mar.' }),
        h('div', { class: 'abertura-acoes' },
          h('a', { class: 'btn btn-lume', href: '#/conhecer', text: 'Quero conhecer' }),
          h('a', { class: 'ligacao-suave', href: '#/calendario', text: 'Ver o que vem aí' }),
          h('a', { class: 'ligacao-suave', href: '#/entrar', text: 'Sou conselheiro' })),
        h('p', { class: 'legenda-foto', text: 'Imagem ilustrativa' })));

    /* 2. Idade → secção (exemplo funcional logo à entrada) */
    var inp = h('input', { type: 'text', id: 'idade', inputmode: 'numeric', autocomplete: 'off', maxlength: '2', size: '3', 'aria-describedby': 'idade-ajuda idade-resposta' });
    var resposta = h('p', { id: 'idade-resposta', class: 'resposta-idade', role: 'status', 'aria-live': 'polite', text: 'Escreva uma idade e mostramos-lhe o caminho.' });
    var degraus = h('ol', { class: 'degraus' }, ORDEM.map(function (s) {
      return h('li', { class: 'degrau sec-' + s, id: 'degrau-' + s },
        h('span', { class: 'degrau-idades', text: SECCOES[s].idades.replace(' anos', '') }),
        h('h3', { text: SECCOES[s].nome }), h('p', { text: SECCOES[s].frase }));
    }));
    function atualizarIdade() {
      var r = I.secaoPorIdade(inp.value);
      ORDEM.forEach(function (s) { var li = degraus.querySelector('#degrau-' + s); if (r.estado === 'seccao' && r.seccao === s) li.setAttribute('aria-current', 'true'); else li.removeAttribute('aria-current'); });
      var t;
      if (!inp.value.trim()) t = 'Escreva uma idade e mostramos-lhe o caminho.';
      else if (r.estado === 'seccao') t = 'Com ' + inp.value.trim() + ' anos, o lugar é na ' + SECCOES[r.seccao].nome + '.';
      else if (r.estado === 'cedo') t = 'Ainda é cedo: a primeira secção começa aos ' + r.entraAos + ' anos. Fale connosco e dizemos-lhe como se preparar.';
      else if (r.estado === 'adulto') t = 'Já passou das secções, mas há lugar para si: os conselheiros são dirigentes, candidatos a dirigentes e caminheiros.';
      else t = 'Escreva só um número, por exemplo 9.';
      resposta.textContent = t;
    }
    inp.addEventListener('input', atualizarIdade);
    var secIdade = passo('h-idade', 'Quantos anos tem?', [
      h('div', { class: 'idade-linha' },
        h('div', { class: 'campo-idade' }, h('label', { for: 'idade', text: 'Idade em anos' }), inp),
        resposta),
      h('p', { id: 'idade-ajuda', class: 'pequeno', text: 'Não guardamos o que escreve.' }),
      degraus, nota('Texto de exemplo. A Direção confirma as faixas etárias e as descrições de cada secção.')], 'passo-idade');

    /* 3. Um sábado */
    var horas = [['15h00', 'Chegada e roda de abertura', 'Cada um chega, cumprimenta e a secção forma a roda.'], ['15h20', 'Jogo para aquecer', 'Para soltar o riso e conhecer quem é novo.'],
      ['16h00', 'A atividade da secção', 'O coração da tarde: construir, explorar, aprender a fazer.'], ['17h15', 'Lanche e canção', 'Partilha-se o lanche e canta-se.'], ['17h45', 'Roda final e despedida', 'O que correu bem, o que fica para a próxima.']];
    var sabado = passo('h-sabado', 'Um sábado, hora a hora', [
      h('ol', { class: 'horas' }, horas.map(function (x) { return h('li', {}, h('span', { class: 'hora', text: x[0] }), h('div', {}, h('h3', { text: x[1] }), h('p', { text: x[2] }))); })),
      nota('Exemplo de uma tarde de secção. A Direção ajusta ao horário real.')]);

    /* 4. O ano no trilho (calendário público: sem locais) */
    var marcos = cal.length ? h('ol', { class: 'marcos' }, cal.map(function (a) {
      var d = a.data.split('-'), cls = a.seccao === 'agrupamento' ? 'sec-agrupamento' : 'sec-' + a.seccao;
      return h('li', { class: 'marco ' + cls },
        h('span', { class: 'marco-data', 'aria-hidden': 'true' }, h('strong', { text: String(parseInt(d[2], 10)) }), MESES[parseInt(d[1], 10) - 1]),
        h('div', {}, h('h3', { text: a.titulo }), h('p', { text: U.fmtDia(a.data) + ' · ' + (N.NOMES_SECCAO[a.seccao] || a.seccao) })));
    })) : h('p', { text: 'Ainda não há atividades públicas marcadas.' });
    var ano = passo('h-ano', 'Este ano no trilho', [marcos,
      h('p', { class: 'aviso-local', text: 'Dizemos que a atividade vai acontecer, mas não onde: por segurança (Escutismo Movimento Seguro), o local só é comunicado às famílias e aos conselheiros.' }),
      h('p', {}, h('a', { class: 'btn btn-sec', href: '#/calendario', text: 'Ver todo o calendário' }))]);

    /* 5. Proteção (muda de escala) */
    var protecao = h('section', { class: 'passo faixa-escura', 'aria-labelledby': 'h-prot' }, h('div', { class: 'centro' },
      h('h2', { id: 'h-prot', text: 'Como protegemos as crianças' }),
      h('p', { class: 'afirmacao', text: 'O local de cada atividade só chega a quem precisa de o saber.' }),
      h('ul', { class: 'regras' }, [
        'Os locais são comunicados só às famílias e aos conselheiros, nunca neste site.',
        'Nas notícias, as crianças aparecem pelo primeiro nome ou pelo nome da equipa.',
        'Só publicamos fotografias com consentimento de imagem verificado.',
        'A Direção aprova tudo o que se publica, depois de a atividade acontecer.'].map(function (t) { return h('li', { text: t }); })),
      h('p', { class: 'pequeno', text: 'É o que pede o Escutismo Movimento Seguro (E:MS), e a plataforma obriga a cumpri-lo.' })));

    /* 6. Jornais */
    var jornais = passo('h-jornais', 'Quem escreve por aqui', [
      h('p', { class: 'lead', text: 'Cada secção pode ter o seu jornal, e há um jornal do Agrupamento onde todos contribuem.' }),
      h('ul', { class: 'jornais' }, tudo.publicacoes.filter(function (p) { return p.id !== 'noticias'; }).map(function (p) {
        var arts = tudo.artigos.filter(function (a) { return a.publicacaoId === p.id; });
        return h('li', { class: 'sec-' + p.seccao }, h('a', { href: '#/jornais/' + p.id, text: p.nome }),
          h('span', { class: 'jornal-meta', text: (N.NOMES_SECCAO[p.seccao] || '') + ' · ' + plural(arts.length, 'artigo', 'artigos') }));
      }))]);

    /* 7. Como entrar */
    var entrar = passo('h-entrar', 'Como se entra', [
      h('ol', { class: 'tres' }, [
        ['Fale connosco', 'Diga-nos a idade e uma ou duas linhas sobre a criança. Respondemos por email.'],
        ['Venha conhecer', 'Combinamos uma ida a uma reunião de secção para ver como é.'],
        ['Inscreva-se com a Direção', 'A inscrição faz-se diretamente connosco, com a Direção.']].map(function (x) { return h('li', {}, h('h3', { text: x[0] }), h('p', { text: x[1] })); })),
      h('p', {}, h('a', { class: 'btn btn-lume', href: '#/conhecer', text: 'Quero conhecer' })),
      nota('Texto de exemplo. O processo de inscrição é o que a Direção definir.')]);

    /* 8. Perguntas */
    var perguntas = [
      ['Onde são as atividades?', 'Os locais são comunicados às famílias, não são publicados neste site. É uma regra de segurança.'],
      ['Este site guarda os dados do meu filho?', 'Não. Este site não guarda contactos nem dados de crianças. Falamos por email e a inscrição trata-se diretamente com a Direção.'],
      ['Quem são os dirigentes?', 'Voluntários. Chamamos conselheiros a dirigentes, candidatos a dirigentes e caminheiros.'],
      ['Como falo convosco?', 'Na página «Quero conhecer» preparamos-lhe um email já escrito.']];
    var faq = passo('h-faq', 'Perguntas de quem chega', [
      h('div', { class: 'faq' }, perguntas.map(function (q) { return h('details', {}, h('summary', { text: q[0] }), h('p', { text: q[1] })); })),
      nota('Respostas de exemplo. A Direção valida cada uma.')]);

    /* 9. Porta dos conselheiros */
    var porta = h('section', { class: 'passo porta', 'aria-labelledby': 'h-porta' }, h('div', { class: 'centro' },
      h('h2', { id: 'h-porta', text: 'Acampamento base' }),
      h('p', { class: 'lead', text: 'Circulares, ordens de serviço e atas ficam numa área só para conselheiros. Sem palavra-passe: enviamos um código para o email que tem no SIIE.' }),
      h('a', { class: 'btn btn-lume', href: '#/entrar', text: 'Entrar com o meu email' })));

    return { titulo: 'Início', nodo: h('div', { class: 'inicio' }, abertura, h('div', { class: 'trilho' }, secIdade, sabado, ano), protecao, h('div', { class: 'trilho' }, jornais, entrar, faq), porta) };
  });

  /* ---------- Quero conhecer ---------- */
  U.rota('/conhecer', 'publico', function () {
    var idade = h('input', { type: 'text', id: 'c-idade', inputmode: 'numeric', autocomplete: 'off', maxlength: '2', size: '3' });
    var texto = h('textarea', { id: 'c-texto', rows: '9', 'aria-describedby': 'c-ajuda' });
    var abrir = h('a', { class: 'btn btn-lume', id: 'c-abrir', href: '#', text: 'Abrir no meu email' });
    var estado = h('p', { id: 'c-estado', role: 'status', 'aria-live': 'polite', class: 'pequeno' });
    function rascunho() {
      var r = I.secaoPorIdade(idade.value);
      var linha = r.estado === 'seccao' ? 'O meu filho/a minha filha tem ' + idade.value.trim() + ' anos (parece ser a ' + SECCOES[r.seccao].nome + ').' : 'O meu filho/a minha filha tem ___ anos.';
      return 'Olá,\n\nGostava de conhecer o Agrupamento 1246. ' + linha + '\n\nPodem dizer-me como podemos visitar uma reunião de secção e como se faz a inscrição?\n\nObrigado(a).\n';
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
          h('ol', {}, ['Recebemos o seu email na caixa da Direção.', 'Respondemos e combinamos uma visita a uma reunião de secção.', 'Se gostarem, a inscrição faz-se diretamente connosco.'].map(function (t) { return h('li', { text: t }); })),
          h('p', { class: 'pequeno', text: 'Este site não guarda nem envia nada do que escrever aqui. O endereço «' + CONTACTO_EXEMPLO + '» é de exemplo.' }))),
      nota('Texto de exemplo: o processo real é o que a Direção definir.'));
    return { titulo: 'Quero conhecer', nodo: nodo };
  });

  /* ---------- Acampamento base (conselheiros): começa pelo que há a fazer ---------- */
  U.rota('/area', 'conselheiro', function () {
    var eu = U.sessao(), docs = U.api('docs.listar').documentos;
    var porConfirmar = docs.filter(function (d) { return d.exige_leitura && d.estado === 'Publicado' && !d.confirmadoEm; });
    var hoje = N.hojeIso(Date.now() + (U.estado().offsetMs || 0));
    var prox = U.api('cal.interno').atividades.filter(function (a) { return a.data >= hoje; }).slice(0, 4);
    var pend = U.ehEditor() ? U.api('art.pendentes').artigos.length : 0;

    var porLer = h('section', { class: 'bloco-principal', 'aria-labelledby': 'h-ler' }, h('h2', { id: 'h-ler', text: porConfirmar.length ? 'Precisa da sua confirmação' : 'Está tudo em dia' }),
      porConfirmar.length
        ? h('ul', { class: 'lista' }, porConfirmar.map(function (d) {
          return h('li', {}, h('h3', {}, d.numero + ' — ' + d.titulo), h('div', { class: 'meta' }, [h('span', { text: U.TIPO_NOME[d.tipo] }), h('span', { text: U.fmtData(d.data) })]),
            h('p', {}, h('a', { class: 'btn btn-lume', href: '#/documentos/' + d.id, text: 'Ler e confirmar' })));
        }))
        : h('p', { class: 'lead', text: 'Não há ordens de serviço por confirmar. Bom trabalho!' }));
    var semana = h('section', { 'aria-labelledby': 'h-sem' }, h('h2', { id: 'h-sem', text: 'Nos próximos dias' }),
      prox.length ? h('ol', { class: 'marcos' }, prox.map(function (a) {
        var d = a.data.split('-');
        return h('li', { class: 'marco sec-' + a.seccao }, h('span', { class: 'marco-data', 'aria-hidden': 'true' }, h('strong', { text: String(parseInt(d[2], 10)) }), MESES[parseInt(d[1], 10) - 1]),
          h('div', {}, h('h3', { text: a.titulo }), h('p', { text: U.fmtDia(a.data) + ' · ' + (N.NOMES_SECCAO[a.seccao] || a.seccao) }), h('p', { class: 'pequeno', text: 'Local: ' + (a.local || '—') + ' · ' + (a.horario || '—') })));
      })) : h('p', { text: 'Não há atividades marcadas.' }),
      h('p', {}, h('a', { href: '#/calendario-interno', text: 'Calendário completo' })));
    var recentes = h('section', { 'aria-labelledby': 'h-rec' }, h('h2', { id: 'h-rec', text: 'Documentos mais recentes' }),
      h('ul', { class: 'lista' }, docs.slice(0, 4).map(function (d) { return U.itemDocumento(d, '#/documentos/'); })),
      h('p', {}, h('a', { href: '#/documentos', text: 'Todos os documentos' })));
    var lado = h('aside', { class: 'lado', 'aria-label': 'Atalhos' },
      pend ? h('div', { class: 'cartao destaque' }, h('h2', { text: 'Artigos para rever' }), h('p', { text: 'Tem ' + plural(pend, 'artigo', 'artigos') + ' à espera de revisão.' }), h('a', { class: 'btn btn-lume', href: '#/revisao', text: 'Ir para a revisão' })) : null,
      h('div', { class: 'cartao' }, h('h2', { text: 'Escrever para o jornal' }), h('p', { text: 'Conte uma atividade que já aconteceu, em nome da sua equipa.' }), h('a', { class: 'btn', href: '#/escrever', text: 'Escrever artigo' }),
        h('p', {}, h('a', { href: '#/meus-artigos', text: 'Os meus artigos' }))));
    return { titulo: 'Acampamento base', nodo: h('div', { class: 'centro area' },
      h('p', { class: 'selo-escuro', text: 'Acampamento base' }),
      h('h1', { text: 'Olá, ' + primeiroNome(eu.nome) }),
      h('p', { class: 'lead', text: eu.funcao ? 'Função: ' + eu.funcao + '.' : 'Bem-vindo(a).' }),
      h('div', { class: 'area-grelha' }, h('div', {}, porLer, semana, recentes), lado)) };
  });

  /* ---------- Quadro de rota (Direção): começa pelo que falta decidir ---------- */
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
    var principal = h('section', { class: 'bloco-principal', 'aria-labelledby': 'h-decidir' }, h('h2', { id: 'h-decidir', text: decidir.length ? 'O que falta decidir hoje' : 'Nada pendente' }),
      decidir.length ? h('ul', { class: 'lista' }, decidir.map(function (x) { return h('li', { class: 'tarefa' }, h('span', { text: x[0] }), h('a', { class: 'btn btn-lume', href: x[1], text: x[2] })); }))
        : h('p', { class: 'lead', text: 'Não há artigos, atas nem rascunhos à espera. Bom trabalho!' }));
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
      ['Auditoria', 'Quem fez o quê e quando. Só se acrescenta.', '#/direcao/auditoria']];
    var atalhos = h('nav', { class: 'mapa', 'aria-label': 'Secções do quadro de rota' }, h('h2', { text: 'Para onde ir' }),
      h('ul', {}, mapa.map(function (m) { return h('li', {}, h('a', { href: m[2], text: m[0] }), h('span', { class: 'pequeno', text: m[1] })); })));
    return { titulo: 'Quadro de rota', nodo: h('div', { class: 'centro area' },
      h('p', { class: 'selo-escuro', text: 'Direção' }), h('h1', { text: 'Quadro de rota' }),
      h('p', { class: 'lead', text: 'Tudo o que a Direção decide, emite e publica, num só sítio.' }),
      h('div', { class: 'area-grelha' }, h('div', {}, principal, leituras, atalhos), h('aside', { class: 'lado' }, vista))) };
  });
})(window);
