

const hamburger = document.getElementById("hamburger");
const navMenu = document.getElementById("nav-menu");
const overlay = document.getElementById("overlay");

// Función para abrir/cerrar menú
function toggleMenu() {
    const isActive = navMenu.classList.toggle("active");
    hamburger.classList.toggle("active", isActive);
    overlay.classList.toggle("active", isActive);

    // Bloquear scroll cuando el menú esté abierto
    if (isActive) {
        document.body.style.overflow = "hidden";
    } else {
        document.body.style.overflow = "auto";
    }
}

// Abrir/cerrar con hamburguesa o overlay
hamburger.addEventListener("click", toggleMenu);
overlay.addEventListener("click", toggleMenu);

// Cerrar menú al hacer clic en un enlace
navMenu.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
        if (navMenu.classList.contains("active")) {
            toggleMenu();
        }
    });
});