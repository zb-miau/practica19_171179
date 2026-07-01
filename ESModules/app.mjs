import { Estudiante } from "./Estudiante";

let estudiante = new Estudiante();
estudiante.nombre = `Gamma`
estudiante.carrera = `ISW`

console.log(estudiante.saludar())
console.log(estudiante.estudiar())
console.log(estudiante.verPromedio())


import {sumar, pi, object} from "./utils.js"

console.log(pi)