const generarVentas = require("./generador.js");
const clientesRecurrentes = require("./recurrentes.js");

const {
    clientesRecurrentesSet,
    clientesRecurrentesMap
} = require("./optimizadas.js");

function medir(nombre, funcion, ventas) {
    const inicio = process.hrtime.bigint();

    funcion(ventas);

    const fin = process.hrtime.bigint();

    const tiempo = Number(fin - inicio) / 1000000;

    console.log(nombre + ": " + tiempo.toFixed(3) + " ms");
}

const tamanos = [1000, 10000, 100000];

for (const n of tamanos) {
    console.log("\n========== " + n + " VENTAS ==========");

    const ventas = generarVentas(n);

    if (n <= 10000) {
        medir("Original", clientesRecurrentes, ventas);
    } else {
        console.log("Original: No medida por tiempo de ejecución alto");
    }

    medir("Con Set", clientesRecurrentesSet, ventas);
    medir("Con Map", clientesRecurrentesMap, ventas);
}
