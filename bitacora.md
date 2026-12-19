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


## MiniReto 7 - Comparación de complejidad espacial

### Comparación de las funciones por ciudad

Probé ambas funciones con 10.000 ventas y obtuve el mismo resultado: 474867000.

La versión encadenada utiliza cuatro etapas: map, filter, map y reduce. Crea tres arreglos intermedios durante el proceso.

La versión de una pasada utiliza un solo ciclo for y no crea arreglos intermedios.

| Característica | Cadena | Una pasada |
|---|---|---|
| Etapas de procesamiento | 4 | 1 |
| Arreglos nuevos | 3 | 0 |
| Complejidad temporal | O(n) | O(n) |
| Complejidad espacial | O(n) | O(1) |

Aunque la primera versión realiza cuatro etapas de procesamiento, ambas tienen complejidad temporal O(n). Esto se debe a que en Big O se eliminan las constantes. Por ejemplo, O(4n) se simplifica a O(n).

La principal diferencia está en el uso de memoria: la versión encadenada necesita arreglos adicionales, mientras que la versión de una pasada utiliza solamente variables.

### Complejidad espacial de las funciones del motor

Identifiqué que las funciones que utilizan acumuladores y variables individuales tienen complejidad espacial O(1), porque no necesitan crear estructuras adicionales que crezcan con los datos.

Por otro lado, las funciones que utilizan map y filter pueden crear arreglos adicionales, por lo que su complejidad espacial es O(n).

También identifiqué dos casos importantes:

- totalPorCiudad utiliza un objeto para almacenar los acumulados de cada ciudad. Su complejidad espacial depende de la cantidad de ciudades diferentes.
- topProductosPorValor utiliza un objeto y varios arreglos para agrupar y ordenar los productos. Su complejidad espacial depende de la cantidad de productos diferentes.

En ambos casos, si la cantidad de ciudades o productos crece proporcionalmente al número de ventas, el espacio adicional puede expresarse como O(n).

### Clasificación individual de las funciones

| Función | Complejidad espacial | Justificación |
|---|---|---|
| valorVenta | O(1) | Realiza un cálculo sin crear estructuras adicionales. |
| totalVendido | O(1) | Utiliza un acumulador. |
| unidadesVendidas | O(1) | Utiliza un acumulador. |
| ventaMayor | O(1) | Conserva únicamente la venta mayor y su valor. |
| ticketPromedio | O(1) | Utiliza acumuladores y un contador. |
| ventasPorCiudad | O(1) | Recorre las ventas sin crear arreglos. |
| totalVendidoM | O(n) | map crea un arreglo nuevo. |
| unidadesVendidasM | O(n) | map crea un arreglo nuevo. |
| ventasPorCiudadM | O(n) | filter y map crean arreglos nuevos. |
| totalPorCiudad | O(d) | Crea un objeto con los totales por ciudad. |
| ventasDelDia | O(n) | filter crea un arreglo con las ventas del día. |
| unidadesPorProducto | O(p) | Crea un objeto con los acumulados por producto. |
| topProductosPorValor | O(p) | Crea un objeto y arreglos para agrupar y ordenar productos. |
| totalCiudadCadena | O(n) | Crea tres arreglos intermedios. |
| totalCiudadUnaPasada | O(1) | Utiliza variables acumuladoras sin crear arreglos. |

Donde n representa la cantidad de ventas, d la cantidad de ciudades diferentes y p la cantidad de productos diferentes.

### Decisión final

Decidí conservar ambas implementaciones para poder comparar sus resultados y complejidad.

Sin embargo, recomiendo utilizar totalCiudadUnaPasada() en el motor del marketplace, porque obtiene el mismo resultado sin crear arreglos intermedios.

Aunque la versión encadenada es fácil de leer, la versión de una pasada consume menos memoria adicional. Esta diferencia es importante porque la plataforma funcionará en un servidor con memoria limitada.

Por lo tanto, priorizo la eficiencia espacial y elijo la versión de una pasada para el motor.


### Revisión del informe de rendimiento

**Observación recibida:**

El informe está bien organizado y se entiende qué hace cada función. Se recomienda revisar la función `clientesRecurrentes`, porque es la que más tarda y puede presentar problemas cuando aumenta la cantidad de ventas. También se debe tener en cuenta que los tiempos de la proyección son aproximados.

**Respuesta:**

Estoy de acuerdo con la observación. Por eso, en el informe señalé que `clientesRecurrentes` es la función que necesita mejorar primero. También aclaré que los tiempos calculados para un millón de ventas son aproximados y pueden variar dependiendo del computador y de los datos utilizados.



## MiniReto 9 — Optimización de clientes recurrentes

### Método de trabajo en 6 pasos

1. **Entender el problema:** hay que encontrar los clientes que realizaron más de una compra.
2. **Revisar ejemplos y casos:** probé los datos del Día 1 y 5.000 ventas generadas.
3. **Identificar la solución original:** el algoritmo comparaba las ventas entre sí y utilizaba `includes` para evitar clientes repetidos. En el peor caso, su complejidad puede llegar a O(n³).
4. **Buscar una mejora:** se utilizo `Set` para registrar clientes vistos y `Map` para contar las compras de cada cliente.
5. **Implementar:** se creo `src/optimizadas.js` con las funciones `clientesRecurrentesSet`, `comprasPorCliente` y `clientesRecurrentesMap`.
6. **Probar y medir:** comparé los resultados de las tres versiones y medimos sus tiempos con 1.000, 10.000 y 100.000 ventas.

### Resultados y aprendizaje

Las tres versiones encontraron los mismos clientes recurrentes tanto en los datos del Día 1 como en las 5.000 ventas generadas.

Las versiones con Set y Map tienen un tiempo promedio O(n), mientras que el algoritmo original puede llegar a O(n³) en el peor caso.

La optimización utiliza memoria adicional O(n), porque Set y Map almacenan información de los clientes. Este es un intercambio conveniente: usamos más memoria para reducir considerablemente el tiempo de ejecución.

No siempre gana la misma estructura: en las mediciones Set fue más rápido con 10.000 ventas y Map con 100.000. Por eso, no concluimos que una sea siempre más rápida.



## MiniReto 10 — Catálogo inteligente

### Problemas resueltos

1. Búsqueda de dos productos que sumen un presupuesto.
2. Identificación del producto estrella por ciudad.
3. Búsqueda del primer cliente que realizó una sola compra.

### Soluciones implementadas

- `buscarComboBruta`: compara los productos mediante dos ciclos.
- `buscarComboMap`: utiliza un Map para encontrar el precio complementario.
- `productoEstrellaPorCiudad`: agrupa las ventas por ciudad y cuenta las unidades de cada producto.
- `primerClienteUnico`: cuenta las compras por cliente y luego busca el primero que aparece una sola vez.

### Pruebas realizadas

- Presupuesto de $87.000: encontró una combinación exacta.
- Presupuesto de $61.000: encontró una combinación exacta.
- Presupuesto de $84.000: devolvió null.
- Producto estrella: identificó el producto más vendido en cada ciudad.
- Ciudades con diferencias de mayúsculas y minúsculas: Medellín quedó agrupada correctamente.
- Primer cliente único: devolvió C04.
- Sin clientes únicos: devolvió null.

### Complejidad

| Función | Tiempo | Memoria adicional |
|---|---|---|
| buscarComboBruta | O(n²) | O(1) |
| buscarComboMap | O(n) promedio | O(n) |
| productoEstrellaPorCiudad | O(n) promedio | O(n) |
| primerClienteUnico | O(n) | O(c) |

### Aprendizaje

El uso de Map permite buscar información y contar elementos de manera más eficiente. También aprendí que es importante normalizar los datos para evitar que diferencias de escritura generen resultados duplicados.




## MiniReto 11 — Ventana deslizante y dos punteros

### 1. Problema de la mejor semana de ventas

La gerente necesita identificar qué grupo de 7 días consecutivos tuvo las mayores ventas.

Para resolverlo se implementaron dos funciones:

- `mejorSemanaBruta(dias, k)`: utiliza fuerza bruta. Recorre cada posible semana y vuelve a sumar todos sus días.
- `mejorSemana(dias, k)`: utiliza ventana deslizante. Calcula la primera semana y después actualiza la suma restando el día que sale y agregando el día que entra.

Se utilizaron los siguientes datos de ventas diarias, expresados en miles de pesos:

```javascript
[
    320, 410, 280, 390, 510, 620, 700,
    300, 290, 450, 480, 530, 610, 680,
    350, 330, 420, 470, 560, 640, 710,
    380, 360, 440, 500, 590, 650, 720,
    400, 370
]
```

#### Resultados con los 30 días

| Método | Día de inicio | Total |
|---|---:|---:|
| Fuerza bruta | 24 | 3.670 |
| Ventana deslizante | 24 | 3.670 |

Ambos métodos encontraron la misma semana: desde el día 24 hasta el día 30, con ventas totales de $3.670.000.

#### Primeros desplazamientos de la ventana

Para una ventana de 7 días:

| Ventana | Días incluidos | Total (miles) |
|---|---|---:|
| Inicial | 1 al 7 | 3.230 |
| Desplazamiento 1 | 2 al 8 | 3.210 |
| Desplazamiento 2 | 3 al 9 | 3.020 |
| Desplazamiento 3 | 4 al 10 | 2.940 |

En cada desplazamiento se resta el primer día de la ventana anterior y se suma el nuevo día que entra.

#### Prueba de rendimiento con 100.000 días

Se generaron 100.000 valores aleatorios y se comparó el tiempo de ejecución de ambas funciones.

| Método | Tiempo |
|---|---:|
| Fuerza bruta | 6.681 ms |
| Ventana deslizante | 5.882 ms |

Ambas funciones encontraron el mismo resultado en esta prueba: total de 6.505, comenzando en el día 89.298.

La ventana deslizante fue más rápida en esta ejecución.

#### Complejidad

- `mejorSemanaBruta`: O(n * k), porque vuelve a sumar los k días para cada ventana.
- `mejorSemana`: O(n), porque cada día se agrega y se retira una sola vez.
- Memoria adicional de ambas funciones: O(1).

Donde n representa la cantidad de días y k el tamaño de la ventana.

### 2. Problema del par de productos más cercano al presupuesto

Se implementó la función `parMasCercano(precios, presupuesto)` para encontrar dos productos cuyo precio total sea lo más cercano posible al presupuesto sin superarlo.

La solución utiliza la técnica de dos punteros:

1. Se crea una copia del catálogo.
2. Se ordenan los productos por precio de menor a mayor.
3. El puntero izquierdo comienza en el producto más barato.
4. El puntero derecho comienza en el producto más caro.
5. Si la suma supera el presupuesto, se mueve el puntero derecho hacia la izquierda.
6. Si la suma no supera el presupuesto, se guarda como posible mejor resultado y se mueve el puntero izquierdo hacia la derecha.

Se utiliza una copia del catálogo para evitar modificar el orden original de los productos.

#### Resultados de las pruebas

| Presupuesto | Productos encontrados | Total |
|---:|---|---:|
| $100.000 | Filtros de papel + Origen Huila 1 kg | $97.000 |
| $140.000 | Origen Sierra 500 g + Prensa francesa | $140.000 |
| $40.000 | No existe combinación | null |

Las tres pruebas tuvieron los resultados esperados. La función encontró una combinación exacta para $140.000 y devolvió `null` cuando no existía una combinación que cumpliera el presupuesto.

#### Traza de dos punteros para el presupuesto de $100.000

Primero se ordenaron los productos por precio:

| Posición | Producto | Precio |
|---:|---|---:|
| 0 | Filtros de papel x100 | $18.000 |
| 1 | Origen Nariño 250 g | $26.000 |
| 2 | Taza de cerámica | $35.000 |
| 3 | Origen Huila 500 g | $42.000 |
| 4 | Origen Sierra 500 g | $45.000 |
| 5 | Origen Huila 1 kg | $79.000 |
| 6 | Prensa francesa | $95.000 |
| 7 | Molino manual | $120.000 |

Se realizaron los siguientes movimientos:

| Izquierda | Derecha | Suma | Acción |
|---|---|---:|---|
| Filtros | Molino | $138.000 | Mover derecha |
| Filtros | Prensa francesa | $113.000 | Mover derecha |
| Filtros | Huila 1 kg | $97.000 | Guardar combinación y mover izquierda |
| Nariño | Huila 1 kg | $105.000 | Mover derecha |
| Nariño | Sierra | $71.000 | Mover izquierda |
| Taza | Sierra | $80.000 | Mover izquierda |
| Huila 500 g | Sierra | $87.000 | Mover izquierda |

La mejor combinación encontrada fue Filtros de papel x100 y Origen Huila 1 kg, con un total de $97.000.

#### Complejidad

- Ordenamiento: O(n log n).
- Búsqueda con dos punteros: O(n).
- Complejidad total: O(n log n).
- Memoria adicional: O(n), porque se crea una copia del catálogo.

### 3. Aprendizajes del minirreto

- La fuerza bruta permite resolver problemas de forma sencilla, pero puede repetir operaciones innecesarias.
- La ventana deslizante permite reutilizar resultados anteriores y reducir el trabajo.
- Los dos punteros permiten buscar combinaciones en una lista ordenada sin comparar todos los pares posibles.
- Es importante ordenar una copia de los datos cuando no queremos modificar el catálogo original.
- Las pruebas deben incluir resultados exactos, casos sin solución y conjuntos grandes de datos.
- Las mediciones de tiempo pueden variar entre ejecuciones y dependen del equipo y de los datos utilizados.

### 4. Conclusión

En este minirreto se implementaron dos técnicas de optimización: ventana deslizante y dos punteros.

Se compararon las soluciones optimizadas con métodos de fuerza bruta, se verificó que los resultados fueran equivalentes y se midió su rendimiento.

Estas técnicas permiten resolver problemas de análisis de ventas y búsqueda de productos utilizando menos operaciones y aprovechando mejor los datos.

# Cierre de la actividad — Lanzamiento v1.0

## MiniReto 12 — Integración del reporte final

### 1. Actualización del reporte

Se actualizó `src/reporte.js` para integrar los análisis desarrollados durante los minirretos anteriores.

El reporte final incluye:

- Resumen general de ventas.
- Ventas por ciudad.
- Unidades por producto.
- Top 3 productos por valor.
- Clientes recurrentes.
- Producto estrella por ciudad.
- Combo de regalo.
- Cliente para cupón.
- Mejor semana de ventas.
- Resumen de ventas por día.

También se incorporó `process.argv` para permitir que el usuario indique la cantidad de ventas que desea generar.

Cuando no se indica una cantidad, el programa utiliza los datos originales.

### 2. Pruebas del reporte

Se ejecutaron los siguientes comandos:

```bash
node --check src/optimizadas.js
node --check src/reporte.js
node src/reporte.js
node src/reporte.js 10000
node src/reporte.js 100000
```

Todos los comandos se ejecutaron correctamente.

También se verificó el comportamiento de una fecha sin ventas, obteniendo cero ventas y un ticket promedio de cero, sin producir `NaN`.

### 3. Medición del rendimiento

Se compararon las versiones v0.1 y v1.0 con 10.000 y 100.000 ventas.

Se realizaron cinco mediciones por versión, alternando el orden de ejecución y utilizando la mediana.

| Cantidad de ventas | v0.1 | v1.0 |
|---:|---:|---:|
| 10.000 | 5,340 ms | 8,935 ms |
| 100.000 | 42,783 ms | 102,940 ms |

La versión v1.0 realiza más operaciones porque incluye nuevos análisis. Por eso su tiempo total es mayor.

Los resultados y las complejidades de los algoritmos se documentaron en `RENDIMIENTO.md`.

### 4. Documentación

Se actualizó el README para explicar:

- El objetivo del proyecto.
- Las funcionalidades disponibles.
- Los requisitos para ejecutarlo.
- Los comandos de ejecución.
- La estructura de archivos.
- Las técnicas utilizadas.

También se actualizó el informe de rendimiento para incluir la comparación entre las dos versiones y las complejidades de los algoritmos incorporados.

### 5. Conclusión final

Con este minirreto se integraron los diferentes análisis desarrollados durante la actividad en un solo reporte.

El proyecto permitió aplicar conceptos de JavaScript y análisis de algoritmos, comparar diferentes soluciones y observar cómo cambia el rendimiento cuando aumenta la cantidad de datos.

La versión 1.0 queda preparada para analizar tanto los datos originales como conjuntos de ventas generados para realizar pruebas.
