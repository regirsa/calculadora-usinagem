import { calcularAvanco, calcularFresamento } from "./calculos.mjs";

const form = document.querySelector("#calculadora");
const resultado = document.querySelector("#resultado");
const formato = new Intl.NumberFormat("pt-BR", { maximumSignificantDigits: 6 });

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dados = new FormData(form);
  try {
    const { mmPorMinuto, mmPorVolta } = calcularAvanco(
      dados.get("rpm"), dados.get("avanco"), dados.get("unidade"),
    );
    const linhas = [
      `Avanço por minuto: ${formato.format(mmPorMinuto)} mm/min`,
      `Avanço por volta: ${formato.format(mmPorVolta)} mm/volta`,
    ];

    const diametro = dados.get("diametro").trim();
    const dentes = dados.get("dentes").trim();
    if (diametro || dentes) {
      const { mmPorDente, metrosPorMinuto } = calcularFresamento(
        dados.get("rpm"), mmPorVolta, diametro, dentes,
      );
      linhas.push(
        `Avanço por dente: ${formato.format(mmPorDente)} mm/dente`,
        `Velocidade de corte: ${formato.format(metrosPorMinuto)} m/min`,
      );
    }
    resultado.classList.remove("erro");
    resultado.textContent = linhas.join("\n");
  } catch (erro) {
    resultado.classList.add("erro");
    resultado.textContent = erro.message;
  }
});
