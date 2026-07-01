export default class Persona {
    constructor(nombre, edad){
        this.nombre = nombre;
        this.edad = edad;
    }

    saludar() {
    return `Hola, soy ${this.nombre}`
    }

    #asignarID() {
        return Math.floor(Math.random()*1000)
    }


}
