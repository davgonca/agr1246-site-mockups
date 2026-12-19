/**
 * S6 — Módulos UMD no Apps Script e proteção contra fórmulas.
 *
 * Passos: neste projeto cria DOIS ficheiros de script:
 *   1. «umd-exemplo.gs» com o conteúdo de plataforma/apps-script/src/lib/umd-exemplo.js
 *   2. este ficheiro (S6-umd.gs)
 * Depois corre testeUmd() e testeFormulas() no editor e lê o Registo de execução.
 */
function testeUmd() {
  var tipo = typeof PLAT;
  var ola = (typeof PLAT !== 'undefined' && PLAT.exemplo) ? PLAT.exemplo.ola() : '(PLAT.exemplo não existe)';
  Logger.log('typeof PLAT = ' + tipo + ' (esperado: object)');
  Logger.log('PLAT.exemplo.ola() = ' + ola + ' (esperado: ola)');
  Logger.log((tipo === 'object' && ola === 'ola') ? 'S6a PASSOU' : 'S6a FALHOU');
}

function testeFormulas() {
  var ss = SpreadsheetApp.create('spike-s6-apagar');
  try {
    var folha = ss.getSheets()[0];
    var entradas = [['=1+1'], ["'=1+1"], ['=HYPERLINK("http://exemplo.invalid","x")'], ['+SUM(1,2)'], ['@cmd'], ['texto normal']];
    var intervalo = folha.getRange(1, 1, entradas.length, 1);
    intervalo.setNumberFormat('@'); // formatar como texto simples ANTES de escrever
    intervalo.setValues(entradas);
    SpreadsheetApp.flush();
    var lidos = folha.getRange(1, 1, entradas.length, 1).getValues();
    var formulas = folha.getRange(1, 1, entradas.length, 1).getFormulas();
    var tudoBem = true;
    for (var i = 0; i < entradas.length; i++) {
      var igual = String(lidos[i][0]) === entradas[i][0];
      var calculada = formulas[i][0] !== '';
      Logger.log(JSON.stringify(entradas[i][0]) + ' → lido ' + JSON.stringify(lidos[i][0]) + ' · ' + (igual ? 'igual' : 'DIFERENTE') + ' · ' + (calculada ? 'FÓRMULA ATIVA' : 'texto'));
      if (!igual || calculada) tudoBem = false;
    }
    Logger.log(tudoBem ? 'S6b PASSOU (tudo ficou como texto, sem perder caracteres)' : 'S6b FALHOU (ver linhas acima)');
  } finally {
    DriveApp.getFileById(ss.getId()).setTrashed(true);
  }
}
