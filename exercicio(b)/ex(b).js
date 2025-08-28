// cria referência ao form e ao elemento h3 (onde será exibida a resposta)
const frm = document.querySelector("form");
const resp = document.querySelector("h3");
// cria um "ouvinte" de evento, acionado quando o botão submit for clicado
frm.addEventListener("submit", (e) => {
   // obtém conteúdo dos campos
    const valor = Number(frm.inValor.value);
    const tempo = Number(frm.inTempo.value);
    // calcula valor a ser pago
    const soma = Math.ceil(tempo / 15) * valor;
    // exibe a resposta
    resp.innerText = `Valor a Pagar R$: ${soma.toFixed(2)}`;
   // evita o envio do form
    e.preventDefault();
});