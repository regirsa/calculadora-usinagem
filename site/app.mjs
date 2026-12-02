import { calcularAvanco } from "./calculos.mjs";

const form = document.querySelector("#calculadora");
const resultado = document.querySelector("#resultado");
const formato = new Intl.NumberFormat("pt-BR", { maximumSignificantDigits: 6 });

form.addEventListener("submit", (evento) => {
  evento.preventDefault();
  const dados = new FormData(form);
  try {
    const { mmPorVolta } = calcularAvanco(dados.get("rpm"), dados.get("avanco"));
    resultado.classList.remove("erro");
    resultado.textContent = `Avanço por volta: ${formato.format(mmPorVolta)} mm/volta`;
  } catch (erro) {
    resultado.classList.add("erro");
    resultado.textContent = erro.message;
  }
});
