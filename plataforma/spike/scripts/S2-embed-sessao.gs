/**
 * S2 — Sessão e armazenamento dentro do Google Sites.
 * Abre primeiro diretamente; depois incorpora num Sites de teste (por URL e por código).
 * O plano só precisa de google.script.run a funcionar (o token fica em memória).
 */
function doGet() {
  var html =
    '<!doctype html><html lang="pt-PT"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<body style="font:16px system-ui;margin:1rem">' +
    '<h1>S2 · Sessão no Sites</h1>' +
    '<p>Carrega em «Gravar», recarrega a página (F5) e carrega em «Ler».</p>' +
    '<p><button id="g">Gravar</button> <button id="l">Ler</button> <button id="s">Chamar servidor</button></p>' +
    '<pre id="o" role="status" style="white-space:pre-wrap"></pre>' +
    '<script>' +
    'function o(x){document.getElementById("o").textContent+=x+"\\n"}' +
    'function tenta(nome,f){try{o(nome+": "+f())}catch(e){o(nome+": NÃO FUNCIONA ("+e.name+")")}}' +
    'document.getElementById("g").onclick=function(){' +
    'tenta("sessionStorage gravar",function(){sessionStorage.setItem("s2","ok");return "ok"});' +
    'tenta("localStorage gravar",function(){localStorage.setItem("s2","ok");return "ok"});' +
    'tenta("cookie gravar",function(){document.cookie="s2=ok; SameSite=None; Secure";return document.cookie.indexOf("s2=ok")>=0?"ok":"ignorado"})};' +
    'document.getElementById("l").onclick=function(){' +
    'tenta("sessionStorage ler",function(){return sessionStorage.getItem("s2")});' +
    'tenta("localStorage ler",function(){return localStorage.getItem("s2")});' +
    'tenta("cookie ler",function(){return document.cookie.indexOf("s2=ok")>=0?"ok":"vazio"})};' +
    'document.getElementById("s").onclick=function(){var t=Date.now();' +
    'google.script.run.withSuccessHandler(function(r){o("google.script.run: "+r+" em "+(Date.now()-t)+" ms")})' +
    '.withFailureHandler(function(e){o("google.script.run FALHOU: "+e.message)}).ping()};' +
    'o("Página dentro de moldura? "+(window.top!==window.self?"sim":"não (aberta diretamente)"));' +
    '</script></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle('S2 · Sessão no Sites');
}

function ping() { return 'resposta do servidor às ' + new Date().toISOString(); }
