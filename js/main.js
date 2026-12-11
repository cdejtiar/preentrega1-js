const nombre = prompt("Bienvenid@, por favor ingrese su nombre:");
const signo = prompt("Por favor ingrese su signo zodiacal:");
let anioNacimiento = parseInt(prompt("Por favor ingrese su año de nacimiento:"));
const anioActual = 2026;

let edad = anioActual - anioNacimiento;

console.log(`Hola ${nombre}, tu signo zodiacal es ${signo} y tienes ${edad} años.`); //mostrar por consola
alert(`Hola ${nombre}, tu signo zodiacal es ${signo} y tienes ${edad} años.`); //mostrar en la web al usuario