const productos = [
    { nombre: "Origen Huila 500 g", precio: 42000 },
    { nombre: "Origen Nariño 250 g", precio: 26000 },
    { nombre: "Prensa francesa", precio: 95000 },
    { nombre: "Origen Sierra 500 g", precio: 45000 },
    { nombre: "Molino manual", precio: 120000 }
];

const ciudades = ["Medellín", "Bogotá", "Cali", "Pereira"];

function generarVentas(n) {
    const ventas = [];

    const cantidadClientes = Math.max(1, Math.floor(n / 3));    

    for (let i = 1; i <= n; i++) {
        const numeroCliente = Math.floor(Math.random() * cantidadClientes) + 1;
        const cliente = "C" + String(numeroCliente).padStart(2, "0");
        const productoSeleccionado = productos[Math.floor(Math.random() * productos.length)];
        const ciudad = ciudades[Math.floor(Math.random() * ciudades.length)];
        const cantidad = Math.floor(Math.random() * 5) + 1;

        const venta = {
            id: i,
            fecha: "2026-09-01",
            cliente: cliente,
            producto: productoSeleccionado.nombre,
            ciudad: ciudad,
            cantidad: cantidad,
            precio: productoSeleccionado.precio
        };

        ventas.push(venta);
    }

    return ventas;
}

module.exports = generarVentas;