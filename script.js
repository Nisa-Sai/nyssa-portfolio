const petals = document.querySelectorAll(".petal");
const pills = document.querySelectorAll(".detail-pill");
const cards = document.querySelectorAll(".detail-card");
const detailsSection = document.getElementById("details-section");

function activateTab(tabKey, shouldScroll = false) {
  // Update clickable SVG petals
  petals.forEach((petal) => {
    const isMatch = petal.dataset.tab === tabKey;
    petal.classList.toggle("active", isMatch);
    petal.setAttribute("aria-pressed", String(isMatch));
  });

  // Update lower tab pills
  pills.forEach((pill) => {
    const isMatch = pill.dataset.tab === tabKey;
    pill.classList.toggle("active", isMatch);
    pill.setAttribute("aria-selected", String(isMatch));
  });

  // Update visible content card with re-triggered animation
  cards.forEach((card) => {
    const isMatch = card.id === `panel-${tabKey}`;
    if (isMatch) {
      card.classList.remove("active");
      void card.offsetWidth; // trigger reflow for smooth fade animation
      card.classList.add("active");
    } else {
      card.classList.remove("active");
    }
  });

  if (shouldScroll && detailsSection) {
    detailsSection.scrollIntoView({ behavior: "smooth", block: "nearest" });
  }
}

// Click & keyboard support for SVG petals
petals.forEach((petal) => {
  petal.addEventListener("click", () => {
    activateTab(petal.dataset.tab, true);
  });

  petal.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      activateTab(petal.dataset.tab, true);
    }
  });
});

// Click support for bottom pill buttons
pills.forEach((pill) => {
  pill.addEventListener("click", () => {
    activateTab(pill.dataset.tab, false);
  });
});
