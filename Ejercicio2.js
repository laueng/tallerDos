/*TALLER #2 BOOTCAMP MUJERES DIGITALES

Realizado por: Laura Rodríguez, Fecha: 15/09/2025 

Ejercicio 2 – Diferencias entre let, const y var 
1. Declara con let una variable llamada ciudad y cámbiale el valor. 
2. Declara con const una variable llamada pais e intenta cambiarle el valor (¿qué 
sucede?). 
3. Declara con var una variable llamada color y cámbiala dentro de un bloque {}. 
Explica qué diferencia viste con let.*/

let ciudad = "Cartagena"; //1. Se declara una variable con let, 
ciudad = "Barranquilla";  // se le cambia el valor

console.log(ciudad)

const pais = "Colombia"; //2. Se declara con const una variable llamada país
//pais = "Brasil";         // Se le intenta cambiar el valor a lo que la consola responde como TypeError: 
                         // Assignment to constant variable.

console.log(pais)

if (true){
var color = "Rosa"; //3. Se declara la variable color con var y luego
color = "Amarillo"  // Se reasigna, la consola muestra la reasignación sin problemas, a diferencia de let
}
console.log(color)

/*if (true){
let color = "Azul";  // En caso de let muestra un RererenceError: Color is not defined, lo que indica que este
                     //tipo de variable solo se puede usar dentro del mismo bloque de código y no fuera de este
}
console.log(color)*/