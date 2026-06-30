// Carta
const regalo = document.querySelector(".regalo");
const regalos = document.querySelector(".regalos");
const modalCarta = document.getElementById("modalCarta");

if (regalo && regalos && modalCarta) {
  regalo.addEventListener("click", () => {
    modalCarta.classList.add("activo");
  });

  regalos.addEventListener("click", () => {
    modalCarta.classList.add("activo");
  });

  modalCarta.addEventListener("click", () => {
    modalCarta.classList.remove("activo");
  });
} else {
  console.warn("Sorpresa.js: elementos de la carta no encontrados en el DOM.");
}

// Todo Oscuro + Soplido + Canción
const overlay = document.querySelector(".overlay");
const soplido = document.getElementById("soplido");
const cancion = document.getElementById("cancion");
const llama = document.querySelector(".llama");
const inicioFlama = document.querySelector(".inicio-flama");
const fondoYoshi = document.querySelector(".fondo-yoshi");

document.body.classList.add("inicio");

if (overlay && soplido && cancion && llama && inicioFlama && fondoYoshi) {
  inicioFlama.addEventListener("click", () => {
    soplido.currentTime = 0;
    soplido.play();

    llama.style.animation = "apagar 0.5s forwards"; // forwards -> Ultimo frame (to)

    setTimeout(() => {
      cancion.currentTime = 0;
      cancion.play();
      overlay.classList.add("hidden");
      document.documentElement.classList.add("fondo-yoshi-activo");
      document.body.classList.add("fondo-yoshi-activo");
      document.body.classList.remove("inicio");
      fondoYoshi.classList.add("activo");
      inicioFlama.classList.add("hidden");
    }, 1000);
  });
} else {
  console.warn("Sorpresa.js: elementos de la animación no encontrados en el DOM.");
}
