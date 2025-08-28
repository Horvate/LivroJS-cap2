// cria referência ao form e ao elemento h3(onde será exibida a resposta)
const frm = document.querySelector("form");
const resp = document.querySelector("h3");

// cria "ouvinte" de evento, acionado quando o botão submit fo clicado
frm.addEventListener("submit", (e) => {

    const quilo = Number(frm.inQuilo.value);       // obtém contúdo dos campos
    const consumo = Number(frm.inConsumo.value);

    const valor = (quilo / 1000) * consumo;     // calcula valor a ser pago
    resp.innerText = `Valor a pagar R$: ${valor.toFixed(2)}`;  // exibe a resposta

    e.preventDefault();     // evita o envio do form
});