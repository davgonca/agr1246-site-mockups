/**
 * S1 — Entrada anónima por código (o teste mais importante da Fase 0).
 *
 * O que valida: (a) a aplicação web abre para quem NÃO tem sessão Google;
 * (b) o código chega por email; (c) a geração é uniforme (sem enviesamento).
 * Dados: nenhum real. Usa só o email que escreveres no formulário.
 */
var ALFABETO = '23456789ABCDEFGHJKMNPQRSTUVWXYZ'; // 31 símbolos, sem 0 O 1 I L
var TTL_SEG = 600; // 10 minutos

function doGet() {
  var html =
    '<!doctype html><html lang="pt-PT"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<title>S1 · Entrada por código</title>' +
    '<body style="font:16px system-ui;max-width:32rem;margin:2rem auto;padding:0 1rem">' +
    '<h1>S1 · Entrada por código</h1>' +
    '<p>Teste técnico. Não uses emails reais de crianças.</p>' +
    '<label for="e">Email</label><br><input id="e" type="email" autocomplete="email" style="font:inherit;width:100%">' +
    '<p><button id="p" style="font:inherit">Pedir código</button></p>' +
    '<label for="c">Código</label><br><input id="c" autocomplete="one-time-code" autocapitalize="characters" maxlength="12" style="font:inherit;width:100%">' +
    '<p><button id="v" style="font:inherit">Entrar</button></p>' +
    '<p id="m" role="status"></p>' +
    '<script>' +
    'var t0;function m(x){document.getElementById("m").textContent=x}' +
    'document.getElementById("p").onclick=function(){t0=Date.now();m("A pedir…");' +
    'google.script.run.withSuccessHandler(function(r){m(r+" (servidor: "+(Date.now()-t0)+" ms). Hora do pedido: "+new Date(t0).toLocaleTimeString("pt-PT"))})' +
    '.withFailureHandler(function(e){m("ERRO: "+e.message)}).pedirCodigoTeste(document.getElementById("e").value)};' +
    'document.getElementById("v").onclick=function(){' +
    'google.script.run.withSuccessHandler(function(r){m(r)})' +
    '.withFailureHandler(function(e){m("ERRO: "+e.message)}).verificarTeste(document.getElementById("e").value,document.getElementById("c").value)};' +
    '</script></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle('S1 · Entrada por código');
}

/** Um byte aleatório (0–255) a partir de dois dígitos hexadecimais de um UUID v4. */
function bytesAleatorios_(n) {
  var out = [];
  while (out.length < n) {
    var hex = Utilities.getUuid().replace(/-/g, ''); // 32 dígitos hex
    // O UUID v4 tem 4 bits fixos (versão) e 2 bits fixos (variante): saltar esses dígitos.
    hex = hex.slice(0, 12) + hex.slice(13, 16) + hex.slice(17); // remove versão (pos. 12) e variante (pos. 16)
    for (var i = 0; i + 1 < hex.length && out.length < n; i += 2) {
      out.push(parseInt(hex.substr(i, 2), 16));
    }
  }
  return out;
}

/** 8 símbolos do alfabeto, por amostragem com rejeição (sem enviesamento). */
function gerarCodigo_() {
  var limite = 248; // 31 * 8: bytes >= 248 são rejeitados
  var chars = [];
  while (chars.length < 8) {
    var bs = bytesAleatorios_(16);
    for (var i = 0; i < bs.length && chars.length < 8; i++) {
      if (bs[i] < limite) chars.push(ALFABETO.charAt(bs[i] % 31));
    }
  }
  return chars.join('');
}

function hash_(sal, codigo) {
  var dig = Utilities.computeDigest(Utilities.DigestAlgorithm.SHA_256, sal + codigo, Utilities.Charset.UTF_8);
  return dig.map(function (b) { return ('0' + (b & 0xff).toString(16)).slice(-2); }).join('');
}

function chave_(email) { return 'cod:' + String(email).trim().toLowerCase(); }

function pedirCodigoTeste(email) {
  email = String(email || '').trim();
  if (!/^[^@\s]+@[^@\s]+\.[^@\s]+$/.test(email)) return 'Email inválido.';
  var codigo = gerarCodigo_();
  var sal = Utilities.getUuid();
  CacheService.getScriptCache().put(chave_(email), JSON.stringify({ sal: sal, h: hash_(sal, codigo), t: 0 }), TTL_SEG);
  var mostrado = codigo.slice(0, 4) + '-' + codigo.slice(4);
  MailApp.sendEmail(email, 'Código de teste (spike da plataforma)', 'O teu código é ' + mostrado + '. Vale 10 minutos.');
  return 'Enviado. Verifica a caixa de entrada e o spam.';
}

function verificarTeste(email, codigo) {
  var cache = CacheService.getScriptCache();
  var bruto = cache.get(chave_(email));
  if (!bruto) return 'Sem código válido (expirou ou nunca foi pedido).';
  var reg = JSON.parse(bruto);
  reg.t += 1;
  if (reg.t > 5) { cache.remove(chave_(email)); return 'Demasiadas tentativas: código anulado.'; }
  var limpo = String(codigo || '').toUpperCase().replace(/[^A-Z0-9]/g, '');
  if (hash_(reg.sal, limpo) === reg.h) { cache.remove(chave_(email)); return 'ENTROU (uso único: o código já não serve).'; }
  cache.put(chave_(email), JSON.stringify(reg), TTL_SEG);
  return 'Código errado (tentativa ' + reg.t + ' de 5).';
}

/** Corre no editor: gera 5 000 códigos e regista a frequência de cada símbolo. */
function estatisticaSimbolos() {
  var cont = {}, total = 0, i, c;
  for (i = 0; i < ALFABETO.length; i++) cont[ALFABETO.charAt(i)] = 0;
  var comLetraEDigito = 0;
  for (i = 0; i < 5000; i++) {
    var cod = gerarCodigo_();
    for (c = 0; c < cod.length; c++) { cont[cod.charAt(c)]++; total++; }
    if (/[A-Z]/.test(cod) && /[2-9]/.test(cod)) comLetraEDigito++;
  }
  var esperado = total / 31, linhas = [];
  Object.keys(cont).forEach(function (s) {
    linhas.push(s + ': ' + cont[s] + ' (' + ((cont[s] / esperado - 1) * 100).toFixed(1) + '% face ao esperado)');
  });
  Logger.log(linhas.join('\n'));
  Logger.log('Símbolos: ' + total + ' · esperado por símbolo: ' + esperado.toFixed(0));
  Logger.log('Códigos só com números ou só com letras (a Fase 1 vai rejeitá-los): ' + (5000 - comLetraEDigito) + ' em 5000');
}
