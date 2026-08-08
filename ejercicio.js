//1. Realiza el cálculo del salario que debe recibir un trabajador que gana x salario con un descuento del 4% por salud y 7% por pensión.

let salario = 1000
let salud = salario * 0.04
let pension = salario * 0.07
let salarioFinal = salario - salud - pension
console.log("Salario final: " + salarioFinal)

//2. Aplica la fórmula a = (b*h)/2 para calcular el área de un triángulo donde sus dimensiones base y altura se deben pedir al usuario que las digite.

let base = parseFloat(prompt("Digite la base:"))
let altura = parseFloat(prompt("Digite la altura:"))
let area = (base * altura) / 2
console.log("Área del triángulo: " + area)

//3. Realiza las operaciones de suma, resta, multiplicación, división, y módulo pidiéndole solo 2 númerosal usuario.

let num1 = parseFloat(prompt("Digite el primer número:"))
let num2 = parseFloat(prompt("Digite el segundo número:"))
console.log("Suma: " + (num1 + num2))
console.log("Resta: " + (num1 - num2))
console.log("Multiplicación: " + (num1 * num2))
console.log("División: " + (num1 / num2))
console.log("Módulo: " + (num1 % num2))

//4. Calcule el sueldo mensual de un trabajador ingresando el número de horas trabajadas en el mes yelvalor tanto como delas horas normales de trabajo y las horas extras.

let horasNormales = parseInt(prompt("Horas normales trabajadas:"))
let horasExtras = parseInt(prompt("Horas extras trabajadas:"))
let valorHoraNormal = parseFloat(prompt("Valor hora normal:"))
let valorHoraExtra = parseFloat(prompt("Valor hora extra:"))
let sueldo = (horasNormales * valorHoraNormal) + (horasExtras * valorHoraExtra)
console.log("Sueldo mensual: " + sueldo)

//5. Digita el ingreso del precio de un producto y se debe calcular el IVA, mostrar cuanto es el IVA que seagrega, mostrar el precio del producto sin IVA y el total a pagar.

let precio = parseFloat(prompt("Digite el precio del producto:"))
let iva = precio * 0.19
let total = precio + iva
console.log("Precio sin IVA: " + precio)
console.log("IVA: " + iva)
console.log("Total a pagar: " + total)

//6. Calcule el porcentaje de alumnos y alumnas de un salón de clase, digitando el total de alumnos hombres ymujeres.

let hombres = parseInt(prompt("Número de alumnos hombres:"))
let mujeres = parseInt(prompt("Número de alumnas mujeres:"))
let totalAlumnos = hombres + mujeres
let porcentajeHombres = (hombres / totalAlumnos) * 100
let porcentajeMujeres = (mujeres / totalAlumnos) * 100
console.log("Porcentaje hombres: " + porcentajeHombres + "%")
console.log("Porcentaje mujeres: " + porcentajeMujeres + "%")

//7. Calcule el promedio de 3 notas deunalumno,elrango decadanotaesdel1al5.

let nota1 = parseFloat(prompt("Digite la primera nota (1-5):"))
let nota2 = parseFloat(prompt("Digite la segunda nota (1-5):"))
let nota3 = parseFloat(prompt("Digite la tercera nota (1-5):"))
let promedio = (nota1 + nota2 + nota3) / 3
console.log("Promedio del alumno: " + promedio)