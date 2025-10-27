document.getElementById("heart").addEventListener("click", function () {
  const confession = document.getElementById("confession");
  const music = document.getElementById("background-music");
  const elements = confession.querySelectorAll("h1, p");

  // Alternar visibilidad y música
  if (confession.classList.contains("show")) {
    confession.classList.remove("show");
    elements.forEach((el) => {
      el.textContent = ""; // Limpiar texto al ocultar
      el.classList.remove("typing");
    });
    music.pause(); // Pausar la música
    music.currentTime = 0; // Resetear la música
  } else {
    confession.classList.add("show");
    music.play().catch((error) => {
      console.log("Error al reproducir la música:", error);
    }); // Reproducir la música
    escribirTexto(elements);
  }
});

function escribirTexto(elements) {
  let indiceElemento = 0;
  let indiceCaracter = 0;
  let elementoActual = elements[indiceElemento];
  let texto = elementoActual.getAttribute("data-text");

  function escribir() {
    if (indiceElemento < elements.length) {
      if (indiceCaracter < texto.length) {
        // Agregar clase typing al elemento actual
        if (!elementoActual.classList.contains("typing")) {
          elementoActual.classList.add("typing");
        }
        // Agregar un carácter
        elementoActual.textContent += texto.charAt(indiceCaracter);
        indiceCaracter++;
        setTimeout(escribir, 10); // Velocidad de escritura (10ms por carácter)
      } else {
        // Quitar clase typing del elemento actual
        elementoActual.classList.remove("typing");
        // Pasar al siguiente elemento
        indiceElemento++;
        if (indiceElemento < elements.length) {
          elementoActual = elements[indiceElemento];
          texto = elementoActual.getAttribute("data-text");
          indiceCaracter = 0;
          setTimeout(escribir, 200); // Pausa entre elementos
        }
      }
    }
  }

  // Limpiar todo el texto antes de empezar
  elements.forEach((el) => (el.textContent = ""));
  escribir();
}
