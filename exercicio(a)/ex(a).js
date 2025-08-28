// cria referência ao form e ao elemento h3 (onde será exibida a resposta)
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// cria um "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
    // obtém conteúdo dos campos
    const medicamento = frm.inMedicamento.value;   
    const preco = Number(frm.inPreco.value);
    // calcula valor a ser pago
    const valor = Math.floor(preco * 2); 
    // exibe a resposta
    resp.innerText = `Promoção de ${medicamento}\nLeve 2 por apenas R$: ${valor.toFixed(2)}`;
    // evita o envio do form
    e.preventDefault();
});