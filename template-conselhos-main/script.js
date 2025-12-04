const conselho_gerado = document.getElementById("conselho-gerado")
const btn = document.getElementById("conselho")

function gerarConselho() {
    fetch("https://api.adviceslip.com/advice")
.then((res) => res.json())
.then((data) => {
    console.log(data)
    conselho_gerado.innerText = data.slip.advice
})
.catch()
}

btn.addEventListener(`click`, () => {
    gerarConselho()
})