//1. Par o impar

let numero = parseInt(prompt("Ingrese un número:"));

if (numero % 2 === 0) {
    console.log("El número es par");
} else {
    console.log("El número es impar");
}

if (numero >= 0) {
    console.log("El número es positivo");
} else {
    console.log("El número es negativo");
}

//2. Cual es mayor y cual es el menor.

let numero1 = parseFloat(prompt("Ingrese el primer número:"));
let numero2 = parseFloat(prompt("Ingrese el segundo número:"));

if (numero1 > numero2) {
    console.log("El número mayor es: " + numero1);
    console.log("El número menor es: " + numero2);
} else if (numero2 > numero1) {
    console.log("El número mayor es: " + numero2);
    console.log("El número menor es: " + numero1);
} else {
    console.log("Ambos números son iguales");
}

//3. Día de la semana

let dia = parseInt(prompt("Digite un número del 1 al 7:"));

if (dia === 1) {
    console.log("Lunes");
} else if (dia === 2) {
    console.log("Martes");
} else if (dia === 3) {
    console.log("Miércoles");
} else if (dia === 4) {
    console.log("Jueves");
} else if (dia === 5) {
    console.log("Viernes");
} else if (dia === 6) {
    console.log("Sábado");
} else if (dia === 7) {
    console.log("Domingo");
} else {
    console.log("Número inválido, debe ser del 1 al 7");
}

//4. Edad

let edad = parseInt(prompt("Ingrese su edad:"));

if (edad < 18) {
    console.log("Etapa: Adolescente");
} else if (edad >= 18 && edad <= 28) {
    console.log("Etapa: Adulto adolescente");
} else if (edad >= 29 && edad <= 49) {
    console.log("Etapa: Adulto");
} else if (edad >= 50) {
    console.log("Etapa: Adulto mayor");
}

//5. Factura
let producto1 = parseFloat(prompt("Ingrese el valor del producto 1:"));
let producto2 = parseFloat(prompt("Ingrese el valor del producto 2:"));
let producto3 = parseFloat(prompt("Ingrese el valor del producto 3:"));

let subtotal = producto1 + producto2 + producto3;
let formaPago = prompt("Ingrese la forma de pago (efectivo, cupon, credito):");
let totalFinal = 0;

if (formaPago === "efectivo") {
    totalFinal = subtotal;
} else if (formaPago === "cupon") {
    totalFinal = subtotal - (subtotal * 0.03); 
} else if (formaPago === "credito") {
    totalFinal = subtotal + (subtotal * 0.05);
} else {
    console.log("Forma de pago no válida");
    totalFinal = subtotal;
}

console.log("Subtotal de los productos: " + subtotal);
console.log("Forma de pago elegida: " + formaPago);
console.log("Total neto a pagar: " + totalFinal);

//6. Promedio
let nota1 = parseFloat(prompt("Ingrese la nota 1:"));
let nota2 = parseFloat(prompt("Ingrese la nota 2:"));
let nota3 = parseFloat(prompt("Ingrese la nota 3:"));

let promedio = (nota1 + nota2 + nota3) / 3;
console.log("Tu promedio es: " + promedio);

if (promedio < 2.0) {
    console.log("Nivel: Malo");
} else if (promedio < 2.9) {
    console.log("Nivel: Debe recuperar");
} else if (promedio >= 3.0 && promedio <= 3.9) {
    console.log("Nivel: Regular");
} else if (promedio >= 4.0 && promedio <= 4.4) {
    console.log("Nivel: Bueno");
} else if (promedio >= 4.5 && promedio <= 5.0) {
    console.log("Nivel: Muy bueno");
}

//7. Edad
let dia = parseInt(prompt("Día de dia (ej. 15):"));
let mes = parseInt(prompt("Mes de dia (ej. 8):"));
let anio = parseInt(prompt("Año de dia (ej. 2005):"));

let fechaActual = new Date();
let anioActual = fechaActual.getFullYear();
let mesActual = fechaActual.getMonth() + 1; 
let diaActual = fechaActual.getDate();

let edadCalculada = anioActual - anio;


if (mesActual < mes) {
    edadCalculada = edadCalculada - 1;
} else if (mesActual === mes && diaActual < dia) {
    edadCalculada = edadCalculada - 1;
}

console.log("La edad calculada es: " + edadCalculada + " años");