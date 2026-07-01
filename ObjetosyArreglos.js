let numeros = [1,2,3,4]

numeros.push(5);

console.log(numeros);

numeros.pop();

numeros.unshift(0);

numeros.shift();

console.log(numeros.length);

console.log(numeros.includes(2));

numeros.indexOf(3);

console.log(numeros.join("-"));

console.log(numeros.find(e => e === 3));

console.log(numeros.filter(numero => numero === 2))

let dobles = numeros.map (num => num *2)

console.log(numeros)
console.log(dobles)

const persona = {
    nombre: "Zaira Barajas",
    edad: 20,
    hobbies: ["pintar", "bailar"],
    direccion: {
        calle: "Tangamandapio",
        colonia: "Mi colonia chida",
        numero: 420
    },

    saludar: function() {
        return "hola, soy " + this.nombre
    }
}


console.log(persona.nombre)
console.log(persona.saludar())

console.log(persona)
persona.nombre = "juanito"
console.log(persona)
