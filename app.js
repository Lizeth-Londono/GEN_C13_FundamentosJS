console.log("Hola Mundo");


//SEGUNDA SECCIÓN

//Acordarme que Let va simpre antes de cada variable!
let nombreCliente = "Pedrito";
console.log("Esto es un texto");
console.log(nombreCliente);

let nombreCliente1 = "Ana";
console.log(nombreCliente1);

let monto = 50000;
console.log(monto);


//Unir texto con (+) concatenar

let nombreCliente2 = "Pedrito";
console.log("Cliente: " + nombreCliente2);


let monto2 = 50000;
console.log("Monto a pagar: " + monto2);


//Unir texto con (+) concatenar - SUMAR o Concatenar

console.log(5 + 5);  // Suma
console.log("S " + "5"); // Une - Concatena


//Concatenar varios pedazos

let cliente2 = "Ana";
let ciudad = "Bogotá";
console.log("Cliente " + cliente2 + " desde " + ciudad);

// La suma une texto, pero se debe agregar espacios al inicio al final!

let cliente3 = "Ana";
let ciudad3 = "Bogotá";
console.log("Cliente " + cliente3 + " desde " + ciudad3);

//La (,) Hace espacion y une es una forma mas practica y no se usaria el signo (+)

let cliente = "Ana";
let valor = 3000;
console.log("Cliente:", cliente, "- Domicilio: $", valor);


//Imprimir resimen de un pedido: nombre del cliente, el producto y el valor del domicilio 
//Y los datos cambian en cada pedido.

let nombreCliente5 = "Lizeth ";
let producto = "Lapiz";
let valor1 = 500; 

console.log("Tu nombre es: " +  nombreCliente5 + "Tu pedido es: " + producto + "El valor es: " + valor1);


//Notas profe ana:

// Hola estoy programando
// Esto es un comentario esto no lo ve JS
let nombreCliente = "Pedrito";
console.log("Cliente: " + nombreCliente);
// Acordame que let va siempre antes de declarar la variable
let nombreCliente1 = "Ana";
console.log(nombreCliente1);
//
let monto = 50000;
console.log("Monto a pagar: " + monto);
// Aca tambien funciona 
console.log(5 + 5); // → Suma
console.log("5" + "5"); // → Une--Concatena
let cliente = "Ana";
let ciudad = "Bogotá";
console.log("Cliente " + cliente + " desde " + ciudad + " monto a pagar: " + monto );

let cliente2 = "Ana";
let valor = 3000;
console.log("Cliente:", cliente2, "- Domicilio: $", valor);

//! Reglas para las variables: 
//* 1. Inicia en minúscula
//* 2. NO lleva espacios
//* 3. CamelCase nombreCliente     SnakeCase nombre_cliente