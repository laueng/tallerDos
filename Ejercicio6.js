/*TALLER #2 BOOTCAMP MUJERES DIGITALES

Realizado por: Laura Rodríguez, Fecha: 15/09/2025

Ejercicio 6 – Ciclo While 
Haz un programa que pida un número y repita la palabra "Hola" esa cantidad de veces 
usando while.*/

          //SOLUCIÓN

const readline = require('readline').createInterface({
  input: process.stdin,
  output: process.stdout
});

readline.question('Introduce un número: ', answer => {   //Se pide al usuario que introduzca un valor por teclado.
  const n = parseInt(answer, 10); // Se convirte la cadena a un entero en base 10

  if (isNaN(n) || n < 0) { // Se valida la entrada: debe ser un número y no negativo
    console.log('Número inválido. Ejecuta el programa e introduce un entero >= 0.');
  } else {
    let i = 0; // Se inicializa un contador en 0
    while (i < n) {
      console.log('Hola');
      i++;
    }
  }

  readline.close();
});
