const generarVentas = require("./generador.js");

const {
    totalVendido,
    ventaMayor,
    totalPorCiudad,
    primeraVenta
} = require("./instrumentadas.js");

const tamanos = [100, 1000, 10000, 100000];

console.log("========== MEDICIÓN DE OPERACIONES ==========");

for (const n of tamanos) {
    const ventas = generarVentas(n);

    const contadorTotal = { ops: 0 };
    const contadorMayor = { ops: 0 };
    const contadorCiudad = { ops: 0 };
    const contadorPrimera = { ops: 0 };

    totalVendido(ventas, contadorTotal);
    ventaMayor(ventas, contadorMayor);
    totalPorCiudad(ventas, contadorCiudad);
    primeraVenta(ventas, contadorPrimera);

    console.table({
        n: n,
        totalVendido: contadorTotal.ops,
        ventaMayor: contadorMayor.ops,
        totalPorCiudad: contadorCiudad.ops,
        primeraVenta: contadorPrimera.ops
    });
}