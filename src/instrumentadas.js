const { valorVenta } = require("./analitica.js");

function totalVendido(ventas, c) {
    let total = 0;

    for (const venta of ventas) {
        c.ops++;
        total = total + valorVenta(venta);
    }

    return total;
}

function ventaMayor(ventas, c) {
    if (ventas.length === 0) {
        return null;
    }

    let mayor = ventas[0];

    for (const venta of ventas) {
        c.ops++;
        c.ops++;

        if (valorVenta(venta) > valorVenta(mayor)) {
            mayor = venta;
        }
    }

    return mayor;
}

function totalPorCiudad(ventas, c) {
    let totales = {};

    for (const venta of ventas) {
        c.ops++;

        let ciudad = venta.ciudad.trim().toLowerCase();

        if (totales[ciudad] === undefined) {
            totales[ciudad] = 0;
        }

        totales[ciudad] = totales[ciudad] + valorVenta(venta);
    }

    return totales;
}

function primeraVenta(ventas, c) {
    c.ops++;

    if (ventas.length === 0) {
        return null;
    }

    return ventas[0];
}

module.exports = {
    totalVendido,
    ventaMayor,
    totalPorCiudad,
    primeraVenta
};