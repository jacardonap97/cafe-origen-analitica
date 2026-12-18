const ventas = require("./datos.js");

const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor
} = require("./analitica.js");

console.log("========== PRUEBAS CON TODAS LAS VENTAS ==========");

console.log("Valor de la primera venta:", valorVenta(ventas[0]));

console.log("Total vendido:", totalVendido(ventas));

console.log("Unidades vendidas:", unidadesVendidas(ventas));

console.log("Venta mayor:", ventaMayor(ventas));

console.log("Ticket promedio:", ticketPromedio(ventas));

console.log("Ventas en Medellín:", ventasPorCiudad(ventas, "Medellín"));


console.log("\n========== PRUEBAS CON UNA SOLA VENTA ==========");

const unaVenta = [ventas[0]];

console.log("Valor de la venta:", valorVenta(unaVenta[0]));
console.log("Total vendido:", totalVendido(unaVenta));
console.log("Unidades vendidas:", unidadesVendidas(unaVenta));
console.log("Venta mayor:", ventaMayor(unaVenta));
console.log("Ticket promedio:", ticketPromedio(unaVenta));
console.log("Ventas en Medellín:", ventasPorCiudad(unaVenta, "Medellín"));

console.log("\n========== PRUEBAS CON ARREGLO VACÍO ==========");

const ventasVacias = [];

console.log("Total vendido:", totalVendido(ventasVacias));
console.log("Unidades vendidas:", unidadesVendidas(ventasVacias));
console.log("Venta mayor:", ventaMayor(ventasVacias));
console.log("Ticket promedio:", ticketPromedio(ventasVacias));
console.log("Ventas en Medellín:", ventasPorCiudad(ventasVacias, "Medellín"));

console.log("\n========== AGRUPACIONES Y RANKINGS ==========");

console.log("Total vendido por ciudad:");
console.log(totalPorCiudad(ventas));

console.log("Unidades por producto:");
console.log(unidadesPorProducto(ventas));

console.log("Top 3 productos por valor:");
console.table(topProductosPorValor(ventas, 3));

// Prueba de ciudades con nombres diferentes
const ventasBogota = [
    { ciudad: "Bogotá", cantidad: 1, precio: 26000 },
    { ciudad: " bogotá ", cantidad: 2, precio: 26000 },
    { ciudad: "BOGOTÁ", cantidad: 1, precio: 26000 }
];

console.log("\nPRUEBA DE BOGOTÁ DUPLICADA");
console.log(totalPorCiudad(ventasBogota));


const { ventasDelDia } = require("./analitica.js");

console.log("\nPRUEBA DE DÍA SIN VENTAS");

let diaSinVentas = ventasDelDia(ventas, "2026-09-07");

console.log(diaSinVentas);