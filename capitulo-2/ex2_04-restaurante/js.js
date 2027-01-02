document.getElementById("calcular").addEventListener("click", () => {
    //entrada
    const quilo = Number(document.getElementById("inQuilo").value);
    const grama = Number(document.getElementById("inGrama").value);
    //processamento
    const valor = (quilo / 1000) * grama
    console.log(quilo)
    console.log(grama)
    console.log(valor)
    document.querySelector("h3").textContent = `Valor a pagar: R$${valor.toFixed(2)}`
})
