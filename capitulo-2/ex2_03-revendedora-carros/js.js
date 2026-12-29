document.getElementById("submit").addEventListener('click', (e) => {
    
    const outVeiculo = document.getElementById("inVeiculo").value
    const preco = document.getElementById("inPreco").value
    const entrada = preco * 0.50
    const saldo = (preco - entrada) / 12
    document.getElementById("resp1").textContent = outVeiculo
    document.getElementById("resp2").textContent = `Entrada de R$ ${entrada.toFixed(2)}`
    document.getElementById("resp3").textContent = `mais 12x de R$ ${saldo.toFixed(2)}`

    e.preventDefault()
})
