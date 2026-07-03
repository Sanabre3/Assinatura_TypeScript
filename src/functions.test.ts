/**
 * Testes das funções tipadas usando o runner nativo do Node (`node:test`),
 * sem dependências externas.
 *
 * Rode com:  npm test
 * (por baixo: `node --experimental-strip-types --test src/functions.test.ts`)
 */

import { describe, it } from "node:test";
import assert from "node:assert/strict";

import { multiplicar, saudar, ArgumentoInvalidoError } from "./functions.ts";

describe("multiplicar", () => {
  it("multiplica dois positivos", () => {
    assert.equal(multiplicar(5, 3), 15);
  });

  it("lida com negativos", () => {
    assert.equal(multiplicar(-2, 10), -20);
    assert.equal(multiplicar(-4, -4), 16);
  });

  it("lida com zero", () => {
    assert.equal(multiplicar(0, 999), 0);
  });

  it("lida com decimais", () => {
    assert.equal(multiplicar(0.5, 4), 2);
  });

  it("rejeita NaN", () => {
    assert.throws(() => multiplicar(Number("x"), 2), ArgumentoInvalidoError);
  });

  it("rejeita Infinity", () => {
    assert.throws(() => multiplicar(Infinity, 2), ArgumentoInvalidoError);
  });
});

describe("saudar", () => {
  it('concatena "Olá " ao nome', () => {
    assert.equal(saudar("Maria"), "Olá Maria");
  });

  it("apara espaços nas bordas", () => {
    assert.equal(saudar("  João "), "Olá João");
  });

  it("rejeita nome vazio", () => {
    assert.throws(() => saudar(""), ArgumentoInvalidoError);
    assert.throws(() => saudar("   "), ArgumentoInvalidoError);
  });
});
