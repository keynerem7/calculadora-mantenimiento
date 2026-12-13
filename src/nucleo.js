// Nucleo de la calculadora: solo logica, sin tocar el DOM.
// Se puede usar en el navegador (CalculadoraNucleo) y en Node (require).
(function (raiz) {
  const MAX_CARACTERES = 12;
  const MAX_HISTORIAL = 10;
  const SIMBOLOS = { "+": "+", "-": "−", "*": "×", "/": "÷", "^": "^" };

  function operar(a, b, op) {
    switch (op) {
      case "+": return a + b;
      case "-": return a - b;
      case "*": return a * b;
      case "/": return a / b;
      case "^": return Math.pow(a, b);
    }
  }

  function crearCalculadora() {
    let actual = "0";
    let anterior = null;
    let operador = null;
    let reiniciar = false;
    let mensaje = null;
    const historial = [];

    function mostrar() {
      mensaje = null;
    }

    function fallar(texto) {
      actual = "0";
      anterior = null;
      operador = null;
      reiniciar = true;
      mensaje = texto;
    }

    function registrar(texto) {
      historial.unshift(texto);
      if (historial.length > MAX_HISTORIAL) historial.pop();
    }

    function digito(d) {
      if (actual === "0" || reiniciar) {
        actual = d;
        reiniciar = false;
      } else if (actual.length < MAX_CARACTERES) {
        actual += d;
      }
      mostrar();
    }

    function punto() {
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
        igual();
      }
      anterior = parseFloat(actual);
      operador = op;
      reiniciar = true;
    }

    function igual() {
      if (operador === null) return;
      const b = parseFloat(actual);
      if (operador === "/" && b === 0) {
        fallar("División por cero");
        return;
      }
      const resultado = operar(anterior, b, operador);
      registrar(anterior + " " + SIMBOLOS[operador] + " " + b + " = " + resultado);
      actual = String(resultado);
      operador = null;
      reiniciar = true;
      mostrar();
    }

    function raiz() {
      const n = parseFloat(actual);
      if (n < 0) {
        fallar("Raíz no válida");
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

    function borrarHistorial() {
      historial.length = 0;
    }

    return {
      digito,
      punto,
      elegirOperador,
      igual,
      raiz,
      limpiar,
      borrarHistorial,
      pantalla: function () { return mensaje !== null ? mensaje : actual; },
      historial: function () { return historial.slice(); },
    };
  }

  const api = { crearCalculadora, operar, MAX_CARACTERES, MAX_HISTORIAL };

  if (typeof module !== "undefined" && module.exports) {
    module.exports = api;
  } else {
    raiz.CalculadoraNucleo = api;
  }
})(typeof window !== "undefined" ? window : globalThis);
