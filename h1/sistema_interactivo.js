// Solicitar nombre al usuario.
let nombre = prompt("escribe tu nombre");
// Solicitar la edad al usuario.
let edad = prompt("escribe tu edad");

// Validar nombres vacio.
if(nombre === ""){
    console.log("El nombre no puede estar vacido");
} 
// Validar si el nombre tiene numeros.
else if (!isNaN(nombre)) {
    console.error("Error: Por favor, ingrese solo letras");
} 
// Validar que la edad no este vacia.
else if (edad === ""){
    console.log("La edad no puede estar vacia");
} 
// Validar si la edad  no es  numeros.
else if(isNaN(edad)){
    console.error("Error: Por favor, ingrese la edad en numeros");
} 
// Si es manor de edad.
else if(edad < 18){
    console.log(`Hola ${nombre} eres menor de edad. ¡Sigue aprendiendo y disfruta del codigo`);
} 
// Si es mayor o igual a 18.
else{
    console.log(`Hola ${nombre} eres meyor de edad. ¡Preparate para grandes oportunidades en el mundo de la programacion`);
}
