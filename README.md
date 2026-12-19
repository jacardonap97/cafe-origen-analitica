# Café Origen - Analítica de ventas v1.0

## Descripción

Café Origen es una aplicación desarrollada con JavaScript y Node.js que permite analizar las ventas de una cafetería.

El proyecto procesa registros de ventas para calcular indicadores, identificar tendencias, analizar clientes y generar información útil para la toma de decisiones del negocio.

Durante su desarrollo se aplicaron diferentes técnicas de programación y análisis de algoritmos, buscando mejorar el rendimiento al trabajar con grandes cantidades de datos.

## Características

El sistema permite:

- Calcular el total vendido y las unidades comercializadas.
- Identificar la venta de mayor valor y el ticket promedio.
- Consultar las ventas por ciudad y por fecha.
- Conocer las unidades vendidas por producto.
- Identificar los tres productos con mayores ingresos.
- Encontrar clientes recurrentes.
- Identificar el producto estrella de cada ciudad.
- Encontrar el primer cliente que realizó una sola compra.
- Buscar combinaciones de productos para un presupuesto de regalo.
- Identificar la mejor semana de ventas mediante una ventana deslizante.
- Consultar un resumen de ventas incluso cuando una fecha no tiene registros.

## Requisitos

- Node.js instalado.
- Git (opcional, para clonar el repositorio).

## Ejecución

Desde la carpeta principal del proyecto:

**1. Generar el reporte con los datos originales:**

```bash
node src/reporte.js
```

**2. Generar un reporte con una cantidad específica de ventas:**

```bash
node src/reporte.js 10000
```

También se pueden generar 100.000 ventas:

```bash
node src/reporte.js 100000
```

Si no se indica una cantidad, el programa utiliza los datos originales del proyecto.

Los datos generados son aleatorios, por lo que algunos resultados cambian en cada ejecución.

**3. Ejecutar las pruebas:**

```bash
node src/pruebas.js
```

**4. Verificar los resultados de los métodos:**

```bash
node src/verificar.js
```

## Estructura del proyecto

```text
cafe-origen-analitica/
│
├── src/
│   ├── datos.js
│   ├── generador.js
│   ├── analitica.js
│   ├── optimizadas.js
│   ├── instrumentadas.js
│   ├── catalogo.js
│   ├── reporte.js
│   ├── pruebas.js
│   └── verificar.js
│
├── README.md
├── RENDIMIENTO.md
└── bitacora.md
```

## Técnicas utilizadas

Durante el desarrollo se aplicaron:

- Arreglos, ciclos y funciones de JavaScript.
- Métodos `map`, `filter` y `reduce`.
- Estructuras `Set` y `Map`.
- Búsqueda por fuerza bruta.
- Ventana deslizante.
- Algoritmo de dos punteros.
- Análisis de complejidad temporal y espacial con Big O.
- Mediciones de rendimiento con Node.js.

## Tecnologías utilizadas

- JavaScript.
- Node.js.
- Git y GitHub para el control de versiones.

## Documentación adicional

- `RENDIMIENTO.md`: análisis de complejidad, mediciones y comparación de rendimiento.
- `bitacora.md`: registro del desarrollo y los aprendizajes de cada minirreto.
