// Interfaz: conecta el DOM con el nucleo de la calculadora.
(function () {
  const calc = CalculadoraNucleo.crearCalculadora();

  const pantalla = document.getElementById("pantalla");
  const listaHistorial = document.getElementById("lista-historial");

  function dibujar() {
    pantalla.value = calc.pantalla();
    listaHistorial.innerHTML = "";
    calc.historial().forEach(function (texto) {
      const li = document.createElement("li");
      li.textContent = texto;
      listaHistorial.appendChild(li);
    });
  }

  document.querySelector(".teclas").addEventListener("click", function (e) {
    const boton = e.target.closest("button");
    if (!boton) return;
    const tipo = boton.dataset.tipo;
    const valor = boton.dataset.valor;

    if (tipo === "digito") calc.digito(valor);
    else if (tipo === "punto") calc.punto();
    else if (tipo === "operador") calc.elegirOperador(valor);
    else if (tipo === "igual") calc.igual();
    else if (tipo === "raiz") calc.raiz();
    else if (tipo === "limpiar") calc.limpiar();
    dibujar();
  });

  document.getElementById("borrar-historial").addEventListener("click", function () {
    calc.borrarHistorial();
    dibujar();
  });

  dibujar();
})();
