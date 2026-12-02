# Calculadora de usinagem

Calculadora didática para converter avanço do programa CNC a partir da
rotação do fuso. O programa usa os parâmetros informados.

## Experimentar

Na raiz do projeto, rode `python3 -m http.server 8000 --bind 127.0.0.1 --directory site`
e abra [localhost:8000](http://localhost:8000). No Termux, o pacote Python
fornece esse comando. No Windows, use `py` no lugar de `python3`.

Exemplo: 2000 RPM e 400 mm/min resultam em 0,2 mm/volta. Selecione
mm/volta e informe 0,2 para fazer a conversão inversa. Para fresamento,
preencha os dois campos opcionais. Com diâmetro efetivo de 10 mm e 4
dentes efetivos, o mesmo exemplo resulta em 0,05 mm/dente e cerca de
62,83 m/min de velocidade de corte.

## Rodar os testes

Com Node.js 22 ou 24, execute `node --test` na raiz do projeto.
A calculadora não precisa de bibliotecas instaladas para rodar.

[Fórmulas de fresamento da Sandvik Coromant](https://cdn.sandvik.coromant.com/files/sitecollectiondocuments/services/metal-cutting-e-learning/formulas-and-definitions/formulas-and-deinitions-for-milling-metric-enu.pdf)
