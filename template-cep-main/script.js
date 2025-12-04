const input_cep = document.getElementById("input_cep")
const btn_cep = document.getElementById("btn-cep")
const logradouro = document.getElementById("logradouro")
const bairro = document.getElementById ("bairro")
const regiao = document.getElementById("regiao")
const estado = document.getElementById("estado")

function buscarCEP(cep) {
    fetch(`https://viacep.com.br/ws/${cep}/json/`)
.then((res) => res.json())
.then((data) => {
    console.log(data)
    logradouro.innerText = data.logradouro
    bairro.innerText = data.bairro
    regiao.innerText = data.regiao
    estado.innerText = data.estado
})
.catch()
}

btn_cep.addEventListener( `click`, (e) => {
    buscarCEP(input_cep.value)
    e.preventDefault()
})