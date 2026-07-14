const allCards = Array.from(document.querySelectorAll("[data-card]"));
const filterButtons = Array.from(document.querySelectorAll("[data-filter]"));
const exploreInput = document.querySelector("[data-explore-search]");
const navSearch = document.querySelector("[data-nav-search]");
const contactForm = document.querySelector("[data-contact-form]");
const successNote = document.querySelector("[data-success-note]");
const emptyState = document.querySelector("[data-empty-state]");

function normalizeText(value) {
  return (value || "")
    .toString()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

function applyFilters() {
  if (!allCards.length) return;

  const activeButton = document.querySelector("[data-filter].is-active");
  const activeFilter = activeButton ? activeButton.dataset.filter : "todos";
  const query = normalizeText(exploreInput ? exploreInput.value : "");
  let visibleCount = 0;

  allCards.forEach((card) => {
    const category = card.dataset.category;
    const searchable = normalizeText(card.textContent);
    const categoryMatches = activeFilter === "todos" || category === activeFilter;
    const queryMatches = !query || searchable.includes(query);
    const isVisible = categoryMatches && queryMatches;

    card.style.display = isVisible ? "" : "none";
    if (isVisible) visibleCount += 1;
  });

  if (emptyState) {
    emptyState.classList.toggle("is-visible", visibleCount === 0);
  }
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    filterButtons.forEach((item) => item.classList.remove("is-active"));
    button.classList.add("is-active");
    applyFilters();
  });
});

if (exploreInput) {
  const params = new URLSearchParams(window.location.search);
  const query = params.get("q");
  if (query) exploreInput.value = query;

  exploreInput.addEventListener("input", applyFilters);
  applyFilters();
}

if (navSearch) {
  navSearch.addEventListener("keydown", (event) => {
    if (event.key !== "Enter") return;
    const query = navSearch.value.trim();
    if (query) {
      window.location.href = `explorar.html?q=${encodeURIComponent(query)}`;
    }
  });
}

if (contactForm) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactForm.reset();
    successNote?.classList.add("is-visible");
  });
}
