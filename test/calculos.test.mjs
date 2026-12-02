import assert from "node:assert/strict";
import { test } from "node:test";
import { calcularAvanco } from "../site/calculos.mjs";

test("converte 400 mm/min a 2000 RPM para 0,2 mm/volta", () => {
  assert.deepEqual(calcularAvanco("2000", "400"), {
    mmPorMinuto: 400,
    mmPorVolta: 0.2,
  });
});

test("aceita vírgula decimal", () => {
  assert.equal(calcularAvanco("500", "12,5").mmPorVolta, 0.025);
});

test("recusa RPM zero, avanço ausente e entrada inválida", () => {
  assert.throws(() => calcularAvanco("0", "400"), /RPM/);
  assert.throws(() => calcularAvanco("2000", ""), /avanço/);
  assert.throws(() => calcularAvanco("2000", "50 mm"), /avanço/);
});

test("converte 0,2 mm/volta a 2000 RPM para 400 mm/min", () => {
  assert.equal(calcularAvanco("2000", "0,2", "mm/volta").mmPorMinuto, 400);
});

test("recusa uma unidade desconhecida", () => {
  assert.throws(() => calcularAvanco("2000", "400", "cm/min"), /Escolha/);
});
