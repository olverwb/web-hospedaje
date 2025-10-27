const menuBtn = document.getElementById("menu-movil");
const navbar = document.querySelector(".navbar");
const navLinks = document.querySelectorAll(".navbar a");

// Mostrar u ocultar el menú al presionar el ícono
menuBtn.addEventListener("click", () => {
  navbar.classList.toggle("active");
});

// Cerrar menú al hacer clic en un enlace
navLinks.forEach(link => {
  link.addEventListener("click", () => {
    navbar.classList.remove("active");
  });
});