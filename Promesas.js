function obtenerDatos(){
    return new Promise((resolve, reject) => {
        setTimeout(()=>{
            let exito = true;
            if (exito){
                resolve("Datos obtenidos correctamente.")
            } else {
                reject("Ocurrió un error al obtener los datos.")
            }
        
        }, 2000)
    })
    
}


//obtenerDatos()
//    .then((resultado) => {
//        console.log("then: ", resultado);

//    })
//    .catch((error)=> {
//        console.error("catch: ", error)
//    })


async function main(){
    try { 
        let respuesta = await obtenerDatos();
        console.log(respuesta)
    } catch (error) {
        console.error(error)
    }
}

//main();

//fetch('https://jsonplaceholder.typicode.com/todos/1')
 //     .then(response => response.json())
  //    .then(json => console.log(json))


async function main(){
    try {
    let respuesta = await fetch('https://jsonplaceholder.typicode.com/todos/1');
     console.log(respuesta.json)
    } catch (error) {
        console.error(error)
    }
}

main();
