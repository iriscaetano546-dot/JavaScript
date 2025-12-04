// const nome = document.getElementById("nome")

// fetch("https://jsonplaceholder.typicode.com/users")
//     // .then((res) => res.json())
//     // .then((data) => console.log(data))
//     // .catch()

//     .then((res) => res.json())
//     .then((data) => {
//        nome.innerText = data[9].name
//        console.log(data[1].name)    
//        console.log(data[3].name)    
//        console.log(data[3].username)    
//        console.log(data[9].username)    
//        console.log(data[7].id)    
//        console.log(data[7].address.city)    
//        console.log(data[9].address.street)    
//     })

//     .catch()


fetch("https://rickandmortyapi.com/api/character")
    .then((Res) => Res.json())
    .then((data) => console.log(data))
    // .then((data) => {
    //    console.log(data.results[0].name)    
    //    console.log(data.results[0].name)    
    // })
    .catch()