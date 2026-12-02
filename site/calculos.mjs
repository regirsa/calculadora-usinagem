export function numeroPositivo(valor, nome) {
  const texto = String(valor).trim();
  const numero = /^[0-9]+([.,][0-9]+)?$/.test(texto)
    ? Number(texto.replace(",", "."))
    : NaN;
  if (!Number.isFinite(numero) || numero <= 0) {
    throw new Error(`Informe ${nome} como um número maior que zero.`);
  }
  return numero;
}

export function calcularAvanco(rotacao, avanco) {
  const rpm = numeroPositivo(rotacao, "o RPM");
  const entrada = numeroPositivo(avanco, "o avanço");
  const mmPorVolta = entrada / rpm;
  if (!Number.isFinite(mmPorVolta) || mmPorVolta <= 0) {
    throw new Error("Os valores informados estão fora da faixa de cálculo.");
  }
  return { mmPorMinuto: entrada, mmPorVolta };
}
