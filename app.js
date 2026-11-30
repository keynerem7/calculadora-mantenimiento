// Calculadora web - version inicial
let actual = "0";
let anterior = null;
let operador = null;
let reiniciar = false;

const pantalla = document.getElementById("pantalla");
const listaHistorial = document.getElementById("lista-historial");
const historial = [];
const MAX_CARACTERES = 12;
const simbolos = { "+": "+", "-": "−", "*": "×", "/": "÷", "^": "^" };

function mostrar() {
  pantalla.value = actual;
}

function dibujarHistorial() {
  listaHistorial.innerHTML = "";
  historial.forEach(function (texto) {
    const li = document.createElement("li");
    li.textContent = texto;
    listaHistorial.appendChild(li);
  });
}

function registrar(texto) {
  historial.unshift(texto);
  if (historial.length > 10) historial.pop();
  dibujarHistorial();
}

function mostrarError(mensaje) {
  actual = "0";
  anterior = null;
  operador = null;
  reiniciar = true;
  pantalla.value = mensaje;
}

function agregarDigito(d) {
  if (actual === "0" || reiniciar) {
    actual = d;
    reiniciar = false;
  } else if (actual.length < MAX_CARACTERES) {
    actual += d;
  }
  mostrar();
}

function agregarPunto() {
  if (reiniciar) {
    actual = "0";
    reiniciar = false;
  }
  if (actual.includes(".")) return;
  actual += ".";
  mostrar();
}

function elegirOperador(op) {
  if (operador !== null && !reiniciar) {
    calcular();
  }
  anterior = parseFloat(actual);
  operador = op;
  reiniciar = true;
}

function operar(a, b, op) {
  switch (op) {
    case "+": return a + b;
    case "-": return a - b;
    case "*": return a * b;
    case "/": return a / b;
    case "^": return Math.pow(a, b);
  }
}

function calcular() {
  if (operador === null) return;
  const b = parseFloat(actual);
  if (operador === "/" && b === 0) {
    mostrarError("División por cero");
    return;
  }
  const resultado = operar(anterior, b, operador);
  registrar(anterior + " " + simbolos[operador] + " " + b + " = " + resultado);
  actual = String(resultado);
  operador = null;
  reiniciar = true;
  mostrar();
}

function raiz() {
  const n = parseFloat(actual);
  if (n < 0) {
    mostrarError("Raíz no válida");
    return;
  }
  actual = String(Math.sqrt(n));
  registrar("√" + n + " = " + actual);
  reiniciar = true;
  mostrar();
}

function limpiar() {
  actual = "0";
  anterior = null;
  operador = null;
  reiniciar = false;
  mostrar();
}

document.querySelector(".teclas").addEventListener("click", function (e) {
  const boton = e.target.closest("button");
  if (!boton) return;
  const tipo = boton.dataset.tipo;
  const valor = boton.dataset.valor;

  if (tipo === "digito") agregarDigito(valor);
  else if (tipo === "punto") agregarPunto();
  else if (tipo === "operador") elegirOperador(valor);
  else if (tipo === "igual") calcular();
  else if (tipo === "raiz") raiz();
  else if (tipo === "limpiar") limpiar();
});

document.getElementById("borrar-historial").addEventListener("click", function () {
  historial.length = 0;
  dibujarHistorial();
});
