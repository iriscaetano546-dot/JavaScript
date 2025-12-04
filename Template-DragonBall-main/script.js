const container = document.getElementById("personagens-container")

fetch("https://dragonball-api.com/api/characters")
    .then((res) => res.json())
    .then((data) => {
        console.log(data.items)

        data.items.forEach ((element) => {

            const card = document.createElement ("div")

            card.className = `card`
            card.innerHTML = `
            <img src= ${element.image}>
            <h2>${element.name}<h2/>
            <p>${element.race}<p/>
            `
            container.appendChild(card)
        })
    })
    .catch()