let nombre = document.getElementById("name");
let email = document.getElementById("email");
let mesagge = document.getElementById("message");

/*let listaElementos = document.getElementsByClassName("lista-elemento");

console.log(listaElementos.innerText); //[3] para posición

for (let i = 0; i<listaElementos.length; i++) {
    console.log(listaElementos[i].innerText + "");
}

listaElementos.forEach(element => {
    console.log(element + "")
});*/

console.log(nombre)
console.log(email)
console.log(message)

function enviarDatos() {
    event.preventDefault();
    console.log(nombre.value)
    console.log(email.value)
    console.log(mesagge.value)
}