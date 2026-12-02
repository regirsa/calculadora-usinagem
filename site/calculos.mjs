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

export function calcularAvanco(rotacao, avanco, unidade = "mm/min") {
  const rpm = numeroPositivo(rotacao, "o RPM");
  const entrada = numeroPositivo(avanco, "o avanço");
  if (unidade !== "mm/min" && unidade !== "mm/volta") {
    throw new Error("Escolha mm/min ou mm/volta.");
  }

  const mmPorMinuto = unidade === "mm/volta" ? entrada * rpm : entrada;
  const mmPorVolta = unidade === "mm/min" ? entrada / rpm : entrada;
  if (![mmPorMinuto, mmPorVolta].every((valor) => Number.isFinite(valor) && valor > 0)) {
    throw new Error("Os valores informados estão fora da faixa de cálculo.");
  }
  return { mmPorMinuto, mmPorVolta };
}

export function calcularFresamento(rotacao, mmPorVolta, diametro, dentes) {
  const rpm = numeroPositivo(rotacao, "o RPM");
  const diametroEfetivo = numeroPositivo(diametro, "o diâmetro");
  const dentesEfetivos = numeroPositivo(dentes, "o número de dentes");
  if (!Number.isSafeInteger(dentesEfetivos)) {
    throw new Error("Informe um número inteiro de dentes.");
  }

  const mmPorDente = mmPorVolta / dentesEfetivos;
  const metrosPorMinuto = (Math.PI / 1000) * diametroEfetivo * rpm;
  if (![mmPorDente, metrosPorMinuto].every((valor) => Number.isFinite(valor) && valor > 0)) {
    throw new Error("Os valores informados estão fora da faixa de cálculo.");
  }
  return { mmPorDente, metrosPorMinuto };
}
