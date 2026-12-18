const ventas = require("./datos");

const {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad
} = require("./analitica");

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