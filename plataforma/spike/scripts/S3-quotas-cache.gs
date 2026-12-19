/**
 * S3 — Quotas de email, cache e cadeado (dois pedidos em simultâneo).
 * Abre a aplicação em DOIS separadores e carrega em «Cadeado» nos dois ao mesmo tempo.
 */
function doGet() {
  var html =
    '<!doctype html><html lang="pt-PT"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<body style="font:16px system-ui;margin:1rem">' +
    '<h1>S3 · Quotas, cache e cadeado</h1>' +
    '<p><button id="q">Ver quota de email</button> ' +
    '<button id="c1">Gravar na cache (6 h)</button> <button id="c2">Ler da cache</button> ' +
    '<button id="r">20 chamadas seguidas</button> <button id="l">Cadeado (segura 8 s)</button></p>' +
    '<pre id="o" role="status" style="white-space:pre-wrap"></pre>' +
    '<script>' +
    'function o(x){document.getElementById("o").textContent+=x+"\\n"}' +
    'function run(f,a){google.script.run.withSuccessHandler(function(r){o(f+": "+r)}).withFailureHandler(function(e){o(f+" FALHOU: "+e.message)})[f](a)}' +
    'document.getElementById("q").onclick=function(){run("quotaEmail")};' +
    'document.getElementById("c1").onclick=function(){run("cacheGravar")};' +
    'document.getElementById("c2").onclick=function(){run("cacheLer")};' +
    'document.getElementById("l").onclick=function(){o("Pedido às "+new Date().toLocaleTimeString("pt-PT"));run("cadeado")};' +
    'document.getElementById("r").onclick=function(){var n=0,t=Date.now();(function p(){google.script.run.withSuccessHandler(function(){n++;if(n<20)p();else o("20 chamadas em "+(Date.now()-t)+" ms ("+Math.round((Date.now()-t)/20)+" ms cada)")}).ping()})()};' +
    '</script></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle('S3 · Quotas');
}

function ping() { return 'ok'; }

function quotaEmail() { return 'emails restantes hoje: ' + MailApp.getRemainingDailyQuota(); }

function cacheGravar() {
  CacheService.getScriptCache().put('s3', new Date().toISOString(), 21600);
  return 'gravado às ' + new Date().toISOString() + ' — volta a ler passado 1 minuto';
}

function cacheLer() { return 'valor lido: ' + (CacheService.getScriptCache().get('s3') || '(vazio)'); }

function cadeado() {
  var inicio = Date.now();
  var lock = LockService.getScriptLock();
  var ok = lock.tryLock(5000);
  var espera = Date.now() - inicio;
  if (!ok) return 'NÃO obteve o cadeado em 5 s (esperou ' + espera + ' ms). É o comportamento esperado se o outro pedido o segurou.';
  try {
    Utilities.sleep(8000);
    return 'obteve o cadeado após ' + espera + ' ms de espera e segurou-o 8 s';
  } finally {
    lock.releaseLock();
  }
}
