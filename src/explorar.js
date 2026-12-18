// Importar las ventas
const ventas = require("./datos.js");

// Mostrar cantidad de registros
console.log("Cantidad de ventas:", ventas.length);

// Mostrar primera venta
console.log("Primera venta:");
console.log(ventas[0]);

// Mostrar última venta
console.log("Última venta:");
console.log(ventas[ventas.length - 1]);

// Mostrar el producto de la posición 4
console.log("Producto en la posición 4:");
console.log(ventas[4].producto);

// Mostrar todas las ventas
console.log("Historial completo:");
console.table(ventas);

// Mostrar ciudades entre corchetes para detectar espacios
console.log("Revisión de ciudades:");

for (const venta of ventas) {
    console.log(`[${venta.ciudad}]`);
}