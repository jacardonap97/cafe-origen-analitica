const datos = require("./datos.js");
const generarVentas = require("./generador.js");

const clientesRecurrentes = require("./recurrentes.js");

const {
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./optimizadas.js");


function compararResultados(ventas, nombre) {
    let original = clientesRecurrentes(ventas);
    let conSet = clientesRecurrentesSet(ventas);
    let conMap = clientesRecurrentesMap(ventas);

    original.sort();
    conSet.sort();
    conMap.sort();

    console.log("\n========== " + nombre + " ==========");

    console.log("Cantidad original:", original.length);
    console.log("Cantidad con Set:", conSet.length);
    console.log("Cantidad con Map:", conMap.length);

    console.log(
        "Original y Set coinciden:",
        JSON.stringify(original) === JSON.stringify(conSet)
    );

    console.log(
        "Original y Map coinciden:",
        JSON.stringify(original) === JSON.stringify(conMap)
    );
}


// Prueba con los datos del Día 1
compararResultados(datos, "DATOS DEL DIA 1");

// Prueba con 5.000 ventas generadas
const ventasGeneradas = generarVentas(5000);

compararResultados(ventasGeneradas, "5.000 VENTAS GENERADAS");
