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



## MiniReto 3: Métodos, agrupaciones y rankings

### 1. Versiones con métodos

**totalVendidoM(ventas)**

- ¿Qué recorro? Recorro todas las ventas del arreglo.
- ¿Qué filtro? No filtro ningún registro porque necesito sumar todas las ventas.
- ¿Qué transformo? Transformo cada venta en su valor monetario utilizando `map()`.
- ¿Qué acumulo? Acumulo el valor de todas las ventas utilizando `reduce()`.

**unidadesVendidasM(ventas)**

- ¿Qué recorro? Recorro todas las ventas del arreglo.
- ¿Qué filtro? No filtro ningún registro.
- ¿Qué transformo? Extraigo la cantidad de unidades de cada venta utilizando `map()`.
- ¿Qué acumulo? Acumulo todas las unidades vendidas utilizando `reduce()`.

**ventasPorCiudadM(ventas, ciudad)**

- ¿Qué recorro? Recorro todas las ventas del arreglo.
- ¿Qué filtro? Filtro las ventas que pertenecen a la ciudad que estoy buscando utilizando `filter()`.
- ¿Qué transformo? Transformo las ventas filtradas en sus respectivos valores monetarios utilizando `map()`.
- ¿Qué acumulo? Acumulo el dinero vendido en esa ciudad utilizando `reduce()`.

### 2. Agrupaciones

**totalPorCiudad(ventas)**

- ¿Qué recorro? Recorro todas las ventas del arreglo.
- ¿Qué filtro? No filtro registros porque necesito incluir todas las ciudades.
- ¿Qué transformo? Normalizo el nombre de cada ciudad utilizando `trim()` y `toLowerCase()` para evitar diferencias por espacios o mayúsculas.
- ¿Qué acumulo? Acumulo el dinero generado por cada ciudad.
- ¿Cómo agrupo? Utilizo un objeto como diccionario, donde cada ciudad es una propiedad y su valor representa el total vendido.

**unidadesPorProducto(ventas)**

- ¿Qué recorro? Recorro todas las ventas del arreglo.
- ¿Qué filtro? No filtro ningún registro.
- ¿Qué transformo? Identifico el producto de cada venta para utilizarlo como clave de agrupación.
- ¿Qué acumulo? Acumulo las unidades vendidas de cada producto.
- ¿Cómo agrupo? Utilizo un objeto como diccionario, donde cada producto es una propiedad y su valor representa las unidades vendidas.

### 3. Ranking de productos

**topProductosPorValor(ventas, k)**

- ¿Qué recorro? Recorro todas las ventas del arreglo.
- ¿Qué filtro? No filtro las ventas porque necesito calcular el dinero generado por todos los productos.
- ¿Qué transformo? Agrupo los valores monetarios por producto y después convierto el objeto en un arreglo.
- ¿Qué acumulo? Acumulo el dinero generado por cada producto.
- ¿Cómo agrupo? Utilizo un objeto como diccionario para guardar el total de cada producto.
- ¿Cómo ordeno? Utilizo `sort()` para ordenar los productos de mayor a menor según el dinero generado y `slice()` para obtener la cantidad de productos que necesito.

### 4. Verificación y resultados

Ejecuté el archivo `verificar.js` para comparar las versiones realizadas con ciclos y las versiones realizadas con métodos.

Obtuve los siguientes resultados:

- Total vendido: OK.
- Unidades vendidas: OK.
- Ventas por ciudad: OK.

Con esto comprobé que las versiones con métodos producen los mismos resultados que las versiones con ciclos.

También ejecuté `pruebas.js` para comprobar las agrupaciones, el top 3 de productos y los casos de arreglo completo, una sola venta y arreglo vacío.

Los resultados obtenidos fueron:

- Total vendido por ciudad: Medellín $356.000, Bogotá $276.000, Cali $185.000 y Pereira $168.000.
- Unidades por producto: Origen Huila 500 g (7), Origen Nariño 250 g (6), Origen Sierra 500 g (5), Prensa francesa (2) y Molino manual (1).
- Top 3 por valor: Origen Huila 500 g ($294.000), Origen Sierra 500 g ($225.000) y Prensa francesa ($190.000).

**Decisión técnica:** Utilicé `slice()` antes de ordenar los productos para trabajar con una copia del arreglo y evitar modificar los datos originales de ventas.


### Error 1: Bogotá aparecía duplicada

- **Síntoma:** En el reporte preliminar, Bogotá aparecía más de una vez en las ventas por ciudad.
- **Entrada que lo produce:** Registros con nombres como `"Bogotá"`, `" bogotá "` y `"BOGOTÁ"`.
- **Hipótesis:** Supuse que el problema podía estar en las diferencias de espacios y mayúsculas en los nombres de las ciudades.
- **Prueba realizada:** Creé tres registros de prueba con distintas formas de escribir Bogotá y ejecuté `totalPorCiudad()`.
- **Causa:** Los nombres de las ciudades pueden almacenarse como cadenas diferentes cuando no se normalizan.
- **Corrección:** Utilicé `trim()` y `toLowerCase()` para normalizar los nombres antes de agruparlos. La prueba devolvió una sola propiedad: `bogotá: 104000`.

### Error 2: El ticket promedio mostraba NaN

- **Síntoma:** Al consultar un día sin ventas, el ticket promedio podía mostrar `NaN`.
- **Entrada que lo produce:** Consultar el día `"2026-09-07"`, que no tiene registros de ventas.
- **Hipótesis:** Supuse que el problema podía estar en una división entre cero al calcular el promedio.
- **Prueba realizada:** Ejecuté `ventasDelDia(ventas, "2026-09-07")` y comprobé también el comportamiento de `ticketPromedio()` con un arreglo vacío.
- **Causa:** Cuando no existen ventas, el contador es cero y no se debe realizar la división.
- **Corrección:** Agregué una condición que verifica si el contador es mayor que cero. Si no hay ventas, la función devuelve `0` en lugar de `NaN`.


## MiniReto 5 - Predicción de operaciones

Antes de realizar las mediciones, analizo el código de las funciones y planteo las siguientes predicciones:

- **totalVendido:** considero que por cada venta se realiza una operación contada. Si la cantidad de ventas aumenta 10 veces, espero que las operaciones también aumenten 10 veces.
- **ventaMayor:** considero que se realizan dos operaciones contadas por cada venta. Si la cantidad de ventas aumenta 10 veces, espero que las operaciones también aumenten 10 veces.
- **totalPorCiudad:** considero que se recorre una vez cada venta. Si la cantidad de ventas aumenta 10 veces, espero que las operaciones también aumenten 10 veces.
- **primeraVenta:** espero que siempre realice una cantidad constante de operaciones, independientemente del tamaño del arreglo.

Por lo tanto, predigo que las tres primeras funciones tendrán complejidad O(n), mientras que primeraVenta tendrá complejidad O(1).


## Comparación de predicciones y resultados

Después de ejecutar las mediciones con 100, 1.000, 10.000 y 100.000 ventas, comparo los resultados obtenidos con mis predicciones iniciales.

| Función | Operaciones con 100 ventas | Operaciones con 1.000 ventas | Complejidad |
|---|---:|---:|---|
| totalVendido | 100 | 1.000 | O(n) |
| ventaMayor | 200 | 2.000 | O(n) |
| totalPorCiudad | 100 | 1.000 | O(n) |
| primeraVenta | 1 | 1 | O(1) |

**Análisis de los resultados:**

- **totalVendido:** recorre todas las ventas y realiza una operación contada por cada una. Por eso, al multiplicar por 10 la cantidad de ventas, también se multiplican por 10 las operaciones. Su complejidad es O(n).

- **ventaMayor:** también recorre todas las ventas, pero registra dos operaciones por cada una. Aunque realiza el doble de operaciones, el crecimiento sigue siendo proporcional a n. Su complejidad es O(n), porque las constantes se ignoran en Big O.

- **totalPorCiudad:** recorre todas las ventas para acumular los valores por ciudad. Su complejidad es O(n).

- **primeraVenta:** accede directamente a la primera posición del arreglo, sin recorrerlo. Siempre registra una operación, por lo que su complejidad es O(1).

**Conclusión:**

Los resultados coincidieron con mis predicciones. Compruebo que las funciones que recorren todas las ventas tienen complejidad O(n), mientras que acceder directamente a la primera posición tiene complejidad O(1). También entiendo que realizar el doble de operaciones no significa tener una complejidad diferente, porque Big O describe cómo crece el trabajo y no su cantidad exacta.


## MiniReto 6 - Traza de clientes recurrentes

Para analizar la función utilicé un arreglo de cinco ventas con los clientes C01, C02, C01, C03 y C02.

La función realizó las siguientes comparaciones:

- Primera venta: 4 comparaciones.
- Segunda venta: 3 comparaciones.
- Tercera venta: 2 comparaciones.
- Cuarta venta: 1 comparación.
- Quinta venta: 0 comparaciones.

En total realizó 10 comparaciones.

Al analizar el comportamiento, identifico que la cantidad de comparaciones sigue este patrón:

4 + 3 + 2 + 1 = 10.

Generalizando, para n ventas la cantidad de comparaciones es n(n-1)/2. Por lo tanto, la complejidad de los ciclos anidados es O(n²).


## Medición del tiempo de ejecución

Realicé mediciones con diferentes cantidades de ventas utilizando console.time() y console.timeEnd().

| Ventas | Tiempo de ejecución |
|---:|---:|
| 1.000 | 4,941 ms |
| 2.000 | 12,261 ms |
| 4.000 | 42,315 ms |
| 8.000 | 186,091 ms |
| 16.000 | 805,009 ms |

Al comparar los resultados, observo que cuando duplico la cantidad de ventas, el tiempo de ejecución tiende a multiplicarse aproximadamente por cuatro.

Esto coincide con el comportamiento de una función O(n²), porque los ciclos anidados realizan cada vez más comparaciones a medida que aumenta el número de ventas.

Las pequeñas diferencias entre los tiempos son normales porque la medición depende de las condiciones de ejecución del computador.

### Comprobación de las estimaciones

Ejecuté la función con 100.000 ventas y obtuve un tiempo real de 38,427 segundos.

Mi estimación inicial era de 31,45 segundos. La diferencia fue de aproximadamente 6,98 segundos.

Utilizando ahora el tiempo real como referencia, proyecto el comportamiento para un millón de ventas:

38,427 × 100 = 3.842,7 segundos.

Esto equivale aproximadamente a 64 minutos.

Decidí no ejecutar la prueba con un millón de ventas porque el tiempo estimado supera los dos minutos. La proyección permite comprender que la función puede tardar demasiado cuando trabaja con historiales grandes.

## Costo oculto de includes()

Identifiqué que la función también utiliza includes() para comprobar si un cliente ya fue agregado al arreglo de recurrentes.

Esta operación busca un elemento dentro de un arreglo y puede recorrer sus posiciones hasta encontrarlo.

El problema es que includes() se encuentra dentro de los ciclos anidados. Por eso, además de las comparaciones entre ventas, se realizan búsquedas adicionales.

En el peor caso, estas búsquedas pueden agregar otro factor de crecimiento y elevar la complejidad teórica hasta O(n³).

Esto demuestra que no solamente debo observar cuántos ciclos tiene una función, sino también analizar las operaciones que se encuentran dentro de ellos.

## Conclusión para la gerente

El reporte de clientes recurrentes funciona correctamente, pero tarda cada vez más cuando aumenta la cantidad de ventas.

Esto sucede porque el sistema compara las ventas entre sí para identificar qué clientes han comprado más de una vez. Cuando hay muchos registros, la cantidad de comparaciones crece considerablemente.

En nuestras pruebas, con 100.000 ventas el reporte tardó aproximadamente 38 segundos. Para un millón de ventas estimamos que podría tardar alrededor de 64 minutos.

Por esta razón, recomiendo mejorar la forma en que el sistema identifica a los clientes recurrentes antes de utilizarlo con historiales grandes. Así podremos obtener los resultados en menos tiempo y ofrecer una herramienta más eficiente para la gerente.