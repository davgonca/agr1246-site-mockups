'use strict';
const test = require('node:test');
const assert = require('node:assert/strict');
const { secaoPorIdade, FAIXAS } = require('../js/idades.js');

test('cada idade de 6 a 21 cai numa só secção, sem buracos nem sobreposições', () => {
  const esperado = { 6: 'alcateia', 9: 'alcateia', 10: 'expedicao', 13: 'expedicao', 14: 'comunidade', 17: 'comunidade', 18: 'cla', 21: 'cla' };
  for (const [anos, sec] of Object.entries(esperado)) {
    const r = secaoPorIdade(anos);
    assert.equal(r.estado, 'seccao', anos);
    assert.equal(r.seccao, sec, anos);
  }
  for (let a = 6; a <= 21; a++) assert.equal(FAIXAS.filter(f => a >= f.de && a <= f.ate).length, 1, `idade ${a}`);
});

test('abaixo dos 6 anos: ainda não, e diz quando', () => {
  assert.deepEqual(secaoPorIdade('5'), { estado: 'cedo', entraAos: 6 });
  assert.deepEqual(secaoPorIdade(0), { estado: 'cedo', entraAos: 6 });
});

test('a partir dos 22 anos: adulto (pode ser conselheiro)', () => {
  assert.equal(secaoPorIdade(22).estado, 'adulto');
  assert.equal(secaoPorIdade('99').estado, 'adulto');
});

test('entradas inválidas nunca rebentam nem adivinham', () => {
  for (const x of ['', '  ', 'abc', '-3', '7.5', '7,5', '100', '1e1', '<b>7</b>', null, undefined, NaN, '٧']) {
    assert.equal(secaoPorIdade(x).estado, 'invalido', String(x));
  }
});

test('espaços à volta são ignorados', () => {
  assert.equal(secaoPorIdade(' 12 ').seccao, 'expedicao');
});
