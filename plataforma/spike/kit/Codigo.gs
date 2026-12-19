/**
 * KIT ÚNICO DO SPIKE (Fase 0) — Agrupamento 1246
 *
 * Um só projeto, uma só publicação, uma só página com todos os testes.
 * Ficheiros do projeto: este (Codigo.gs) e Kit.html. Mais nada.
 *
 * Segurança durante o teste (a aplicação fica aberta a «Qualquer pessoa»):
 *  - as ações que escrevem na Drive só funcionam para o dono (exigirDono_);
 *  - o envio de códigos tem limites por email e por hora;
 *  - no fim, ARQUIVA a implementação (Implementar → Gerir implementações → Arquivar).
 * Dados: nenhum real. Não metas emails de crianças.
 */
var VERSAO_KIT = '2026-12-19';
var ALFABETO = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // 31 símbolos, sem 0 O 1 I L
var TTL_CODIGO_SEG = 600;                         // 10 minutos
var MAX_TENTATIVAS = 5;
var MAX_PEDIDOS_EMAIL_HORA = 5;
var MAX_PEDIDOS_TOTAL_HORA = 20;

// --- S6a: padrão UMD (o mesmo que os módulos da Fase 1 vão usar) -------------
(function (root) {
  var m = { ola: function () { return 'ola'; } };
  if (typeof module !== 'undefined' && module.exports) module.exports = m;
  else { root.PLAT = root.PLAT || {}; root.PLAT.exemplo = m; }
})(this);

// --- Página -------------------------------------------------------------------
function doGet() {
  return HtmlService.createHtmlOutputFromFile('Kit')
    .setTitle('Spike · Plataforma do Agrupamento')
    .addMetaTag('viewport', 'width=device-width, initial-scale=1');
}

// --- Utilitários privados (o fim «_» impede a chamada a partir da página) -----
function exigirDono_() {
  var ativo = Session.getActiveUser().getEmail();
  var dono = Session.getEffectiveUser().getEmail();
  if (!ativo || ativo !== dono) {
    throw new Error('Esta ação é só para o dono do script. Abre a página com a conta da Direção ou corre «correrNoEditor» no editor.');
  }
}

function limite_(chave, maximo) {
  var cache = CacheService.getScriptCache();
  var n = Number(cache.get(chave) || 0);
  if (n >= maximo) return false;
  cache.put(chave, String(n + 1), 3600);
  return true;
}

function bytesAleatorios_(n) {
  var out = [];
  while (out.length < n) {
    var hex = Utilities.getUuid().replace(/-/g, ''); // UUID v4: 32 dígitos hex
    // saltar os dígitos com bits fixos (versão e variante)
    hex = hex.slice(0, 12) + hex.slice(13, 16) + hex.slice(17);
    for (var i = 0; i + 1 < hex.length && out.length < n; i += 2) out.push(parseInt(hex.substr(i, 2), 16));
  }
  return out;
}

/** 8 símbolos do alfabeto, por amostragem com rejeição de bytes (sem enviesamento). */
function gerarCodigoBruto_() {
  var chars = [];
  while (chars.length < 8) {
    var bs = bytesAleatorios_(16);
    for (var i = 0; i < bs.length && chars.length < 8; i++) {
      if (bs[i] < 248) chars.push(ALFABETO.charAt(bs[i] % 31)); // 248 = 31 × 8
    }
  }
  return chars.join('');
}

function temLetraEAlgarismo_(c) { return /[A-Z]/.test(c) && /[2-9]/.test(c); }

/** Código final: nunca só números nem só letras (rejeita ~10 % dos códigos brutos). */
function gerarCodigo_() {
  for (;;) {
    var c = gerarCodigoBruto_();
    if (temLetraEAlgarismo_(c)) return c;
  }
}

function hash_(sal, codigo) {
  var dig = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, sal + codigo, Utilities.Charset.UTF_8);
  return dig.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}

function chaveCodigo_(email) { return 'cod:' + String(email).trim().toLowerCase(); }

// --- S1: entrada por código (aberto a qualquer pessoa, com limites) -----------
function pedirCodigoTeste(email) {
  email = String(email || '').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email) || email.length > 120) return 'Email inválido.';
  var mensagemIgual = 'Se o email puder receber o teste, o código foi enviado. Verifica a caixa de entrada e o spam.';
  if (!limite_('lim:e:' + email.toLowerCase(), MAX_PEDIDOS_EMAIL_HORA) || !limite_('lim:g', MAX_PEDIDOS_TOTAL_HORA)) {
    return 'Demasiados pedidos. Tenta mais tarde.';
  }
  var codigo = gerarCodigo_();
  var sal = Utilities.getUuid();
  CacheService.getScriptCache().put(chaveCodigo_(email), JSON.stringify({ sal: sal, h: hash_(sal, codigo), t: 0 }), TTL_CODIGO_SEG);
  var mostrado = codigo.slice(0, 4) + '-' + codigo.slice(4);
  MailApp.sendEmail(email, 'Código de teste (spike da plataforma)', 'O teu código é ' + mostrado + '. Vale 10 minutos. Se não pediste, ignora esta mensagem.');
  return mensagemIgual;
}

function verificarTeste(email, codigo) {
  var cache = CacheService.getScriptCache();
  var chave = chaveCodigo_(email);
  var bruto = cache.get(chave);
  if (!bruto) return 'Sem código válido (expirou ou nunca foi pedido).';
  var reg = JSON.parse(bruto);
  reg.t += 1;
  if (reg.t > MAX_TENTATIVAS) { cache.remove(chave); return 'Demasiadas tentativas: código anulado.'; }
  var limpo = String(codigo || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (hash_(reg.sal, limpo) === reg.h) { cache.remove(chave); return 'ENTROU (uso único: o código já não serve).'; }
  cache.put(chave, JSON.stringify(reg), TTL_CODIGO_SEG);
  return 'Código errado (tentativa ' + reg.t + ' de ' + MAX_TENTATIVAS + ').';
}

// --- S2/S3: servidor, cache e cadeado (seguros para qualquer pessoa) ----------
function ping() { return 'ok'; }

function infoServidor() {
  var ativo = Session.getActiveUser().getEmail();
  return {
    versao: VERSAO_KIT,
    agora: new Date().toISOString(),
    utilizadorVisivel: ativo ? 'identificado' : 'anónimo',
    quotaEmail: MailApp.getRemainingDailyQuota()
  };
}

function cacheGravar() {
  var t = Date.now();
  CacheService.getScriptCache().put('s3', JSON.stringify({ t: t }), 21600);
  return { t: t, iso: new Date(t).toISOString() };
}

function cacheLer() {
  var bruto = CacheService.getScriptCache().get('s3');
  if (!bruto) return { existe: false };
  return { existe: true, idadeSeg: Math.round((Date.now() - JSON.parse(bruto).t) / 1000) };
}

/** Tenta o cadeado e segura-o 8 s. Dois pedidos em simultâneo: o segundo tem de esperar ou recusar. */
function cadeado() {
  var inicio = Date.now();
  var lock = LockService.getScriptLock();
  var obteve = lock.tryLock(5000);
  var esperaMs = Date.now() - inicio;
  if (!obteve) return { obteve: false, esperaMs: esperaMs };
  try { Utilities.sleep(8000); } finally { lock.releaseLock(); }
  return { obteve: true, esperaMs: esperaMs };
}

// --- Testes automáticos (só o dono: usam a Drive) -----------------------------
function testesAutomaticos_() {
  var itens = [];
  function item(id, nome, estado, detalhe) { itens.push({ id: id, nome: nome, estado: estado, detalhe: detalhe }); }

  // S6a — UMD
  var tipo = typeof PLAT;
  var ola = (tipo === 'object' && PLAT.exemplo) ? PLAT.exemplo.ola() : '(sem PLAT.exemplo)';
  item('S6a', 'Módulos UMD no Apps Script', (tipo === 'object' && ola === 'ola') ? 'Passou' : 'Falhou', 'typeof PLAT = ' + tipo + '; ola() = ' + ola);

  // S6b — fórmulas ficam como texto
  var ss = null;
  try {
    ss = SpreadsheetApp.create('spike-kit-apagar');
    var folha = ss.getSheets()[0];
    var entradas = [['=1+1'], ["'=1+1"], ['=HYPERLINK("http://exemplo.invalid","x")'], ['+SUM(1,2)'], ['@cmd'], ['texto normal']];
    var rg = folha.getRange(1, 1, entradas.length, 1);
    rg.setNumberFormat('@');
    rg.setValues(entradas);
    SpreadsheetApp.flush();
    var lidos = folha.getRange(1, 1, entradas.length, 1).getValues();
    var formulas = folha.getRange(1, 1, entradas.length, 1).getFormulas();
    var maus = [];
    for (var i = 0; i < entradas.length; i++) {
      if (String(lidos[i][0]) !== entradas[i][0]) maus.push('«' + entradas[i][0] + '» mudou para «' + lidos[i][0] + '»');
      if (formulas[i][0] !== '') maus.push('«' + entradas[i][0] + '» virou fórmula');
    }
    item('S6b', 'Fórmulas ficam como texto', maus.length ? 'Falhou' : 'Passou', maus.length ? maus.join('; ') : '6 entradas guardadas e lidas sem alteração nem cálculo');
  } catch (e) {
    item('S6b', 'Fórmulas ficam como texto', 'Falhou', 'Erro: ' + e.message);
  } finally {
    if (ss) { try { DriveApp.getFileById(ss.getId()).setTrashed(true); } catch (e2) { /* ignorar */ } }
  }

  // S1 (gerador) — uniformidade dos símbolos do gerador bruto (antes do filtro letra+algarismo)
  var cont = {}, k, total = 0, rejeitados = 0;
  for (k = 0; k < ALFABETO.length; k++) cont[ALFABETO.charAt(k)] = 0;
  for (k = 0; k < 5000; k++) {
    var cod = gerarCodigoBruto_();
    for (var c = 0; c < cod.length; c++) { cont[cod.charAt(c)]++; total++; }
    if (!temLetraEAlgarismo_(cod)) rejeitados++;
  }
  var esperado = total / 31, qui2 = 0, maxDesvio = 0;
  Object.keys(cont).forEach(function (s) {
    qui2 += Math.pow(cont[s] - esperado, 2) / esperado;
    maxDesvio = Math.max(maxDesvio, Math.abs(cont[s] / esperado - 1) * 100);
  });
  var finaisOk = true;
  for (k = 0; k < 200; k++) if (!temLetraEAlgarismo_(gerarCodigo_())) finaisOk = false;
  var okGerador = qui2 < 50.9 && finaisOk; // 50,9 = limite a 99 % com 30 graus de liberdade
  item('S1g', 'Gerador de códigos uniforme', okGerador ? 'Passou' : 'Falhou',
    'qui-quadrado = ' + qui2.toFixed(1) + ' (limite 50,9); maior desvio = ' + maxDesvio.toFixed(1) + ' %; códigos brutos rejeitados por serem só números ou só letras = ' + rejeitados + ' de 5000 (esperado ≈ 10 %); códigos finais todos com letra e algarismo: ' + (finaisOk ? 'sim' : 'NÃO'));

  // SHA-256 — vetor conhecido
  var h = hash_('', 'abc');
  item('SHA', 'SHA-256 correto', h === 'ba7816bf8f01cfea414140de5dae2223b00361a396177a9cb410ff61f20015ad' ? 'Passou' : 'Falhou', h.slice(0, 16) + '…');

  // S3 — quota, cache imediata e cadeado livre
  var quota = MailApp.getRemainingDailyQuota();
  item('S3q', 'Quota diária de emails ≥ 100', quota >= 100 ? 'Passou' : 'Falhou', 'emails restantes hoje: ' + quota);
  var cache = CacheService.getScriptCache();
  cache.put('auto', 'x', 21600);
  item('S3c', 'Cache grava e lê (TTL 6 h)', cache.get('auto') === 'x' ? 'Passou' : 'Falhou', 'leitura imediata');
  var t0 = Date.now(), lock = LockService.getScriptLock(), got = lock.tryLock(5000);
  if (got) lock.releaseLock();
  item('S3l', 'Cadeado obtém-se e liberta-se', got ? 'Passou' : 'Falhou', 'obtido em ' + (Date.now() - t0) + ' ms');

  // Contexto (sem dados pessoais)
  var efetivo = Session.getEffectiveUser().getEmail();
  item('CTX', 'Contexto', 'Info', 'domínio do dono: ' + (efetivo.indexOf('@') > 0 ? efetivo.split('@')[1] : '(vazio)') + '; fuso do script: ' + Session.getScriptTimeZone() + '; kit ' + VERSAO_KIT);
  return itens;
}

/** Chamada pela página (só o dono). */
function testesAutomaticosPagina() {
  exigirDono_();
  return testesAutomaticos_();
}

/** Corre no editor: escreve o relatório dos testes automáticos no Registo de execução. */
function correrNoEditor() {
  var itens = testesAutomaticos_();
  itens.forEach(function (it) { Logger.log('[' + it.estado + '] ' + it.id + ' ' + it.nome + ' — ' + it.detalhe); });
  var falhas = itens.filter(function (it) { return it.estado === 'Falhou'; }).length;
  Logger.log(falhas ? ('FALHARAM ' + falhas + ' teste(s).') : 'TODOS OS TESTES AUTOMÁTICOS PASSARAM.');
}
