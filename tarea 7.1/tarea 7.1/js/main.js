/* ===== main.js: interacciones de La Casona del Sabor ===== */
"use strict"; // Buena práctica: modo estricto

document.addEventListener("DOMContentLoaded", () => {
  iniciarCarrusel();
  iniciarPlatos();
  iniciarFormulario();
});

/* 1) Carrusel de imágenes (página de inicio) */
function iniciarCarrusel() {
  const carrusel = document.getElementById("carrusel");
  if (!carrusel) return;                       // solo existe en index.html
  const slides = carrusel.querySelectorAll(".diapositiva");
  const puntos = carrusel.querySelectorAll(".punto");
  let actual = 0, timer;

  function mostrar(i) {
    actual = (i + slides.length) % slides.length;   // vuelve al inicio/final
    slides.forEach((s, n) => s.classList.toggle("activa", n === actual));
    puntos.forEach((p, n) => p.classList.toggle("activo", n === actual));
  }
  function reiniciar() { clearInterval(timer); timer = setInterval(() => mostrar(actual + 1), 5000); }

  carrusel.querySelector(".izq").addEventListener("click", () => { mostrar(actual - 1); reiniciar(); });
  carrusel.querySelector(".der").addEventListener("click", () => { mostrar(actual + 1); reiniciar(); });
  puntos.forEach((p, n) => p.addEventListener("click", () => { mostrar(n); reiniciar(); }));
  mostrar(0); reiniciar();
}

/* 2) Resaltar platos con el ratón y mostrar detalles al hacer clic */
function iniciarPlatos() {
  const platos = document.querySelectorAll(".plato");
  const modalEl = document.getElementById("modalPlato");
  if (!platos.length || !modalEl) return;
  const modal = new bootstrap.Modal(modalEl);

  function abrir(p) {
    document.getElementById("modalTitulo").textContent = p.dataset.nombre;
    document.getElementById("modalDesc").textContent = p.dataset.desc;
    document.getElementById("modalPrecio").textContent = p.dataset.precio ? "Precio: " + p.dataset.precio : "";
    const img = document.getElementById("modalImg");
    img.src = p.dataset.img; img.alt = p.dataset.nombre;
    modal.show();
  }
  platos.forEach(p => {
    p.addEventListener("mouseenter", () => p.classList.add("resaltado"));
    p.addEventListener("mouseleave", () => p.classList.remove("resaltado"));
    p.addEventListener("focus", () => p.classList.add("resaltado"));   // accesibilidad con teclado
    p.addEventListener("blur", () => p.classList.remove("resaltado"));
    p.addEventListener("click", () => abrir(p));
    p.addEventListener("keydown", e => { if (e.key === "Enter") abrir(p); });
  });
}

/* 3) Validación de formularios en tiempo real */
function iniciarFormulario() {
  const form = document.getElementById("formulario");
  if (!form) return;
  const campos = form.querySelectorAll("[data-validar]");

  function validar(c) {
    const ok = c.checkValidity();                   // usa las reglas HTML5 (required, pattern, min...)
    c.classList.toggle("is-valid", ok);
    c.classList.toggle("is-invalid", !ok);
    return ok;
  }
  campos.forEach(c => c.addEventListener("input", () => validar(c)));
  campos.forEach(c => c.addEventListener("blur", () => validar(c)));

  form.addEventListener("submit", e => {
    e.preventDefault();
    const todoBien = Array.from(campos).map(validar).every(Boolean);
    const salida = document.getElementById("resultado");
    salida.className = "mt-3 alert " + (todoBien ? "alert-success" : "alert-danger");
    salida.textContent = todoBien ? "¡Gracias! Tu solicitud fue enviada correctamente."
                                  : "Revisa los campos marcados en rojo.";
    if (todoBien) { form.reset(); campos.forEach(c => c.classList.remove("is-valid")); }
  });
}
