# Historias de usuario - Calculadora web

Cada historia se relaciona con un tipo de mantenimiento de software
(correctivo, perfectivo, adaptativo o preventivo).

ID - Historia - Mantenimiento - Rama 
HU-01 - Potencia y raíz cuadrada - Perfectivo - `feature/HU-01-potencia-raiz`
HU-02 - Mensajes de error claros - Correctivo - `feature/HU-02-mensajes-error`
HU-03 - Historial de operaciones - Perfectivo - `feature/HU-03-historial`
HU-04 - Diseño responsive y modo oscuro - Adaptativo - `feature/HU-04-responsive`
HU-05 - Validación de entradas - Preventivo - `feature/HU-05-validaciones`

## HU-01: Potencia y raíz cuadrada

Como usuario quiero calcular potencias y raíces cuadradas para resolver
operaciones que hoy no puedo hacer con las cuatro básicas.

Criterios de aceptación:
- Existe una tecla `xʸ` y `2^3` da `8`.
- Existe una tecla `√` y `√9` da `3`.

## HU-02: Mensajes de error claros

Como usuario quiero que la calculadora me avise cuando una operación no es
válida para no ver resultados como `Infinity` o `NaN`.

Criterios de aceptación:
- `5 ÷ 0` muestra "División por cero".
- `√` de un número negativo muestra "Raíz no válida".
- Después del error se puede seguir calculando.

## HU-03: Historial de operaciones

Como usuario quiero ver las últimas operaciones que hice para revisar o
repetir un cálculo sin volver a escribirlo.

Criterios de aceptación:
- Se muestran las últimas 10 operaciones, la más reciente arriba.
- Hay un botón para borrar el historial.

## HU-04: Diseño responsive y modo oscuro

Como usuario quiero usar la calculadora en el celular y con el tema oscuro de
mi dispositivo para trabajar cómodo en cualquier pantalla.

Criterios de aceptación:
- En pantallas de hasta 480 px la calculadora ocupa todo el ancho.
- Si el dispositivo usa tema oscuro, la calculadora cambia sus colores.

## HU-05: Validación de entradas

Como usuario quiero que la calculadora ignore entradas inválidas para evitar
números mal formados.

Criterios de aceptación:
- No permite escribir dos puntos decimales en el mismo número.
- No permite escribir más de 12 caracteres en un número.
