function buscarUsuario(callback){
    setTimeout(() => {
        let usuario = {
            nombre: "Zaira",
            edad: 20
        }
        callback(usuario);
    }, 2000)

}


let funcionCallback = (usuario) => {
    console.log("Usuario encontrado: ", usuario)
}

console.log("Inicio de la ejecucion")
buscarUsuario(funcionCallback)