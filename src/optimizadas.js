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


const productos = require("./catalogo.js");

// Busca dos productos con fuerza bruta
function buscarComboBruta(presupuesto) {
    for (let i = 0; i < productos.length; i++) {
        for (let j = i + 1; j < productos.length; j++) {
            let total = productos[i].precio + productos[j].precio;

            if (total === presupuesto) {
                return [productos[i], productos[j]];
            }
        }
    }

    return null;
}

// Busca dos productos usando Map
function buscarComboMap(presupuesto) {
    let preciosVistos = new Map();

    for (const producto of productos) {
        let complemento = presupuesto - producto.precio;

        if (preciosVistos.has(complemento)) {
            return [preciosVistos.get(complemento), producto];
        }

        preciosVistos.set(producto.precio, producto);
    }

    return null;
}




function productoEstrellaPorCiudad(ventas) {
    let ciudades = new Map();

    // Agrupar y contar productos por ciudad
    for (const venta of ventas) {
        let ciudadOriginal = venta.ciudad.trim();
        let ciudadNormalizada = ciudadOriginal.toLowerCase();
        let producto = venta.producto;

        if (!ciudades.has(ciudadNormalizada)) {
            ciudades.set(ciudadNormalizada, {
                ciudad: ciudadOriginal,
                productos: new Map()
            });
        }

        let datosCiudad = ciudades.get(ciudadNormalizada);
        let productosCiudad = datosCiudad.productos;

        if (productosCiudad.has(producto)) {
            productosCiudad.set(
                producto,
                productosCiudad.get(producto) + venta.cantidad
            );
        } else {
            productosCiudad.set(producto, venta.cantidad);
        }
    }

    // Buscar el producto con más unidades en cada ciudad
    let resultado = new Map();

    for (const [claveCiudad, datosCiudad] of ciudades) {
        let productoEstrella = null;
        let mayorCantidad = 0;

        for (const [producto, cantidad] of datosCiudad.productos) {
            if (cantidad > mayorCantidad) {
                mayorCantidad = cantidad;
                productoEstrella = producto;
            }
        }

        resultado.set(datosCiudad.ciudad, {
            producto: productoEstrella,
            unidades: mayorCantidad
        });
    }

    return resultado;
}


function primerClienteUnico(ventas) {
    let compras = new Map();

    // Primer recorrido: contar compras por cliente
    for (const venta of ventas) {
        let cliente = venta.cliente;

        if (compras.has(cliente)) {
            compras.set(cliente, compras.get(cliente) + 1);
        } else {
            compras.set(cliente, 1);
        }
    }

    // Segundo recorrido: encontrar el primer cliente único
    for (const venta of ventas) {
        let cliente = venta.cliente;

        if (compras.get(cliente) === 1) {
            return cliente;
        }
    }

    return null;
}


const ventasDiarias = [
    320, 410, 280, 390, 510, 620, 700,
    300, 290, 450, 480, 530, 610, 680,
    350, 330, 420, 470, 560, 640, 710,
    380, 360, 440, 500, 590, 650, 720,
    400, 370
];


function mejorSemanaBruta(dias, k) {
    let mayorTotal = 0;
    let diaInicio = 0;

    for (let i = 0; i <= dias.length - k; i++) {
        let total = 0;

        for (let j = i; j < i + k; j++) {
            total = total + dias[j];
        }

        if (total > mayorTotal) {
            mayorTotal = total;
            diaInicio = i + 1;
        }
    }

    return {
        total: mayorTotal,
        diaInicio: diaInicio
    };
}

function mejorSemana(dias, k) {
    let total = 0;

    // Sumar los primeros k días
    for (let i = 0; i < k; i++) {
        total = total + dias[i];
    }

    let mayorTotal = total;
    let diaInicio = 1;

    // Desplazar la ventana
    for (let i = k; i < dias.length; i++) {
        total = total + dias[i] - dias[i - k];

        if (total > mayorTotal) {
            mayorTotal = total;
            diaInicio = i - k + 2;
        }
    }

    return {
        total: mayorTotal,
        diaInicio: diaInicio
    };
}


function parMasCercano(precios, presupuesto) {
    // Ordenar una copia para no modificar el catálogo original
    let productosOrdenados = precios.slice();

    productosOrdenados.sort((a, b) => a.precio - b.precio);

    let izquierda = 0;
    let derecha = productosOrdenados.length - 1;

    let mejorPar = null;
    let mejorTotal = 0;

    while (izquierda < derecha) {
        let total = productosOrdenados[izquierda].precio +
                    productosOrdenados[derecha].precio;

        if (total > presupuesto) {
            derecha--;
        } else {
            if (total > mejorTotal) {
                mejorTotal = total;

                mejorPar = {
                    productos: [
                        productosOrdenados[izquierda],
                        productosOrdenados[derecha]
                    ],
                    total: total
                };
            }

            izquierda++;
        }
    }

    return mejorPar;
}



module.exports = {
    clientesRecurrentesSet,
    comprasPorCliente,
    clientesRecurrentesMap,
    buscarComboBruta,
    buscarComboMap,
    productoEstrellaPorCiudad,
    primerClienteUnico,
    mejorSemanaBruta,
    mejorSemana,
    parMasCercano,
    ventasDiarias
};
