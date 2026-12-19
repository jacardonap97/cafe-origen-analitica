# Informe de rendimiento — Café Origen v1.0

## 1. Revisión de las funciones

Para revisar el rendimiento del programa, generé 10.000 ventas y medí cuánto tardaba cada función en hacer su trabajo.

Los tiempos pueden cambiar un poco dependiendo del computador, por eso los resultados sirven como una referencia.

| Función | ¿Qué hace? | Complejidad temporal | Complejidad espacial | ¿Por qué? | Tiempo con 10.000 ventas |
|---|---|---|---|---|---:|
| `valorVenta` | Calcula cuánto vale una venta. | O(1) | O(1) | Solo multiplica la cantidad por el precio. | No se midió por separado. |
| `totalVendido` | Suma el valor de todas las ventas. | O(n) | O(1) | Tiene que revisar todas las ventas una vez. | 5,610 ms |
| `unidadesVendidas` | Suma todas las unidades vendidas. | O(n) | O(1) | Recorre todas las ventas para sumar las cantidades. | 2,915 ms |
| `ventaMayor` | Busca cuál fue la venta de mayor valor. | O(n) | O(1) | Compara las ventas para encontrar la más grande. | 3,500 ms |
| `ticketPromedio` | Calcula el promedio de las ventas. | O(n) | O(1) | Recorre las ventas y va sumando sus valores. | 5,274 ms |
| `ventasPorCiudad` | Suma las ventas de una ciudad. | O(n) | O(1) | Revisa todas las ventas y mira cuáles pertenecen a esa ciudad. | 13,567 ms |
| `totalVendidoM` | Calcula el total usando `map` y `reduce`. | O(n) | O(n) | Primero crea otro arreglo con los valores de las ventas y después los suma. | 1,414 ms |
| `unidadesVendidasM` | Suma las unidades usando `map` y `reduce`. | O(n) | O(n) | Crea un arreglo nuevo con las cantidades y luego las suma. | 1,968 ms |
| `ventasPorCiudadM` | Suma las ventas de una ciudad usando métodos de arreglos. | O(n) | O(n) | Filtra las ventas de esa ciudad y crea otro arreglo para calcular el total. | 4,760 ms |
| `totalPorCiudad` | Suma cuánto se vendió en cada ciudad. | O(n) | O(d) | Recorre las ventas y guarda un total para cada ciudad. | 12,548 ms |
| `ventasDelDia` | Muestra el resumen de las ventas de un día. | O(n) | O(n) | Primero busca las ventas de esa fecha y después hace los cálculos. | 10,447 ms |
| `unidadesPorProducto` | Suma cuántas unidades se vendieron de cada producto. | O(n) | O(p) | Recorre las ventas y va guardando las cantidades por producto. | 5,551 ms |
| `topProductosPorValor` | Muestra los productos que más dinero vendieron. | O(n + p log p) | O(p) | Suma las ventas de cada producto y después los ordena de mayor a menor. | 12,701 ms |
| `totalCiudadCadena` | Calcula el total vendido en una ciudad usando varios métodos de arreglos. | O(n) | O(n) | Va creando arreglos con `map` y `filter` antes de sumar los resultados. | 4,213 ms |
| `totalCiudadUnaPasada` | Calcula el total vendido en una ciudad recorriendo las ventas una sola vez. | O(n) | O(1) | Va revisando las ventas y suma solamente las que corresponden a esa ciudad. | 6,538 ms |
| `clientesRecurrentes` | Busca cuáles clientes han comprado más de una vez. | O(n³) en el peor caso | O(n) | Compara las ventas entre sí y también revisa si el cliente ya está en la lista. | 1.062,091 ms |

En esta tabla, `n` representa la cantidad de ventas, `d` la cantidad de ciudades diferentes y `p` la cantidad de productos diferentes.

### Conteo de operaciones

También utilicé unas funciones que cuentan las operaciones que realizan. Con 10.000 ventas obtuve estos resultados:

| Función | Operaciones |
|---|---:|
| `totalVendido` | 10.000 |
| `ventaMayor` | 20.000 |
| `totalPorCiudad` | 10.000 |
| `primeraVenta` | 1 |

Esto ayuda a entender que algunas funciones necesitan revisar todas las ventas, mientras que otras pueden resolver su trabajo con muy pocas operaciones.

## 2. ¿Qué pasaría con 1.000.000 de ventas?

Para tener una idea de cuánto podrían tardar las funciones con un millón de ventas, hice una proyección tomando como referencia los tiempos de las 10.000 ventas.

En las funciones que tienen complejidad O(n), multipliqué el tiempo por 100, porque un millón es 100 veces más que 10.000.

| Función | Tiempo con 10.000 ventas | Tiempo aproximado con 1.000.000 |
|---|---:|---:|
| `totalVendido` | 5,610 ms | 561 ms |
| `unidadesVendidas` | 2,915 ms | 291,5 ms |
| `ventaMayor` | 3,500 ms | 350 ms |
| `ticketPromedio` | 5,274 ms | 527,4 ms |
| `ventasPorCiudad` | 13,567 ms | 1.356,7 ms |
| `totalVendidoM` | 1,414 ms | 141,4 ms |
| `unidadesVendidasM` | 1,968 ms | 196,8 ms |
| `ventasPorCiudadM` | 4,760 ms | 476 ms |
| `totalPorCiudad` | 12,548 ms | 1.254,8 ms |
| `ventasDelDia` | 10,447 ms | 1.044,7 ms |
| `unidadesPorProducto` | 5,551 ms | 555,1 ms |
| `topProductosPorValor` | 12,701 ms | 1.270,1 ms |
| `totalCiudadCadena` | 4,213 ms | 421,3 ms |
| `totalCiudadUnaPasada` | 6,538 ms | 653,8 ms |

Estos tiempos son aproximados. No significa que el programa vaya a tardar exactamente eso, porque también depende del computador y de la cantidad de datos que tenga que manejar.

### Caso especial: clientes recurrentes

Esta función necesita una revisión aparte porque tiene dos ciclos dentro de uno y utiliza `includes` para revisar si un cliente ya fue agregado.

En una prueba anterior con 100.000 ventas tardó aproximadamente 38,427 segundos.

Si el tiempo siguiera creciendo de forma parecida a lo que se observó en esa prueba, al llegar a un millón de ventas podría tardar cerca de 3.842,7 segundos, es decir, unos 64 minutos.

Sin embargo, esta cifra es solo una estimación. En el peor caso, su crecimiento puede ser mucho mayor debido a la forma en que está programada la función.

## 3. Riesgos que encontré

Ordené los riesgos desde el que considero más importante hasta el que considero menos preocupante:

1. **Clientes recurrentes:** es el que más me preocupa porque fue el que más tardó en las pruebas. Además, tiene varios ciclos y puede tardar mucho más cuando aumenta la cantidad de ventas.
2. **Funciones que crean arreglos nuevos:** algunas funciones utilizan `map` y `filter`. Aunque funcionan bien, crean arreglos adicionales y eso puede consumir más memoria cuando hay muchos datos.
3. **Top productos por valor:** esta función tiene que organizar los productos de mayor a menor después de calcular sus totales. Si hay muchos productos diferentes, ese ordenamiento puede tomar más tiempo.
4. **Funciones que recorren las ventas una vez:** estas funciones necesitan revisar todos los registros, pero no crean muchos datos adicionales. Por eso considero que su riesgo es menor.
5. **Valor de una venta:** es la función más sencilla porque solamente realiza una multiplicación.

## 4. ¿Cómo mejoraría la función de clientes recurrentes?

La función que primero intentaría mejorar es `clientesRecurrentes`.

Actualmente compara una venta con las demás para encontrar clientes repetidos. Después utiliza `includes` para revisar si ese cliente ya está guardado en la lista.

Creo que se podría mejorar utilizando un `Set` o un `Map`. Estas estructuras permiten guardar y consultar clientes sin tener que recorrer toda una lista cada vez.

Por ejemplo, se podría recorrer la lista de ventas una sola vez e ir guardando los clientes que ya aparecieron. Si un cliente aparece otra vez, se marca como recurrente.

De esta manera se evitarían tantas comparaciones y la función podría trabajar mucho más rápido cuando tenga una cantidad grande de ventas.

Por ahora solamente dejo planteada esta mejora, ya que en esta actividad el objetivo es analizar el rendimiento y proponer una solución, no cambiar todavía la función.



## MiniReto 9 — Comparación de clientes recurrentes

### Mediciones

| Cantidad de ventas | Algoritmo original | Set | Map |
|---:|---:|---:|---:|
| 1.000 | 22.135 ms | 1.394 ms | 1.306 ms |
| 10.000 | 1.037,199 ms | 2.930 ms | 9.079 ms |
| 100.000 | No medida | 92.435 ms | 51.067 ms |

Los tiempos corresponden a una ejecución y pueden variar según el equipo y las condiciones de ejecución.

### Comparación de complejidad

| Versión | Tiempo promedio | Memoria adicional |
|---|---|---|
| Original | Hasta O(n³) en el peor caso | Hasta O(n) |
| Set | O(n) | O(n) |
| Map | O(n) | O(n) |

### Conclusión

Set y Map reducen considerablemente el tiempo de búsqueda de clientes recurrentes. Ambas estructuras permiten resolver el problema en tiempo promedio lineal, a cambio de utilizar memoria adicional.

En las pruebas, Set obtuvo un mejor tiempo con 10.000 ventas, mientras que Map fue más rápido con 100.000. Una sola medición no permite afirmar que una estructura sea siempre superior a la otra.

## 5. Comparación final: versión v0.1 y versión v1.0

En la versión v0.1 el sistema permitía consultar los indicadores básicos de las ventas. En la versión v1.0 se incorporaron nuevos análisis para conocer mejor el comportamiento de los clientes, los productos y las ventas.

Para comparar ambas versiones se generaron conjuntos de 10.000 y 100.000 ventas. Se utilizó el mismo conjunto de datos para las dos versiones en cada prueba.

Se realizó un calentamiento inicial y después cinco mediciones, alternando el orden de ejecución. Para comparar los resultados se utilizó la mediana de los tiempos obtenidos.

### Mediciones

| Cantidad de ventas | Reporte v0.1 | Reporte v1.0 |
|---:|---:|---:|
| 10.000 | 5,340 ms | 8,935 ms |
| 100.000 | 42,783 ms | 102,940 ms |

Los tiempos corresponden a una ejecución en el equipo utilizado y pueden variar dependiendo del computador y de las condiciones de ejecución.

### Interpretación de los resultados

La versión v1.0 tarda más porque realiza todas las operaciones del reporte anterior y además incorpora cinco análisis adicionales:

- Clientes recurrentes.
- Producto estrella por ciudad.
- Cliente único para cupón.
- Combo de regalo.
- Mejor semana de ventas.

Por esta razón, el tiempo total aumenta. Esto no significa que las nuevas técnicas sean menos eficientes, sino que el programa realiza más trabajo y entrega más información.

La comparación permite observar el costo de ampliar las funcionalidades del sistema al trabajar con conjuntos de datos más grandes.

### Complejidad de los algoritmos incorporados

| Función o algoritmo | Complejidad temporal | Complejidad espacial | Explicación |
|---|---|---|---|
| `clientesRecurrentesSet` | O(n) promedio | O(c) | Recorre las ventas y utiliza un Set para identificar clientes repetidos. |
| `comprasPorCliente` | O(n) promedio | O(c) | Cuenta las compras de cada cliente utilizando un Map. |
| `clientesRecurrentesMap` | O(n) promedio | O(c) | Utiliza el Map de compras para encontrar clientes con más de una compra. |
| `buscarComboBruta` | O(p²) | O(1) | Compara las posibles parejas de productos. |
| `buscarComboMap` | O(p) promedio | O(p) | Utiliza un Map para buscar el precio complementario. |
| `productoEstrellaPorCiudad` | O(n) promedio | O(c × p) | Agrupa las ventas por ciudad y producto utilizando Maps. |
| `primerClienteUnico` | O(n) promedio | O(c) | Cuenta las compras de cada cliente y después busca el primero que aparece una sola vez. |
| `mejorSemanaBruta` | O(d × k) | O(1) | Calcula nuevamente la suma de cada grupo de días. |
| `mejorSemana` | O(d) | O(1) | Utiliza una ventana deslizante para reutilizar la suma anterior. |
| `parMasCercano` | O(p log p) | O(p) | Ordena una copia del catálogo y utiliza dos punteros para buscar la mejor combinación. |

En esta tabla:

- `n` representa la cantidad de ventas.
- `c` representa la cantidad de clientes diferentes.
- `p` representa la cantidad de productos.
- `d` representa la cantidad de días.
- `k` representa la cantidad de días que debe tener la ventana.

Las complejidades de Set y Map corresponden a sus operaciones promedio de consulta e inserción.

### Conclusión final

Durante el desarrollo de Café Origen se pasó de un sistema de análisis básico a un reporte que incorpora diferentes técnicas para procesar información.

Las pruebas permitieron comprobar que las estructuras Set y Map facilitan la búsqueda de clientes, mientras que la ventana deslizante y los dos punteros reducen operaciones innecesarias en problemas específicos.

También se comprobó que mejorar un algoritmo no significa necesariamente que el reporte completo tarde menos, especialmente cuando se agregan nuevas funcionalidades.

La versión 1.0 reúne los análisis desarrollados durante la actividad y permite ejecutarlos con los datos originales o con conjuntos de ventas generados para probar su comportamiento.
