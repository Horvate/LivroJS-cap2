// cria referência ao form e ao elemento h3 (onde será exibida a resposta)
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// cria um "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    // obtém conteúdo dos campos
    const produto = frm.inProduto.value;
    const preco = Number(frm.inPreco.value);
    // calcula valor a ser pago
    const soma = ((preco * 2) + preco * 0.50); 
    const somaPromo = preco * 0.50;
    // exibe a resposta 
    resp.innerText = `${produto} - Promoção: Leve 3 por R$: ${soma.toFixed(2)}\nO 3° produto custa apenas R$: ${somaPromo.toFixed(2)}`;
   // evita o envio do form
    e.preventDefault();
});