# Bitácora - Café Origen

## Diccionario de datos

| Propiedad | Tipo | Significado |
|---|---|---|
| id | Number | Identificador único de la venta. |
| fecha | String | Fecha en que se realizó la venta. |
| cliente | String | Código que identifica al cliente. |
| producto | String | Nombre del producto vendido. |
| ciudad | String | Ciudad donde se realizó la venta. |
| cantidad | Number | Número de unidades vendidas. |
| precio | Number | Precio unitario del producto. |



## Casos borde detectados

1. Ciudades con diferencias entre mayúsculas y minúsculas. Se normalizarán para evitar duplicados.

2. Ciudades con espacios sobrantes. Se utilizará trim() para eliminarlos.

3. Ventas con cantidad igual a cero. No se tendrán en cuenta para los cálculos de ventas válidas.

4. Clientes repetidos. Se conservarán porque representan compras realizadas por un mismo cliente en diferentes momentos.
