// Busca los clientes recurrentes usando Set
function clientesRecurrentesSet(ventas) {
    let vistos = new Set();
    let recurrentes = new Set();

    for (const venta of ventas) {
        let cliente = venta.cliente;

        if (vistos.has(cliente)) {
            recurrentes.add(cliente);
        } else {
            vistos.add(cliente);
        }
    }

    return [...recurrentes];
}


// Cuenta cuántas compras hizo cada cliente usando Map
function comprasPorCliente(ventas) {
    let compras = new Map();

    for (const venta of ventas) {
        let cliente = venta.cliente;

        if (compras.has(cliente)) {
            compras.set(cliente, compras.get(cliente) + 1);
        } else {
            compras.set(cliente, 1);
        }
    }

    return compras;
}


// Obtiene los clientes que compraron más de una vez
function clientesRecurrentesMap(ventas) {
    let compras = comprasPorCliente(ventas);
    let recurrentes = [];

    for (const [cliente, cantidad] of compras) {
        if (cantidad > 1) {
            recurrentes.push(cliente);
        }
    }

    return recurrentes;
}


module.exports = {
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap
};
