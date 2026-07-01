function dividir(a,b){
    try {
        if(b===0){
            throw "no se puede dividir entre 0";
        }
        return a/b;
    }catch (error){
        console.error("ocurrió un error en la división")
    } finally {
        console.log("Finalizó la ejecución")
    }
}

console.log(dividir())