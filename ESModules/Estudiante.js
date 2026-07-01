import Persona from "./Persona.js";
export class Estudiante extends Persona {
    constructor(){
        super();
        this.carrera=``;
    }

    estudiar(){
        return `${this.nombre} esta estudiando ${this.carrera}`
    }

    #calcularPromedio(){
        return 6.9;
    }

    verPromedio(){
        return `Promedio: ${this.#calcularPromedio()}`
    }
}