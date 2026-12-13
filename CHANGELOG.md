# Registro de cambios

## v2.0.0
- Reingeniería: la lógica se separa de la interfaz (`src/nucleo.js` y `src/ui.js`).
- Se elimina `app.js`, que quedó reemplazado.
- Se agregan pruebas automáticas (`npm test`).
- El comportamiento de la calculadora no cambia.

## v1.1.0
- HU-01 (perfectivo): se agregan potencia y raíz cuadrada.
- HU-02 (correctivo): se corrige el resultado Infinity/NaN con mensajes claros de error.
- HU-03 (perfectivo): se agrega el historial de las últimas 10 operaciones.
- HU-04 (adaptativo): diseño responsive y modo oscuro automático.
- HU-05 (preventivo): se validan entradas (punto doble y longitud máxima).

## v1.0.0
- Versión inicial: suma, resta, multiplicación, división, decimales y botón C.
