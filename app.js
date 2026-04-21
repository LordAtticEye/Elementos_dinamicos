// Mostrar / ocultar
const btn = document.getElementById("btn");
const texto = document.getElementById("texto");

btn.addEventListener("click", () => {
  texto.classList.toggle("oculto");
});

// Mouse
const caja = document.querySelector(".caja");

caja.addEventListener("mouseover", () => {
  caja.style.background = "blue";
});

caja.addEventListener("mouseout", () => {
  caja.style.background = "red";
});

// Scroll
window.addEventListener("scroll", () => {
  const elemento = document.querySelector(".scroll-box");
  const posicion = elemento.getBoundingClientRect().top;

  if (posicion < window.innerHeight) {
    elemento.classList.add("visible");
  }
});

// Carrusel
let index = 0;
const imagenes = document.querySelectorAll(".carrusel img");

function mostrarImagen() {
  imagenes.forEach(img => img.style.display = "none");
  imagenes[index].style.display = "block";
}

function siguiente() {
  index = (index + 1) % imagenes.length;
  mostrarImagen();
}

mostrarImagen();
setInterval(siguiente, 3000);