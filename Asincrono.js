function buscarUsuario(){
    setTimeout(() => {
        let usuario = {
            nombre: "Zaira",
            edad: 20
        }
        return usuario;
    }, 2000)

}

console.log("Inicio la búsqueda de usuario")
let usuario = buscarUsuario()
console.log("usuario encontrado: ", usuario)
console.log("fin de la búsqueda del usuario")