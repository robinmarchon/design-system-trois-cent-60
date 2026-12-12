document.addEventListener("DOMContentLoaded", function () {
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");

  function toggleMenu() {
    const isOpen = burger.getAttribute("aria-expanded") === "true";

    burger.setAttribute("aria-expanded", String(!isOpen));
    burger.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
    burger.classList.toggle("is-active");
    menu.classList.toggle("is-active");
  }

  burger.addEventListener("click", toggleMenu);

  document.addEventListener("keydown", (event) => {
    const isOpen = burger.getAttribute("aria-expanded") === "true";
    if (event.key === "Escape" && isOpen) {
      toggleMenu();
      burger.focus();
    }
  });
});
