const inputQuantidade = document.querySelector("#qtd");
const outputTotal = document.querySelector("#total");
const elementoPreco = document.querySelector("#preco");

inputQuantidade.addEventListener("input", () => {
  const precoTexto = elementoPreco.textContent
    .replace("R$ ", "")
    .replace(",", ".");
    
  const preco = parseFloat(precoTexto) || 0;
  const quantidade = parseInt(inputQuantidade.value, 10) || 0;

  const total = preco * quantidade;

  outputTotal.value = total.toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
  });
});