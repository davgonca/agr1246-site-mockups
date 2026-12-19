/**
 * S4 — Servir PDFs privados através da aplicação.
 * Antes de correr: cria uma pasta na Drive Partilhada SEM partilha por ligação,
 * mete lá três PDFs reais de cerca de 1, 5 e 10 MB e cola os identificadores abaixo.
 * (O identificador é o texto comprido no endereço do ficheiro, entre /d/ e /view.)
 */
var FICHEIROS = {
  '1 MB': 'COLA_AQUI_O_ID_DO_PDF_DE_1_MB',
  '5 MB': 'COLA_AQUI_O_ID_DO_PDF_DE_5_MB',
  '10 MB': 'COLA_AQUI_O_ID_DO_PDF_DE_10_MB'
};

function doGet() {
  var botoes = Object.keys(FICHEIROS).map(function (k) {
    return '<button data-k="' + k + '">Abrir PDF de ' + k + '</button>';
  }).join(' ');
  var html =
    '<!doctype html><html lang="pt-PT"><meta charset="utf-8">' +
    '<meta name="viewport" content="width=device-width,initial-scale=1">' +
    '<body style="font:16px system-ui;margin:1rem">' +
    '<h1>S4 · PDF privado</h1><p>' + botoes + '</p>' +
    '<pre id="o" role="status" style="white-space:pre-wrap"></pre><div id="v"></div>' +
    '<script>' +
    'function o(x){document.getElementById("o").textContent+=x+"\\n"}' +
    'var bs=document.querySelectorAll("button[data-k]");' +
    'for(var i=0;i<bs.length;i++)bs[i].onclick=function(){var k=this.getAttribute("data-k"),t=Date.now();o("A pedir "+k+"…");' +
    'google.script.run.withSuccessHandler(function(b64){' +
    'o(k+": recebido em "+(Date.now()-t)+" ms ("+Math.round(b64.length*0.75/1024)+" KB)");' +
    'var bin=atob(b64),u=new Uint8Array(bin.length);for(var j=0;j<bin.length;j++)u[j]=bin.charCodeAt(j);' +
    'var url=URL.createObjectURL(new Blob([u],{type:"application/pdf"}));' +
    'var v=document.getElementById("v");v.textContent="";' +
    'var a=document.createElement("a");a.href=url;a.download="teste-"+k.replace(" ","")+".pdf";a.textContent="Descarregar "+k;v.appendChild(a);' +
    'var f=document.createElement("iframe");f.src=url;f.title="PDF "+k;f.style.cssText="width:100%;height:70vh;border:1px solid #888;margin-top:1rem";v.appendChild(f);' +
    '}).withFailureHandler(function(e){o(k+" FALHOU: "+e.message)}).lerPdfBase64(k)};' +
    '</script></body></html>';
  return HtmlService.createHtmlOutput(html).setTitle('S4 · PDF privado');
}

function lerPdfBase64(chave) {
  var id = FICHEIROS[chave];
  if (!id || id.indexOf('COLA_AQUI') === 0) throw new Error('Falta colar o identificador do ficheiro ' + chave);
  return Utilities.base64Encode(DriveApp.getFileById(id).getBlob().getBytes());
}

/** Corre no editor: confirma que os ficheiros NÃO estão partilhados por ligação. */
function verificarPartilha() {
  Object.keys(FICHEIROS).forEach(function (k) {
    var f = DriveApp.getFileById(FICHEIROS[k]);
    Logger.log(k + ' → acesso por ligação: ' + f.getSharingAccess() + ' (esperado: PRIVATE ou DOMAIN_WITH_LINK limitado à Direção; nunca ANYONE_WITH_LINK)');
  });
}
