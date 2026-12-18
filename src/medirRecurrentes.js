const generarVentas = require("./generador.js");
const clientesRecurrentes = require("./recurrentes.js");

const tamanos = [100000];

console.log("========== TIEMPO DE CLIENTES RECURRENTES ==========");

for (const n of tamanos) {
    const ventas = generarVentas(n);

    console.time("Tiempo con " + n + " ventas");

    clientesRecurrentes(ventas);

    console.timeEnd("Tiempo con " + n + " ventas");
}