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
    const isMenuOpen = burger.getAttribute("aria-expanded") === "true";
    const isSearchOpen = searchToggle.getAttribute("aria-expanded") === "true";

    if (event.key === "Escape" && isMenuOpen) {
      toggleMenu();
      burger.focus();
    }

    if (event.key === "Escape" && isSearchOpen) {
      toggleSearch();
      searchToggle.focus();
    }
  });

  const searchForm = document.querySelector(".search-form");
  const searchInput = document.querySelector(".search-input");

  searchForm.addEventListener("submit", function () {
    localStorage.setItem("search", searchInput.value);
  });

  const searchResults = document.querySelector(".search-results");
  const savedSearch = localStorage.getItem("search");

  if (searchResults && savedSearch) {
    const cards = searchResults.querySelectorAll("li");

    cards.forEach(function (card) {
      if (!card.textContent.toLowerCase().includes(savedSearch.toLowerCase())) {
        card.classList.add("hide");
      }
    });

    document.querySelector(".page-header-title").textContent = "Résultats pour « " + savedSearch + " »";
    localStorage.removeItem("search");
  }

  const breadcrumbActualites = document.querySelector(".breadcrumb-actualites");

  if (searchResults) {
    localStorage.setItem("page", "actualites");
  } else if (breadcrumbActualites) {
    if (localStorage.getItem("page") === "actualites") {
      breadcrumbActualites.classList.remove("hide");
    }
  } else {
    localStorage.setItem("page", "accueil");
  }

  const heroSlider = document.querySelector(".hero-slider");

  if (heroSlider) {
    const carouselPrev = document.querySelector(".carousel-prev");
    const carouselNext = document.querySelector(".carousel-next");

    carouselPrev.addEventListener("click", function () {
      heroSlider.scrollLeft = heroSlider.scrollLeft - heroSlider.clientWidth;
    });

    carouselNext.addEventListener("click", function () {
      heroSlider.scrollLeft = heroSlider.scrollLeft + heroSlider.clientWidth;
    });
  }
});
