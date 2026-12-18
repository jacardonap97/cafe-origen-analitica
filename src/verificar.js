const ventas = require("./datos.js");

const {
    totalVendido,
    unidadesVendidas,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM
} = require("./analitica.js");

// Comparar total vendido
let totalCiclos = totalVendido(ventas);
let totalMetodos = totalVendidoM(ventas);

if (totalCiclos === totalMetodos) {
    console.log("Total vendido: OK");
} else {
    console.log("Total vendido: DIFERENTE");
}

// Comparar unidades vendidas
let unidadesCiclos = unidadesVendidas(ventas);
let unidadesMetodos = unidadesVendidasM(ventas);

if (unidadesCiclos === unidadesMetodos) {
    console.log("Unidades vendidas: OK");
} else {
    console.log("Unidades vendidas: DIFERENTE");
}

// Comparar ventas por ciudad
let ciudadCiclos = ventasPorCiudad(ventas, "Medellín");
let ciudadMetodos = ventasPorCiudadM(ventas, "Medellín");

if (ciudadCiclos === ciudadMetodos) {
    console.log("Ventas por ciudad: OK");
} else {
    console.log("Ventas por ciudad: DIFERENTE");
}