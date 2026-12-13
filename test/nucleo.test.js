// Pruebas del nucleo. Se ejecutan con: npm test
const { test } = require("node:test");
const assert = require("node:assert");
const { crearCalculadora, operar } = require("../src/nucleo.js");

// Escribe una secuencia de teclas, por ejemplo "2 + 3 ="
function teclear(calc, secuencia) {
  secuencia.split(" ").forEach(function (t) {
    if (/^[0-9]$/.test(t)) calc.digito(t);
    else if (t === ".") calc.punto();
    else if (t === "=") calc.igual();
    else if (t === "√") calc.raiz();
    else if (t === "C") calc.limpiar();
    else calc.elegirOperador(t);
  });
}

function resultado(secuencia) {
  const calc = crearCalculadora();
  teclear(calc, secuencia);
  return calc.pantalla();
}

test("operar: las cinco operaciones", () => {
  assert.strictEqual(operar(2, 3, "+"), 5);
  assert.strictEqual(operar(9, 4, "-"), 5);
  assert.strictEqual(operar(6, 7, "*"), 42);
  assert.strictEqual(operar(8, 4, "/"), 2);
  assert.strictEqual(operar(2, 3, "^"), 8);
});

test("suma, resta, multiplicacion y division", () => {
  assert.strictEqual(resultado("2 + 3 ="), "5");
  assert.strictEqual(resultado("9 - 4 ="), "5");
  assert.strictEqual(resultado("6 * 7 ="), "42");
  assert.strictEqual(resultado("8 / 4 ="), "2");
});

test("potencia y raiz (HU-01)", () => {
  assert.strictEqual(resultado("2 ^ 3 ="), "8");
  assert.strictEqual(resultado("9 √"), "3");
});

test("division por cero muestra mensaje (HU-02)", () => {
  assert.strictEqual(resultado("5 / 0 ="), "División por cero");
});

test("raiz de un negativo muestra mensaje (HU-02)", () => {
  assert.strictEqual(resultado("5 - 9 = √"), "Raíz no válida");
});

test("se puede seguir calculando despues de un error (HU-02)", () => {
  assert.strictEqual(resultado("5 / 0 = 2 + 2 ="), "4");
});

test("historial guarda la operacion (HU-03)", () => {
  const calc = crearCalculadora();
  teclear(calc, "2 + 3 =");
  assert.deepStrictEqual(calc.historial(), ["2 + 3 = 5"]);
});

test("historial guarda maximo 10 y la mas reciente va primero (HU-03)", () => {
  const calc = crearCalculadora();
  for (let i = 1; i <= 12; i++) teclear(calc, "C " + (i % 10) + " + 1 =");
  assert.strictEqual(calc.historial().length, 10);
  assert.strictEqual(calc.historial()[0], "2 + 1 = 3");
});

test("borrar historial lo deja vacio (HU-03)", () => {
  const calc = crearCalculadora();
  teclear(calc, "2 + 3 =");
  calc.borrarHistorial();
  assert.deepStrictEqual(calc.historial(), []);
});

test("no acepta dos puntos decimales (HU-05)", () => {
  assert.strictEqual(resultado("1 . 2 . 3"), "1.23");
});

test("no acepta mas de 12 caracteres (HU-05)", () => {
  assert.strictEqual(resultado("1 2 3 4 5 6 7 8 9 0 1 2 3 4"), "123456789012");
});

test("operaciones encadenadas", () => {
  assert.strictEqual(resultado("2 + 3 + 4 ="), "9");
});

test("el boton C reinicia todo", () => {
  assert.strictEqual(resultado("5 + 3 C"), "0");
});

// Comportamiento heredado de la version 1.1.0 que se conserva a proposito.
// La reingenieria no cambia lo que hace el programa; este caso queda
// registrado como candidato a una futura correccion.
test("limitacion conocida: 0.1 + 0.2 no se redondea", () => {
  assert.strictEqual(resultado("0 . 1 + 0 . 2 ="), "0.30000000000000004");
});
