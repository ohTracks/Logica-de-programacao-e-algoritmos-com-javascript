document.getElementById("promoBtn").addEventListener('click', () => {
    //i
    const medicamento = document.getElementById("medicamento").value;
    const preco = Number(document.getElementById("preco").value);
    //p
    const promo = Math.floor(preco * 2)
    
    //o
    document.querySelector("h3").textContent = `Promoção de ${medicamento}`;
    document.querySelector('h4').textContent = `Leve 2 por apenas R$: ${promo.toFixed(2)}`;
});