/*TALLER #2 BOOTCAMP MUJERES DIGITALES

Realizado por: Laura Rodríguez, Fecha: 15/09/2025

Ejercicio 4 – Switch 
Crea una variable con el día de la semana (ej: "lunes") y muestre: 
• "Es lunes, inicio de semana" 
• "Es viernes, casi fin de semana" 
• "Es sábado o domingo, fin de semana" 
• Para cualquier otro día: "Es un día entre semana"*/

//SOLUCIÓN

var dia = "lunes"; // Se la variable con el día de la semana
switch (dia) {
    case "lunes":
    console.log("Inicio de semana"); // Se describen los cambios para cada caso
    break;

    case "martes":
    console.log("Es un día entre semana");
    break;  
    
    case "miercoles":
    console.log("Es un día entre semana");
    break;
    
    case "jueves":
    console.log("Es un día entre semana");
    break;    

    case "viernes":
    console.log("Casi fin de semana");
    break;
    
    case "sábado":
    console.log("Fin de semana");
    break; 
    
    case "domingo":
    console.log("Fin de semana");
    break;  
    
    default:
    console.log("El elemento ingresado no es válido"); // Se hace validación por default
    break;
    
}

