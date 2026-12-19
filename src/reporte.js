const ventasOriginales = require("./datos.js");
const generarVentas = require("./generador.js");
const catalogo = require("./catalogo.js");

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

const {
    clientesRecurrentesSet,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemana,
    parMasCercano,
    ventasDiarias
} = require("./optimizadas.js");

// Revisar si se indicó una cantidad de ventas
let cantidad = process.argv[2];
let ventas = ventasOriginales;

if (cantidad !== undefined) {
    cantidad = Number(cantidad);

    if (!Number.isInteger(cantidad) || cantidad <= 0) {
        console.log("Debes indicar una cantidad válida de ventas.");
        process.exit(1);
    }

    ventas = generarVentas(cantidad);
}

function formatoPesos(valor) {
    return "$" + valor.toLocaleString("es-CO", {
        minimumFractionDigits: 0,
        maximumFractionDigits: 2
    });
}

console.log("========================================");
console.log("       CAFÉ ORIGEN - REPORTE v1.0");
console.log("========================================");

console.log("\nRESUMEN GENERAL");
console.log("----------------------------------------");

let total = totalVendido(ventas);
let unidades = unidadesVendidas(ventas);
let mayorVenta = ventaMayor(ventas);
let promedio = ticketPromedio(ventas);

console.log("Cantidad de ventas: " + ventas.length);
console.log("Total vendido: " + formatoPesos(total));
console.log("Unidades vendidas: " + unidades);
console.log("Venta mayor: " + formatoPesos(mayorVenta.cantidad * mayorVenta.precio));
console.log("Ticket promedio: " + formatoPesos(promedio));

console.log("\nVENTAS POR CIUDAD");
console.log("----------------------------------------");

let ciudades = totalPorCiudad(ventas);

for (const ciudad in ciudades) {
    console.log(ciudad + ": " + formatoPesos(ciudades[ciudad]));
}

console.log("\nUNIDADES POR PRODUCTO");
console.log("----------------------------------------");

let productos = unidadesPorProducto(ventas);

for (const producto in productos) {
    let cantidadProducto = productos[producto];
    let nombreUnidad = "unidades";

    if (cantidadProducto === 1) {
        nombreUnidad = "unidad";
    }

    console.log(producto + ": " + cantidadProducto + " " + nombreUnidad);
}

console.log("\nTOP 3 PRODUCTOS POR VALOR");
console.log("----------------------------------------");

let topProductos = topProductosPorValor(ventas, 3);

for (const producto of topProductos) {
    console.log(producto.producto + ": " + formatoPesos(producto.total));
}

// Análisis optimizados

console.log("\nCLIENTES RECURRENTES");
console.log("----------------------------------------");

let recurrentes = clientesRecurrentesSet(ventas);

console.log("Cantidad de clientes recurrentes: " + recurrentes.length);
console.log("Primeros clientes: " + recurrentes.slice(0, 10).join(", "));

console.log("\nPRODUCTO ESTRELLA POR CIUDAD");
console.log("----------------------------------------");

let estrellas = productoEstrellaPorCiudad(ventas);

for (const [ciudad, resultado] of estrellas) {
    console.log(
        ciudad + ": " + resultado.producto +
        " (" + resultado.unidades + " unidades)"
    );
}

console.log("\nCOMBO DE REGALO");
console.log("----------------------------------------");

let presupuesto = 140000;
let combo = parMasCercano(catalogo, presupuesto);

if (combo !== null) {
    console.log("Presupuesto: " + formatoPesos(presupuesto));

    for (const producto of combo.productos) {
        console.log(producto.nombre + ": " + formatoPesos(producto.precio));
    }

    console.log("Total del combo: " + formatoPesos(combo.total));
} else {
    console.log("No se encontró un combo para este presupuesto.");
}

console.log("\nCLIENTE PARA CUPÓN");
console.log("----------------------------------------");

let clienteUnico = primerClienteUnico(ventas);

if (clienteUnico !== null) {
    console.log("Primer cliente que compró una sola vez: " + clienteUnico);
} else {
    console.log("No hay clientes que hayan comprado una sola vez.");
}

console.log("\nMEJOR SEMANA DE VENTAS");
console.log("----------------------------------------");

let semana = mejorSemana(ventasDiarias, 7);

console.log("Día de inicio: " + semana.diaInicio);
console.log("Día final: " + (semana.diaInicio + 6));
console.log("Total de la semana: " + formatoPesos(semana.total * 1000));

console.log("\nRESUMEN POR DÍA");
console.log("----------------------------------------");

let resumenDiaVentas = ventasDelDia(ventas, "2026-09-01");

console.log("Día: " + resumenDiaVentas.fecha);
console.log("Cantidad de ventas: " + resumenDiaVentas.cantidadVentas);
console.log("Total vendido: " + formatoPesos(resumenDiaVentas.total));
console.log("Unidades vendidas: " + resumenDiaVentas.unidades);
console.log("Ticket promedio: " + formatoPesos(resumenDiaVentas.ticketPromedio));

let resumenDiaVacio = ventasDelDia(ventas, "2026-09-07");

console.log("\nDía sin ventas: " + resumenDiaVacio.fecha);
console.log("Cantidad de ventas: " + resumenDiaVacio.cantidadVentas);
console.log("Total vendido: " + formatoPesos(resumenDiaVacio.total));
console.log("Ticket promedio: " + formatoPesos(resumenDiaVacio.ticketPromedio));
