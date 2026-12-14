document.addEventListener("DOMContentLoaded", function () {
  const burger = document.querySelector(".burger");
  const menu = document.querySelector(".menu");
  const searchToggle = document.querySelector(".search-toggle");
  const search = document.querySelector(".search");

  function toggleMenu() {
    const isOpen = burger.getAttribute("aria-expanded") === "true";

    burger.setAttribute("aria-expanded", String(!isOpen));
    burger.setAttribute("aria-label", isOpen ? "Ouvrir le menu" : "Fermer le menu");
    burger.classList.toggle("is-active");
    menu.classList.toggle("is-active");
  }

  function toggleSearch() {
    const isOpen = searchToggle.getAttribute("aria-expanded") === "true";

    searchToggle.setAttribute("aria-expanded", String(!isOpen));
    searchToggle.setAttribute("aria-label", isOpen ? "Ouvrir la recherche" : "Fermer la recherche");
    searchToggle.classList.toggle("is-active");
    search.classList.toggle("is-active");
  }

  burger.addEventListener("click", toggleMenu);
  searchToggle.addEventListener("click", toggleSearch);

  document.addEventListener("keydown", function (event) {
    if (event.key === "Escape" && burger.getAttribute("aria-expanded") === "true") {
      toggleMenu();
      burger.focus();
    }

    if (event.key === "Escape" && searchToggle.getAttribute("aria-expanded") === "true") {
      toggleSearch();
      searchToggle.focus();
    }
  });

  const heroSlider = document.querySelector(".hero-slider");

  if (heroSlider) {
    const heroArrowPrev = document.querySelector(".hero-arrow-prev");
    const heroArrowNext = document.querySelector(".hero-arrow-next");

    heroArrowPrev.addEventListener("click", function () {
      heroSlider.scrollLeft = heroSlider.scrollLeft - heroSlider.clientWidth;
    });

    heroArrowNext.addEventListener("click", function () {
      heroSlider.scrollLeft = heroSlider.scrollLeft + heroSlider.clientWidth;
    });
  }
});
