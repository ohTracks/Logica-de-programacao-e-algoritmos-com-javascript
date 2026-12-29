const form = document.querySelector("form")
const h3 = document.querySelector("h3")
const h4 = document.querySelector("h4")

form.addEventListener('submit', (e) => {
    const nome = form.inTitulo.value;
    const duracao = Number(form.inDuracao.value);

    const horas = Math.floor(duracao / 60)
    const minutos = duracao % 60

    h3.textContent = nome
    h4.textContent = `${horas} Hora(s) e ${minutos} Min`

    e.preventDefault()
})