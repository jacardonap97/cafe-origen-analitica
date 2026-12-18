function valorVenta(venta) {
    return venta.cantidad * venta.precio;
}

function totalVendido(ventas) {
    let total = 0;

    for (const venta of ventas) {
        total = total + valorVenta(venta);
    }

    return total;
}

function unidadesVendidas(ventas) {
    let unidades = 0;

    for (const venta of ventas) {
        unidades = unidades + venta.cantidad;
    }

    return unidades;
}

function ventaMayor(ventas) {
    let mayor = null;
    let valorMayor = 0;

    for (const venta of ventas) {
        let valor = valorVenta(venta);

        if (mayor === null || valor > valorMayor) {
            mayor = venta;
            valorMayor = valor;
        }
    }

    return mayor;
}

function ticketPromedio(ventas) {
    let total = 0;
    let contador = 0;

    for (const venta of ventas) {
        if (venta.cantidad > 0) {
            total = total + valorVenta(venta);
            contador = contador + 1;
        }
    }

    if (contador > 0) {
        return total / contador;
    }

    return 0;
}

function ventasPorCiudad(ventas, ciudad) {
    let total = 0;
    let ciudadBuscada = ciudad.trim().toLowerCase();

    for (const venta of ventas) {
        let ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadBuscada) {
            total = total + valorVenta(venta);
        }
    }

    return total;
}

function totalCiudadCadena(ventas, ciudad) {
    let ciudadBuscada = ciudad.trim().toLowerCase();

    let ciudadesNormalizadas = ventas.map(venta =>
        venta.ciudad.trim().toLowerCase()
    );

    let ventasFiltradas = ventas.filter((venta, indice) =>
        ciudadesNormalizadas[indice] === ciudadBuscada
    );

    let valores = ventasFiltradas.map(valorVenta);

    let total = valores.reduce((acumulado, valor) =>
        acumulado + valor, 0
    );

    return total;
}

function totalCiudadUnaPasada(ventas, ciudad) {
    let ciudadBuscada = ciudad.trim().toLowerCase();
    let total = 0;

    for (const venta of ventas) {
        let ciudadVenta = venta.ciudad.trim().toLowerCase();

        if (ciudadVenta === ciudadBuscada) {
            total = total + valorVenta(venta);
        }
    }

    return total;
}

function totalVendidoM(ventas) {
    let valores = ventas.map(valorVenta);

    return valores.reduce((total, valor) => total + valor, 0);
}

function unidadesVendidasM(ventas) {
    let cantidades = ventas.map(venta => venta.cantidad);

    return cantidades.reduce((total, cantidad) => total + cantidad, 0);
}

function ventasPorCiudadM(ventas, ciudad) {
    let ciudadBuscada = ciudad.trim().toLowerCase();

    let ventasCiudad = ventas.filter(venta =>
        venta.ciudad.trim().toLowerCase() === ciudadBuscada
    );

    let valores = ventasCiudad.map(valorVenta);

    return valores.reduce((total, valor) => total + valor, 0);
}

function totalPorCiudad(ventas) {
    let totales = {};

    for (const venta of ventas) {
        let ciudad = venta.ciudad.trim().toLowerCase();

        if (totales[ciudad] === undefined) {
            totales[ciudad] = 0;
        }

        totales[ciudad] = totales[ciudad] + valorVenta(venta);
    }

    return totales;
}

function ventasDelDia(ventas, fecha) {
    let ventasFecha = ventas.filter(venta => venta.fecha === fecha);

    let total = totalVendido(ventasFecha);
    let unidades = unidadesVendidas(ventasFecha);
    let promedio = ticketPromedio(ventasFecha);

    return {
        fecha: fecha,
        cantidadVentas: ventasFecha.length,
        total: total,
        unidades: unidades,
        ticketPromedio: promedio
    };
}

function unidadesPorProducto(ventas) {
    let unidades = {};

    for (const venta of ventas) {
        let producto = venta.producto;

        if (unidades[producto] === undefined) {
            unidades[producto] = 0;
        }

        unidades[producto] = unidades[producto] + venta.cantidad;
    }

    return unidades;
}

function topProductosPorValor(ventas, k) {
    let valoresPorProducto = {};

    for (const venta of ventas) {
        let producto = venta.producto;

        if (valoresPorProducto[producto] === undefined) {
            valoresPorProducto[producto] = 0;
        }

        valoresPorProducto[producto] = valoresPorProducto[producto] + valorVenta(venta);
    }

    let productos = [];

    for (const producto in valoresPorProducto) {
        productos.push({
            producto: producto,
            total: valoresPorProducto[producto]
        });
    }

    let productosOrdenados = productos.slice();

    productosOrdenados.sort((a, b) => b.total - a.total);

    return productosOrdenados.slice(0, k);
}

module.exports = {
    valorVenta,
    totalVendido,
    unidadesVendidas,
    ventaMayor,
    ticketPromedio,
    ventasPorCiudad,
    totalVendidoM,
    unidadesVendidasM,
    ventasPorCiudadM,
    totalPorCiudad,
    unidadesPorProducto,
    topProductosPorValor,
    ventasDelDia,
    totalCiudadCadena,
    totalCiudadUnaPasada
};
