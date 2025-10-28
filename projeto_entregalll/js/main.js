import { templates } from "./templates.js";
import { validarFormulario } from "./formValidation.js";

function navigateTo(route) {
  const app = document.querySelector("#app");
  const page = route.replace("/", "") || "home";
  app.innerHTML = templates[page] || templates.home;

  // Recarrega validação se estiver no cadastro
  if (page === "cadastro") validarFormulario();
}

// Controle dos links SPA
document.addEventListener("DOMContentLoaded", () => {
  navigateTo(window.location.pathname);

  document.querySelectorAll("a[data-link]").forEach((link) => {
    link.addEventListener("click", (e) => {
      e.preventDefault();
      const path = link.getAttribute("href");
      window.history.pushState({}, "", path);
      navigateTo(path);

      // Fecha menu em mobile ao clicar
      const nav = document.querySelector(".main-nav");
      if (nav.classList.contains("open")) {
        nav.classList.remove("open");
      }
    });
  });
});

// Voltar pelo botão do navegador
window.addEventListener("popstate", () => {
  navigateTo(window.location.pathname);
});

// Menu responsivo
window.toggleMenu = function () {
  const nav = document.querySelector(".main-nav");
  nav.classList.toggle("open");
};