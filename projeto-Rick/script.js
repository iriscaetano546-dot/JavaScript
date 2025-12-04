// let pessoas = ["Matheus", "Maria", "Fernando", "Julia"]

// pessoas.forEach((elemento) => {
//     console.log(`Olá ${elemento}`)
// })

const container = document.getElementById("container");

fetch("https://rickandmortyapi.com/api/character")
  .then((res) => res.json())
  .then((data) => {
    console.log(data.results);
    data.results.forEach((elemento) => {
      const card = document.createElement("div");

      card.className = "card";

      card.innerHTML = `
    <h2>${elemento.name}</h2>
    <img src=${elemento.image} alt=${elemento.name}/>
    <p>${elemento.species}</p>
`;
      container.appendChild(card);
    });
  })
  .catch();
