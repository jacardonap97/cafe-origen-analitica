const ventas = require("./datos.js");

const {
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia
} = require("./analitica.js");

function formatoPesos(valor) {
    return "$" + valor.toLocaleString("es-CO", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

console.log("========================================");
console.log("       CAFÉ ORIGEN - REPORTE DE VENTAS");
console.log("========================================");

console.log("\nRESUMEN GENERAL");
console.log("----------------------------------------");

let total = totalVendido(ventas);
let unidades = unidadesVendidas(ventas);
let mayorVenta = ventaMayor(ventas);
let promedio = ticketPromedio(ventas);

console.log("Total vendido: $" + total.toLocaleString("es-CO"));
console.log("Unidades vendidas: " + unidades);
console.log("Venta mayor: $" + (mayorVenta.cantidad * mayorVenta.precio).toLocaleString("es-CO"));
console.log("Ticket promedio: " + formatoPesos(promedio));

console.log("\nVENTAS POR CIUDAD");
console.log("----------------------------------------");

let ciudades = totalPorCiudad(ventas);

for (const ciudad in ciudades) {
    console.log(ciudad + ": $" + ciudades[ciudad].toLocaleString("es-CO"));
}

console.log("\nUNIDADES POR PRODUCTO");
console.log("----------------------------------------");

let productos = unidadesPorProducto(ventas);

for (const producto in productos) {
    let cantidad = productos[producto];

    if (cantidad === 1) {
        console.log(producto + ": 1 unidad");
    } else {
        console.log(producto + ": " + cantidad + " unidades");
    }
}

console.log("\nTOP 3 PRODUCTOS POR VALOR");
console.log("----------------------------------------");

let topProductos = topProductosPorValor(ventas, 3);

for (const producto of topProductos) {
    console.log(producto.producto + ": " + formatoPesos(producto.total));
}

console.log("\nRESUMEN POR DÍA");
console.log("----------------------------------------");

// Día con ventas
let resumenDiaVentas = ventasDelDia(ventas, "2026-09-01");

console.log("\nDía: " + resumenDiaVentas.fecha);
console.log("Cantidad de ventas: " + resumenDiaVentas.cantidadVentas);
console.log("Total vendido: " + formatoPesos(resumenDiaVentas.total));
console.log("Unidades vendidas: " + resumenDiaVentas.unidades);
console.log("Ticket promedio: " + formatoPesos(resumenDiaVentas.ticketPromedio));

// Día sin ventas
let resumenDiaVacio = ventasDelDia(ventas, "2026-09-07");

console.log("\nDía: " + resumenDiaVacio.fecha);
console.log("Cantidad de ventas: " + resumenDiaVacio.cantidadVentas);
console.log("Total vendido: " + formatoPesos(resumenDiaVacio.total));
console.log("Unidades vendidas: " + resumenDiaVacio.unidades);
console.log("Ticket promedio: " + formatoPesos(resumenDiaVacio.ticketPromedio));