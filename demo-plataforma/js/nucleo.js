/* Núcleo da demonstração — regras da plataforma, sem DOM.
 * Mesmo formato da API do plano: handle(ação, token, dados) -> {ok:true,…} | {ok:false, erro}.
 * Dados fictícios. Na plataforma real o estado vive numa folha Google e o código só se guarda em resumo (hash). */
(function (root) {
  'use strict';

  var ALFABETO = '23456789ABCDEFGHJKMNPQRSTUVWXYZ';
  var CFG = { codigoMs: 10 * 60000, maxTentativas: 5, maxPedidosEmail: 5, maxPedidosTotal: 40, sessaoMs: 4 * 3600000, hora: 3600000, limiarImportacao: 0.5 };
  var TIPOS = ['OS', 'CIR', 'ATA-CA', 'ATA-DIR'];
  var SECCOES = ['alcateia', 'expedicao', 'comunidade', 'cla'];
  var NOMES_SECCAO = { alcateia: 'Alcateia', expedicao: 'Expedição', comunidade: 'Comunidade', cla: 'Clã', agrupamento: 'Agrupamento' };
  var TITULO_GENERICO = { alcateia: 'Atividade da Alcateia', expedicao: 'Atividade da Expedição', comunidade: 'Atividade da Comunidade', cla: 'Atividade do Clã', agrupamento: 'Atividade do Agrupamento' };
  var PUBLICOS_ALVO = ['Todos', 'Conselheiros', 'Secção: Alcateia', 'Secção: Expedição', 'Secção: Comunidade', 'Secção: Clã',
    'Pais: Alcateia', 'Pais: Expedição', 'Pais: Comunidade', 'Pais: Clã'];
  var MESES = ['janeiro', 'fevereiro', 'março', 'abril', 'maio', 'junho', 'julho', 'agosto', 'setembro', 'outubro', 'novembro', 'dezembro'];
  var TRANSICOES = {
    'OS': { 'Rascunho': ['Publicado'] },
    'CIR': { 'Rascunho': ['Publicado'] },
    'ATA-CA': { 'Rascunho': ['Em aprovação'], 'Em aprovação': ['Aprovada', 'Rascunho'] },
    'ATA-DIR': { 'Rascunho': ['Em aprovação'], 'Em aprovação': ['Aprovada', 'Rascunho'] }
  };

  /* ---------- utilitários puros ---------- */
  function gerarSimbolos(n, randomBytes) {
    var out = '';
    while (out.length < n) {
      var bytes = randomBytes(n - out.length);
      for (var i = 0; i < bytes.length && out.length < n; i++) {
        if (bytes[i] < 248) out += ALFABETO[bytes[i] % 31];
      }
    }
    return out;
  }
  function gerarCodigo(randomBytes) {
    for (;;) {
      var c = gerarSimbolos(8, randomBytes);
      if (/[A-Z]/.test(c) && /[0-9]/.test(c)) return c;
    }
  }
  function formatarCodigo(c) { return c.slice(0, 4) + '-' + c.slice(4); }
  function normalizarCodigo(s) {
    var c = String(s == null ? '' : s).replace(/[\s-]/g, '').toUpperCase();
    if (c.length !== 8) return null;
    for (var i = 0; i < 8; i++) if (ALFABETO.indexOf(c[i]) < 0) return null;
    return c;
  }
  function normEmail(e) { return String(e == null ? '' : e).trim().toLowerCase(); }
  function validaData(s) {
    if (typeof s !== 'string' || !/^\d{4}-\d{2}-\d{2}$/.test(s)) return false;
    var d = new Date(s + 'T00:00:00Z');
    return !isNaN(d.getTime()) && d.toISOString().slice(0, 10) === s;
  }
  function hojeIso(ms) {
    try { return new Intl.DateTimeFormat('en-CA', { timeZone: 'Europe/Lisbon' }).format(new Date(ms)); }
    catch (e) { return new Date(ms).toISOString().slice(0, 10); }
  }
  function addDias(iso, n) { var d = new Date(iso + 'T00:00:00Z'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function dataLonga(iso) { var p = iso.split('-').map(Number); return p[2] + ' de ' + MESES[p[1] - 1] + ' de ' + p[0]; }
  function pad3(n) { return n < 10 ? '00' + n : n < 100 ? '0' + n : String(n); }
  function proximoNumero(tipo, ano, existentes) {
    if (TIPOS.indexOf(tipo) < 0) throw new Error('tipo_invalido');
    var max = 0;
    existentes.forEach(function (e) { if (e.tipo === tipo && e.ano === ano && e.seq > max) max = e.seq; });
    return { seq: max + 1, numero: tipo + ' ' + ano + '/' + pad3(max + 1) };
  }
  function textoCircular(doc) {
    return doc.numero + ' — ' + doc.titulo + '\nPara: ' + (doc.publico_alvo || 'Todos') + '\nData: ' + dataLonga(doc.data) +
      '\n\n' + doc.corpo + '\n\nDireção do Agrupamento 1246';
  }
  function parseCsv(texto) {
    var t = String(texto || '').replace(/^\uFEFF/, '');
    var primeira = t.split(/\r?\n/)[0] || '';
    var sep = (primeira.match(/;/g) || []).length > (primeira.match(/,/g) || []).length ? ';' : ',';
    var rows = [], row = [], cel = '', q = false;
    for (var i = 0; i < t.length; i++) {
      var ch = t[i];
      if (q) {
        if (ch === '"') { if (t[i + 1] === '"') { cel += '"'; i++; } else q = false; } else cel += ch;
      } else if (ch === '"') q = true;
      else if (ch === sep) { row.push(cel); cel = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && t[i + 1] === '\n') i++; row.push(cel); rows.push(row); row = []; cel = ''; }
      else cel += ch;
    }
    if (cel !== '' || row.length) { row.push(cel); rows.push(row); }
    return rows.filter(function (r) { return r.some(function (c) { return c.trim() !== ''; }); });
  }
  var ALIAS_EMAIL = ['email', 'e-mail', 'correio eletrónico', 'correio eletronico', 'mail'];
  var ALIAS_NOME = ['nome', 'name'];
  function parseConselheirosCsv(texto) {
    var rows = parseCsv(texto);
    if (!rows.length) return { rows: [], errors: [] };
    var cab = rows[0].map(function (c) { return c.trim().toLowerCase(); });
    var ie = -1, inome = -1;
    cab.forEach(function (c, i) { if (ALIAS_EMAIL.indexOf(c) >= 0) ie = i; if (ALIAS_NOME.indexOf(c) >= 0) inome = i; });
    if (ie < 0 || inome < 0) return { rows: [], errors: [{ linha: 1, motivo: 'Cabeçalho desconhecido: são precisas as colunas «email» e «nome».' }], cabecalho: true };
    var out = [], errors = [], vistos = {};
    rows.slice(1).forEach(function (r, i) {
      var email = normEmail(r[ie]), nome = String(r[inome] == null ? '' : r[inome]).trim();
      if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) { errors.push({ linha: i + 2, motivo: 'Email inválido.' }); return; }
      if (!nome) { errors.push({ linha: i + 2, motivo: 'Nome em falta.' }); return; }
      if (vistos[email]) { errors.push({ linha: i + 2, motivo: 'Email repetido (ignorado).' }); return; }
      vistos[email] = true; out.push({ email: email, nome: nome });
    });
    return { rows: out, errors: errors };
  }
  function diffConselheiros(atuais, novos, limiar) {
    if (!novos.length) return { erro: 'lista_vazia' };
    var set = {}; novos.forEach(function (n) { set[n.email] = n; });
    var porEmail = {}; atuais.forEach(function (c) { porEmail[c.email] = c; });
    var remover = atuais.filter(function (c) { return !set[c.email] && c.papel !== 'direcao'; });
    var direcaoFora = atuais.filter(function (c) { return !set[c.email] && c.papel === 'direcao'; });
    if (remover.length > atuais.length * (limiar == null ? CFG.limiarImportacao : limiar)) return { erro: 'perda_excessiva' };
    var avisos = direcaoFora.map(function (c) { return c.nome + ' (Direção) não consta do SIIE e foi mantido(a).'; });
    return {
      adicionar: novos.filter(function (n) { return !porEmail[n.email]; }),
      remover: remover,
      manter: atuais.filter(function (c) { return set[c.email] || c.papel === 'direcao'; }),
      avisos: avisos
    };
  }

  /* ---------- plataforma ---------- */
  function createPlataforma(state, deps) {
    deps = deps || {};
    var now = deps.now || function () { return Date.now(); };
    var rnd = deps.randomBytes;
    function agora() { return now() + (state.offsetMs || 0); }
    function hoje() { return hojeIso(agora()); }
    function mudou() { if (deps.onChange) deps.onChange(state); }
    function ok(o) { return Object.assign({ ok: true }, o || {}); }
    function err(e, det) { var r = { ok: false, erro: e }; if (det) r.detalhes = det; return r; }
    function clone(o) { return JSON.parse(JSON.stringify(o)); }
    function audit(email, acao, alvo) { state.auditoria.push({ quando: new Date(agora()).toISOString(), email: email || '', acao: acao, alvo: alvo || '' }); }
    function porEmail(e) { return state.conselheiros.find(function (c) { return c.email === e; }) || null; }
    function nid(prefixo) { state.seqId = (state.seqId || 100) + 1; return prefixo + state.seqId; }

    /* --- entrada --- */
    function pedirCodigo(d) {
      var e = normEmail(d.email), t = agora();
      state.pedidos = state.pedidos.filter(function (p) { return t - p.quando < CFG.hora; });
      var nEmail = state.pedidos.filter(function (p) { return p.email === e; }).length;
      var nTotal = state.pedidos.length;
      state.pedidos.push({ email: e, quando: t });
      var c = porEmail(e);
      if (c && c.ativo && nEmail < CFG.maxPedidosEmail && nTotal < CFG.maxPedidosTotal) {
        var codigo = gerarCodigo(rnd);
        state.codigos[e] = { codigo: codigo, expira: t + CFG.codigoMs, tentativas: 0 };
        state.caixa.push({ id: nid('m'), para: e, assunto: 'O seu código de entrada', quando: new Date(t).toISOString(),
          corpo: 'O seu código de entrada é ' + formatarCodigo(codigo) + '. Vale 10 minutos e só pode ser usado uma vez. Se não pediu este código, ignore esta mensagem.' });
        audit(e, 'codigo:pedido', '');
      } else {
        audit('', 'codigo:pedido:sem_envio', '');
      }
      return ok();
    }
    function entrar(d) {
      var e = normEmail(d.email), falha = err('codigo_invalido');
      var ent = state.codigos[e];
      if (!ent) return falha;
      if (agora() > ent.expira || ent.tentativas >= CFG.maxTentativas) { delete state.codigos[e]; return falha; }
      var c = normalizarCodigo(d.codigo);
      if (c === null || c !== ent.codigo) {
        ent.tentativas++;
        if (ent.tentativas >= CFG.maxTentativas) delete state.codigos[e];
        return falha;
      }
      delete state.codigos[e];
      var cons = porEmail(e);
      if (!cons || !cons.ativo) return falha;
      var token = gerarSimbolos(32, rnd);
      state.sessoes[token] = { email: e, expira: agora() + CFG.sessaoMs };
      audit(e, 'entrar', '');
      return ok({ token: token, nome: cons.nome, papel: cons.papel });
    }
    function sessao(token) {
      var s = token && state.sessoes[token];
      if (!s) return null;
      if (agora() > s.expira) { delete state.sessoes[token]; return null; }
      var c = porEmail(s.email);
      if (!c || !c.ativo) { delete state.sessoes[token]; return null; }
      return c;
    }
    function perfil(c) { return { email: c.email, nome: c.nome, papel: c.papel, funcao: c.funcao || '', seccao: c.seccao || '' }; }

    /* --- documentos --- */
    function podeLer(doc, papel) {
      if (papel === 'direcao') return true;
      if (doc.substituida) return false;
      if (doc.tipo === 'OS' || doc.tipo === 'CIR') return doc.estado === 'Publicado';
      if (doc.tipo === 'ATA-CA') return doc.estado === 'Aprovada';
      return false;
    }
    function resumoDoc(doc, email) {
      var l = state.leituras.find(function (x) { return x.docId === doc.id && x.email === email; });
      return { id: doc.id, tipo: doc.tipo, numero: doc.numero, versao: doc.versao, titulo: doc.titulo, data: doc.data, estado: doc.estado,
        exige_leitura: doc.exige_leitura, publico_alvo: doc.publico_alvo, aprovada_em: doc.aprovada_em, substituida: doc.substituida,
        confirmadoEm: l ? l.quando : null };
    }
    function validarRascunho(d) {
      var erros = [];
      if (TIPOS.indexOf(d.tipo) < 0) erros.push('Tipo de documento inválido.');
      if (typeof d.titulo !== 'string' || !d.titulo.trim() || d.titulo.length > 200) erros.push('O título é obrigatório (máximo 200 caracteres).');
      if (typeof d.corpo !== 'string' || !d.corpo.trim() || d.corpo.length > 20000) erros.push('O texto é obrigatório (máximo 20 000 caracteres).');
      if (!validaData(d.data)) erros.push('A data não é válida.');
      if (d.exige_leitura && d.tipo !== 'OS') erros.push('«Tomei conhecimento» só existe nas ordens de serviço.');
      if (d.publico_alvo && (d.tipo !== 'CIR' || PUBLICOS_ALVO.indexOf(d.publico_alvo) < 0)) erros.push('Público-alvo inválido.');
      return erros;
    }
    function docPorId(id) { return state.documentos.find(function (x) { return x.id === id; }) || null; }
    function criarDocumento(u, d) {
      var erros = validarRascunho(d);
      if (erros.length) return err('invalido', erros);
      var ano = Number(d.data.slice(0, 4));
      var n = proximoNumero(d.tipo, ano, state.documentos);
      var doc = { id: nid('d'), tipo: d.tipo, ano: ano, seq: n.seq, numero: n.numero, versao: 1, titulo: d.titulo.trim(), data: d.data,
        corpo: d.corpo, exige_leitura: !!d.exige_leitura, publico_alvo: d.tipo === 'CIR' ? (d.publico_alvo || 'Todos') : null,
        estado: 'Rascunho', aprovada_em: null, substituida: false, autor: u.email };
      state.documentos.push(doc);
      audit(u.email, 'documento:criado', doc.numero);
      return ok({ documento: clone(doc) });
    }

    /* --- artigos --- */
    function pubPorId(id) { return state.publicacoes.find(function (p) { return p.id === id; }) || null; }
    function ehEditor(u, art) {
      if (u.papel === 'direcao') return true;
      var p = pubPorId(art.publicacaoId); return !!(p && p.editor === u.email);
    }
    function resumoArtigo(a) {
      var p = pubPorId(a.publicacaoId), au = porEmail(a.autorEmail);
      return { id: a.id, publicacaoId: a.publicacaoId, publicacao: p ? p.nome : '', titulo: a.titulo, texto: a.texto, equipa: a.equipa,
        autor: au ? au.nome : a.autorEmail, autorEmail: a.autorEmail, dataAtividade: a.dataAtividade, estado: a.estado, comentario: a.comentario || '',
        submetidoEm: a.submetidoEm, aprovadoEm: a.aprovadoEm || null, aprovadoPor: a.aprovadoPor || null, fotografias: !!a.fotografias };
    }

    /* --- tabela de ações --- */
    var ACOES = {
      'pedirCodigo': ['publico', function (u, d) { return pedirCodigo(d); }],
      'entrar': ['publico', function (u, d) { return entrar(d); }],
      'sair': ['publico', function (u, d, token) { if (token && state.sessoes[token]) { audit(state.sessoes[token].email, 'sair', ''); delete state.sessoes[token]; } return ok(); }],
      'eu': ['conselheiro', function (u) { return ok({ utilizador: perfil(u) }); }],

      'publico.calendario': ['publico', function () {
        var h = hoje();
        var lista = state.atividades.filter(function (a) { return a.publica && a.data >= h; })
          .sort(function (a, b) { return a.data < b.data ? -1 : 1; })
          .map(function (a) { return { id: a.id, data: a.data, seccao: a.seccao, titulo: a.tituloPublico || TITULO_GENERICO[a.seccao] }; });
        return ok({ atividades: lista });
      }],
      'publico.tudo': ['publico', function () {
        var pubs = state.publicacoes.map(function (p) { return { id: p.id, nome: p.nome, seccao: p.seccao }; });
        var arts = state.artigos.filter(function (a) { return a.estado === 'Publicado'; })
          .sort(function (a, b) { return a.aprovadoEm < b.aprovadoEm ? 1 : -1; })
          .map(function (a) { return { id: a.id, publicacaoId: a.publicacaoId, titulo: a.titulo, texto: a.texto, equipa: a.equipa, dataAtividade: a.dataAtividade, aprovadoEm: a.aprovadoEm }; });
        return ok({ publicacoes: pubs, artigos: arts });
      }],

      'docs.listar': ['conselheiro', function (u) {
        var docs = state.documentos.filter(function (d) { return podeLer(d, u.papel); })
          .sort(function (a, b) { return a.data < b.data ? 1 : a.data > b.data ? -1 : (a.versao < b.versao ? 1 : -1); })
          .map(function (d) { return resumoDoc(d, u.email); });
        return ok({ documentos: docs });
      }],
      'docs.ler': ['conselheiro', function (u, d) {
        var doc = docPorId(d.id);
        if (!doc || !podeLer(doc, u.papel)) return err('nao_encontrado');
        audit(u.email, 'documento:lido', doc.numero);
        var r = resumoDoc(doc, u.email); r.corpo = doc.corpo;
        if (u.papel === 'direcao') r.versoes = state.documentos.filter(function (x) { return x.numero === doc.numero; }).map(function (x) { return { id: x.id, versao: x.versao, estado: x.estado }; });
        return ok({ documento: r });
      }],
      'docs.confirmar': ['conselheiro', function (u, d) {
        var doc = docPorId(d.id);
        if (!doc || !podeLer(doc, u.papel)) return err('nao_encontrado');
        if (!doc.exige_leitura || doc.estado !== 'Publicado') return err('invalido');
        var l = state.leituras.find(function (x) { return x.docId === doc.id && x.email === u.email; });
        if (!l) { l = { docId: doc.id, email: u.email, quando: new Date(agora()).toISOString() }; state.leituras.push(l); audit(u.email, 'documento:conhecimento', doc.numero); }
        return ok({ confirmadoEm: l.quando });
      }],
      'docs.criar': ['direcao', function (u, d) { return criarDocumento(u, d); }],
      'docs.guardar': ['direcao', function (u, d) {
        var doc = docPorId(d.id);
        if (!doc) return err('nao_encontrado');
        if (doc.estado !== 'Rascunho') return err('invalido', ['Só os rascunhos se podem editar. Crie uma nova versão.']);
        var novo = Object.assign({}, { tipo: doc.tipo, titulo: doc.titulo, data: doc.data, corpo: doc.corpo, exige_leitura: doc.exige_leitura, publico_alvo: doc.publico_alvo },
          { titulo: d.titulo, data: d.data, corpo: d.corpo, exige_leitura: d.exige_leitura, publico_alvo: d.publico_alvo == null ? doc.publico_alvo : d.publico_alvo });
        var erros = validarRascunho(novo);
        if (erros.length) return err('invalido', erros);
        doc.titulo = novo.titulo.trim(); doc.data = novo.data; doc.corpo = novo.corpo; doc.exige_leitura = !!novo.exige_leitura; doc.publico_alvo = doc.tipo === 'CIR' ? (novo.publico_alvo || 'Todos') : null;
        audit(u.email, 'documento:guardado', doc.numero);
        return ok({ documento: clone(doc) });
      }],
      'docs.estado': ['direcao', function (u, d) {
        var doc = docPorId(d.id);
        if (!doc) return err('nao_encontrado');
        var perm = (TRANSICOES[doc.tipo][doc.estado] || []);
        if (perm.indexOf(d.para) < 0) return err('invalido', ['Transição não permitida: ' + doc.estado + ' → ' + d.para + '.']);
        if (d.para === 'Aprovada') {
          if (!validaData(d.data)) return err('invalido', ['Indique a data da reunião em que foi aprovada.']);
          doc.aprovada_em = d.data;
        }
        doc.estado = d.para;
        if (d.para === 'Aprovada' || d.para === 'Publicado') {
          state.documentos.forEach(function (x) { if (x.numero === doc.numero && x.versao < doc.versao) x.substituida = true; });
        }
        audit(u.email, 'documento:' + d.para.toLowerCase().replace(/ /g, '_'), doc.numero);
        return ok({ documento: clone(doc) });
      }],
      'docs.novaVersao': ['direcao', function (u, d) {
        var doc = docPorId(d.id);
        if (!doc) return err('nao_encontrado');
        if (doc.estado !== 'Aprovada' && doc.estado !== 'Publicado') return err('invalido', ['Só se cria nova versão a partir de um documento aprovado ou publicado.']);
        if (state.documentos.some(function (x) { return x.numero === doc.numero && x.versao > doc.versao; })) return err('invalido', ['Já existe uma versão mais recente.']);
        var nv = Object.assign(clone(doc), { id: nid('d'), versao: doc.versao + 1, estado: 'Rascunho', aprovada_em: null, substituida: false, autor: u.email });
        state.documentos.push(nv);
        audit(u.email, 'documento:nova_versao', nv.numero + ' v' + nv.versao);
        return ok({ documento: clone(nv) });
      }],
      'docs.circular': ['direcao', function (u, d) {
        var doc = docPorId(d.id);
        if (!doc || doc.tipo !== 'CIR') return err('nao_encontrado');
        return ok({ texto: textoCircular(doc) });
      }],
      'docs.leituras': ['direcao', function (u, d) {
        var doc = docPorId(d.id);
        if (!doc) return err('nao_encontrado');
        if (!doc.exige_leitura) return err('invalido');
        var ativos = state.conselheiros.filter(function (c) { return c.ativo; });
        var porEm = {};
        state.leituras.filter(function (l) { return l.docId === doc.id; }).forEach(function (l) { if (!porEm[l.email] || l.quando < porEm[l.email].quando) porEm[l.email] = l; });
        var conf = [], falt = [];
        ativos.forEach(function (c) { if (porEm[c.email]) conf.push({ email: c.email, nome: c.nome, quando: porEm[c.email].quando }); else falt.push({ email: c.email, nome: c.nome }); });
        falt.sort(function (a, b) { return a.nome.localeCompare(b.nome, 'pt'); });
        return ok({ lidas: conf.length, total: ativos.length, faltam: falt, confirmadas: conf });
      }],

      'cal.interno': ['conselheiro', function () {
        return ok({ atividades: clone(state.atividades).sort(function (a, b) { return a.data < b.data ? -1 : 1; }) });
      }],
      'cal.criar': ['direcao', function (u, d) { return gravarAtividade(u, null, d); }],
      'cal.atualizar': ['direcao', function (u, d) { return gravarAtividade(u, d.id, d); }],
      'cal.apagar': ['direcao', function (u, d) {
        var i = state.atividades.findIndex(function (a) { return a.id === d.id; });
        if (i < 0) return err('nao_encontrado');
        var a = state.atividades.splice(i, 1)[0]; audit(u.email, 'atividade:apagada', a.titulo);
        return ok();
      }],

      'art.submeter': ['conselheiro', function (u, d) {
        var erros = [];
        if (!pubPorId(d.publicacaoId)) erros.push('Escolha uma publicação.');
        if (typeof d.titulo !== 'string' || !d.titulo.trim() || d.titulo.length > 120) erros.push('O título é obrigatório (máximo 120 caracteres).');
        if (typeof d.texto !== 'string' || !d.texto.trim() || d.texto.length > 5000) erros.push('O texto é obrigatório (máximo 5 000 caracteres).');
        if (typeof d.equipa !== 'string' || !d.equipa.trim() || d.equipa.length > 60) erros.push('Indique o nome da equipa em nome de quem submete (máximo 60 caracteres).');
        if (!validaData(d.dataAtividade)) erros.push('Indique a data em que a atividade aconteceu.');
        if (erros.length) return err('invalido', erros);
        var a;
        if (d.id) {
          a = state.artigos.find(function (x) { return x.id === d.id; });
          if (!a || a.autorEmail !== u.email || a.estado !== 'Devolvido') return err('sem_permissao');
        } else { a = { id: nid('a'), autorEmail: u.email }; state.artigos.push(a); }
        Object.assign(a, { publicacaoId: d.publicacaoId, titulo: d.titulo.trim(), texto: d.texto, equipa: d.equipa.trim(), dataAtividade: d.dataAtividade,
          fotografias: !!d.fotografias, estado: 'Submetido', comentario: '', submetidoEm: new Date(agora()).toISOString() });
        audit(u.email, 'artigo:submetido', a.titulo);
        return ok({ artigo: resumoArtigo(a) });
      }],
      'art.minhas': ['conselheiro', function (u) {
        return ok({ artigos: state.artigos.filter(function (a) { return a.autorEmail === u.email; }).map(resumoArtigo) });
      }],
      'art.pendentes': ['conselheiro', function (u) {
        return ok({ artigos: state.artigos.filter(function (a) { return a.estado === 'Submetido' && ehEditor(u, a); }).map(resumoArtigo) });
      }],
      'art.revisar': ['conselheiro', function (u, d) {
        var a = state.artigos.find(function (x) { return x.id === d.id; });
        if (!a) return err('nao_encontrado');
        if (!ehEditor(u, a) || a.autorEmail === u.email) { audit(u.email, 'art.revisar:negado', a.titulo); return err('sem_permissao'); }
        if (a.estado !== 'Submetido') return err('invalido', ['Este artigo já foi revisto.']);
        if (d.decisao === 'devolver') {
          if (typeof d.comentario !== 'string' || !d.comentario.trim()) return err('invalido', ['Explique o que falta, para quem escreveu poder corrigir.']);
          a.estado = 'Devolvido'; a.comentario = d.comentario.trim();
          audit(u.email, 'artigo:devolvido', a.titulo);
          return ok({ artigo: resumoArtigo(a) });
        }
        if (d.decisao !== 'publicar') return err('invalido');
        var v = d.verificacao;
        if (!Array.isArray(v) || v.length !== 4 || !v.every(function (x) { return x === true; })) return err('invalido', ['Assinale os 4 pontos da lista de verificação para poder publicar.']);
        if (a.dataAtividade > hoje()) return err('invalido', ['A atividade ainda não aconteceu: só se publica depois de acontecer.']);
        a.estado = 'Publicado'; a.aprovadoPor = u.email; a.aprovadoEm = new Date(agora()).toISOString();
        audit(u.email, 'artigo:publicado', a.titulo + ' (lista de verificação 4/4)');
        return ok({ artigo: resumoArtigo(a) });
      }],
      'pub.listar': ['conselheiro', function () {
        return ok({ publicacoes: state.publicacoes.map(function (p) { var e = p.editor && porEmail(p.editor); return { id: p.id, nome: p.nome, seccao: p.seccao, editor: p.editor, editorNome: e ? e.nome : 'Direção' }; }) });
      }],
      'pub.definirEditor': ['direcao', function (u, d) {
        var p = pubPorId(d.id);
        if (!p) return err('nao_encontrado');
        var e = d.editor ? normEmail(d.editor) : null;
        if (e && (!porEmail(e) || !porEmail(e).ativo)) return err('invalido', ['O editor tem de ser um conselheiro ativo.']);
        p.editor = e; audit(u.email, 'publicacao:editor', p.nome + ' → ' + (e || 'Direção'));
        return ok();
      }],
      'pub.criar': ['direcao', function (u, d) {
        var e = d.editor ? normEmail(d.editor) : null;
        if (typeof d.nome !== 'string' || !d.nome.trim() || d.nome.length > 80) return err('invalido', ['O nome é obrigatório (máximo 80 caracteres).']);
        if (['agrupamento'].concat(SECCOES).indexOf(d.seccao) < 0) return err('invalido', ['Secção inválida.']);
        if (e && (!porEmail(e) || !porEmail(e).ativo)) return err('invalido', ['O editor tem de ser um conselheiro ativo.']);
        var p = { id: nid('pub'), nome: d.nome.trim(), seccao: d.seccao, editor: e };
        state.publicacoes.push(p); audit(u.email, 'publicacao:criada', p.nome);
        return ok({ publicacao: clone(p) });
      }],

      'cons.listar': ['direcao', function () { return ok({ conselheiros: clone(state.conselheiros) }); }],
      'cons.previsualizar': ['direcao', function (u, d) { return previsualizar(d.csv); }],
      'cons.aplicar': ['direcao', function (u, d) {
        var pre = previsualizar(d.csv);
        if (!pre.ok) return pre;
        var removidos = {};
        pre.remover.forEach(function (c) { removidos[c.email] = true; audit(u.email, 'conselheiro:removido', c.email + ' (' + c.nome + ')'); });
        var nomes = {}; pre.novos.forEach(function (n) { nomes[n.email] = n.nome; });
        state.conselheiros = state.conselheiros.filter(function (c) { return !removidos[c.email]; });
        state.conselheiros.forEach(function (c) { if (nomes[c.email]) c.nome = nomes[c.email]; });
        pre.adicionar.forEach(function (n) { state.conselheiros.push({ email: n.email, nome: n.nome, papel: 'conselheiro', ativo: true, funcao: '', seccao: '' }); audit(u.email, 'conselheiro:adicionado', n.email); });
        Object.keys(state.sessoes).forEach(function (t) { if (removidos[state.sessoes[t].email]) delete state.sessoes[t]; });
        Object.keys(state.codigos).forEach(function (e) { if (removidos[e]) delete state.codigos[e]; });
        audit(u.email, 'importacao:aplicada', '+' + pre.adicionar.length + ' −' + pre.remover.length);
        return ok({ adicionados: pre.adicionar.length, removidos: pre.remover.length });
      }],
      'aud.listar': ['direcao', function () { return ok({ entradas: clone(state.auditoria).reverse().slice(0, 300) }); }]
    };

    function previsualizar(csv) {
      var p = parseConselheirosCsv(csv);
      if (p.cabecalho) return err('invalido', p.errors.map(function (e) { return e.motivo; }));
      var df = diffConselheiros(state.conselheiros, p.rows);
      if (df.erro) return err(df.erro);
      return ok({ adicionar: clone(df.adicionar), remover: clone(df.remover), manter: df.manter.length, avisos: df.avisos, erros: p.errors, novos: p.rows });
    }
    function gravarAtividade(u, id, d) {
      var erros = [];
      if (!validaData(d.data)) erros.push('A data não é válida.');
      if (typeof d.titulo !== 'string' || !d.titulo.trim() || d.titulo.length > 120) erros.push('O título é obrigatório (máximo 120 caracteres).');
      if (['agrupamento'].concat(SECCOES).indexOf(d.seccao) < 0) erros.push('Escolha a secção ou «Agrupamento».');
      var local = String(d.local || '').trim(), tp = String(d.tituloPublico || '').trim();
      if (tp && local.length >= 4 && tp.toLowerCase().indexOf(local.toLowerCase()) >= 0) erros.push('O título público não pode revelar o local.');
      if (tp.length > 120) erros.push('O título público é demasiado longo.');
      if (erros.length) return err('invalido', erros);
      var a;
      if (id) { a = state.atividades.find(function (x) { return x.id === id; }); if (!a) return err('nao_encontrado'); }
      else { a = { id: nid('at') }; state.atividades.push(a); }
      Object.assign(a, { data: d.data, titulo: d.titulo.trim(), tituloPublico: tp, seccao: d.seccao, publica: !!d.publica, local: local, horario: String(d.horario || '').trim(), notas: String(d.notas || '').trim() });
      audit(u.email, id ? 'atividade:atualizada' : 'atividade:criada', a.titulo);
      return ok({ atividade: clone(a) });
    }

    function handle(acao, token, d) {
      var def = ACOES[acao];
      if (!def) return err('acao_desconhecida');
      d = d || {};
      var u = null;
      if (def[0] !== 'publico') {
        u = sessao(token);
        if (!u) return err('sessao_expirada');
        if (def[0] === 'direcao' && u.papel !== 'direcao') { audit(u.email, acao + ':negado', ''); mudou(); return err('sem_permissao'); }
      }
      var r;
      try { r = def[1](u, d, token); } catch (e) { r = err('invalido'); }
      mudou();
      return r;
    }
    return { handle: handle, state: state };
  }

  var api = {
    ALFABETO: ALFABETO, CFG: CFG, TIPOS: TIPOS, SECCOES: SECCOES, NOMES_SECCAO: NOMES_SECCAO, PUBLICOS_ALVO: PUBLICOS_ALVO,
    gerarCodigo: gerarCodigo, formatarCodigo: formatarCodigo, normalizarCodigo: normalizarCodigo, normEmail: normEmail,
    proximoNumero: proximoNumero, textoCircular: textoCircular, dataLonga: dataLonga, addDias: addDias, hojeIso: hojeIso, validaData: validaData,
    parseConselheirosCsv: parseConselheirosCsv, diffConselheiros: diffConselheiros, createPlataforma: createPlataforma
  };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.DEMO = root.DEMO || {}; root.DEMO.nucleo = api; }
})(typeof self !== 'undefined' ? self : this);
