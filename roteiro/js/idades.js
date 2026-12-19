/* Qual é a secção para uma dada idade? Regra pura (UMD), testada em Node e usada no ecrã.
   Faixas (a confirmar pela Direção): Alcateia 6–9, Expedição 10–13, Comunidade 14–17, Clã 18–21 (em anos completos). */
(function (root) {
  'use strict';
  var FAIXAS = [
    { seccao: 'alcateia', de: 6, ate: 9 },
    { seccao: 'expedicao', de: 10, ate: 13 },
    { seccao: 'comunidade', de: 14, ate: 17 },
    { seccao: 'cla', de: 18, ate: 21 }
  ];
  var IDADE_MINIMA = FAIXAS[0].de;
  var IDADE_MAXIMA = FAIXAS[FAIXAS.length - 1].ate;

  /** @param {*} entrada texto ou número com a idade em anos completos
   *  @returns {{estado:'invalido'}|{estado:'cedo',entraAos:number}|{estado:'seccao',seccao:string,de:number,ate:number}|{estado:'adulto'}} */
  function secaoPorIdade(entrada) {
    var t = String(entrada == null ? '' : entrada).trim();
    if (!/^\d{1,2}$/.test(t)) return { estado: 'invalido' };
    var anos = parseInt(t, 10);
    if (anos < IDADE_MINIMA) return { estado: 'cedo', entraAos: IDADE_MINIMA };
    if (anos > IDADE_MAXIMA) return { estado: 'adulto' };
    for (var i = 0; i < FAIXAS.length; i++) {
      if (anos >= FAIXAS[i].de && anos <= FAIXAS[i].ate) return { estado: 'seccao', seccao: FAIXAS[i].seccao, de: FAIXAS[i].de, ate: FAIXAS[i].ate };
    }
    return { estado: 'invalido' };
  }

  var api = { FAIXAS: FAIXAS, IDADE_MINIMA: IDADE_MINIMA, IDADE_MAXIMA: IDADE_MAXIMA, secaoPorIdade: secaoPorIdade };
  if (typeof module !== 'undefined' && module.exports) module.exports = api;
  else { root.DEMO = root.DEMO || {}; root.DEMO.idades = api; }
})(typeof window !== 'undefined' ? window : this);
