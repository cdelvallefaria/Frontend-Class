// =====================================================
// script.js  -  Práctica de JavaScript básico
// Abre la consola del navegador con F12 > pestaña "Console"
// =====================================================

// ---------- 1. VARIABLES ----------
// const = valor que NO cambia | let = valor que SÍ puede cambiar
const nombre = "Carolina Del Valle Faria";     // string (texto)
let edad = 27;                   // number (número)
const esPrincipiante = true;     // boolean (verdadero/falso)

edad = edad + 1;                 // let permite cambiar el valor

// ---------- 2. SALIDA DE INFORMACIÓN ----------
console.log("=== Variables ===");
console.log("Nombre:", nombre);
console.log("Edad:", edad);
console.log("¿Principiante?", esPrincipiante);

// ---------- 3. TIPOS DE DATOS ----------
const textoEjemplo = "Hola mundo";
const numeroEjemplo = 42.5;
const booleanoEjemplo = false;
const arregloEjemplo = ["HTML", "CSS", "JavaScript"];       // array (lista)
const objetoEjemplo = { curso: "Desarrollo Web", semana: 5 }; // object
const nulo = null;               // "vacío a propósito"
let sinValor;                    // undefined (declarada sin valor)

console.log("=== Tipos de datos ===");
console.log(typeof textoEjemplo);     // string
console.log(typeof numeroEjemplo);    // number
console.log(typeof booleanoEjemplo);  // boolean
console.log(typeof arregloEjemplo);   // object (los arreglos son objetos)
console.log(typeof objetoEjemplo);    // object
console.log(typeof nulo);             // object (una rareza histórica de JS)
console.log(typeof sinValor);         // undefined

// ---------- 4. FUNCIÓN AUXILIAR ----------
// Agrega un párrafo con texto dentro de un elemento de la página
function escribir(idElemento, texto) {
  const contenedor = document.getElementById(idElemento);
  const parrafo = document.createElement("p");
  parrafo.textContent = texto;      // textContent es seguro (no interpreta HTML)
  contenedor.appendChild(parrafo);
}

// ---------- 5. MOSTRAR RESULTADOS EN LA PÁGINA ----------
escribir("salida-variables", `Nombre: ${nombre}`);
escribir("salida-variables", `Edad (después de sumar 1): ${edad}`);
escribir("salida-variables", `¿Principiante? ${esPrincipiante}`);
escribir("salida-variables", `Cursos: ${arregloEjemplo.join(", ")}`);
escribir("salida-variables", `Semana del curso: ${objetoEjemplo.semana}`);

escribir("salida-tipos", `"${textoEjemplo}" → ${typeof textoEjemplo}`);
escribir("salida-tipos", `${numeroEjemplo} → ${typeof numeroEjemplo}`);
escribir("salida-tipos", `${booleanoEjemplo} → ${typeof booleanoEjemplo}`);
escribir("salida-tipos", `[arreglo] → ${typeof arregloEjemplo}`);
escribir("salida-tipos", `{objeto} → ${typeof objetoEjemplo}`);
escribir("salida-tipos", `null → ${typeof nulo}`);
escribir("salida-tipos", `sin valor → ${typeof sinValor}`);

// ---------- 6. PRUEBAS Y EXPERIMENTACIÓN ----------
const boton = document.getElementById("btn-calcular");

boton.addEventListener("click", function () {
  // .value siempre es texto, por eso lo convertimos a número con Number()
  const a = Number(document.getElementById("num1").value);
  const b = Number(document.getElementById("num2").value);
  const salida = document.getElementById("salida-practica");

  salida.innerHTML = "";            // limpia resultados anteriores

  escribir("salida-practica", `Suma: ${a} + ${b} = ${a + b}`);
  escribir("salida-practica", `Resta: ${a} - ${b} = ${a - b}`);
  escribir("salida-practica", `Multiplicación: ${a} × ${b} = ${a * b}`);

  // Lógica con condicionales: evitar dividir entre cero
  if (b === 0) {
    escribir("salida-practica", "División: no se puede dividir entre 0");
  } else {
    escribir("salida-practica", `División: ${a} ÷ ${b} = ${(a / b).toFixed(2)}`);
  }

  // Otra lógica: comparar los números
  if (a > b) {
    escribir("salida-practica", "El número 1 es mayor.");
  } else if (a < b) {
    escribir("salida-practica", "El número 2 es mayor.");
  } else {
    escribir("salida-practica", "Los dos números son iguales.");
  }

  console.log("Cálculo realizado con:", a, "y", b);
});
// Recorrer el arreglo con un ciclo
console.log("=== Arreglo ===");
for (let i = 0; i < arregloEjemplo.length; i++) {
  console.log("Posición " + i + ": " + arregloEjemplo[i]);
}