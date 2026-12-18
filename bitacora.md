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




## MiniReto 2 - Los números del día

### Pseudocódigo

**1. Total vendido**
- Iniciar un acumulador en 0.
- Recorrer todas las ventas.
- Calcular el valor de cada venta.
- Sumarlo al acumulador.
- Devolver el total.

**2. Unidades vendidas**
- Iniciar un acumulador en 0.
- Recorrer todas las ventas.
- Sumar la cantidad de cada venta.
- Devolver el total de unidades.

**3. Venta mayor**
- Iniciar la venta mayor sin registro.
- Recorrer todas las ventas.
- Calcular el valor de cada venta.
- Si es la primera venta o supera el valor mayor, guardar el registro completo.
- Devolver la venta mayor.

**4. Ticket promedio**
- Iniciar el total en 0 y el contador en 0.
- Recorrer todas las ventas.
- Si la cantidad es mayor que 0:
  - Sumar el valor de la venta.
  - Aumentar el contador.
- Si el contador es mayor que 0, dividir el total entre el contador.
- Si no hay ventas válidas, devolver 0.

**5. Ventas por ciudad**
- Iniciar un acumulador en 0.
- Normalizar el nombre de la ciudad recibida.
- Recorrer todas las ventas.
- Normalizar la ciudad de cada venta.
- Si ambas ciudades coinciden, sumar el valor de la venta.
- Devolver el total.



### Resultados de las pruebas

Probé las funciones con tres escenarios:

**1. Arreglo completo (12 ventas)**
- Total vendido: $985.000.
- Unidades vendidas: 21.
- Venta mayor: ID 10, por $168.000.
- Ticket promedio: $89.545,45 aproximadamente.
- Ventas en Medellín: $356.000.

**2. Una sola venta**
- Total vendido: $84.000.
- Unidades vendidas: 2.
- Venta mayor: ID 1.
- Ticket promedio: $84.000.
- Ventas en Medellín: $84.000.

**3. Arreglo vacío**
- Total vendido: 0.
- Unidades vendidas: 0.
- Venta mayor: null.
- Ticket promedio: 0.
- Ventas en Medellín: 0.

**Conclusión:** Todas las funciones respondieron correctamente en los tres escenarios.

### Decisión sobre el archivo de pruebas

el enunciado solicita comprobar las funciones con diferentes escenarios, pero no se pide crear un archivo específico para realizar las pruebas.

Decidí crear `src/pruebas.js` como archivo independiente para organizar y ejecutar las verificaciones de manera sencilla.

Este archivo permite:
- Probar todas las funciones desde un solo lugar.
- Comprobar los resultados con el arreglo completo, una sola venta y un arreglo vacío.
- Repetir las pruebas fácilmente cuando se realicen modificaciones.

Se mantuvo `src/analitica.js` exclusivamente para las funciones de análisis, separando así la lógica del programa de su verificación.


### Trazas manuales

#### 1. Traza manual de totalVendido()

Tomé las primeras tres ventas para observar cómo funciona el acumulador.

| Venta | Cantidad | Precio | Valor de venta | Acumulador |
|---|---:|---:|---:|---:|
| 1 | 2 | $42.000 | $84.000 | $84.000 |
| 2 | 1 | $26.000 | $26.000 | $110.000 |
| 3 | 1 | $95.000 | $95.000 | $205.000 |

**Explicación:** El acumulador comienza en cero y suma el valor de cada venta. Después de procesar los tres registros, el total acumulado es de $205.000.

#### 2. Traza manual de unidadesVendidas()

Tomé las mismas tres ventas para observar cómo se acumulan las unidades.

| Venta | Unidades | Acumulador |
|---|---:|---:|
| 1 | 2 | 2 |
| 2 | 1 | 3 |
| 3 | 1 | 4 |

**Explicación:** El acumulador comienza en cero y suma la cantidad de unidades de cada venta. Después de procesar los tres registros, el resultado es de 4 unidades.