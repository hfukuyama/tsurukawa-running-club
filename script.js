const filterButtons = document.querySelectorAll(".filter-button");
const recordCards = document.querySelectorAll(".record-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((target) => target.classList.remove("is-active"));
    button.classList.add("is-active");

    recordCards.forEach((card) => {
      const shouldShow = selectedCategory === "all" || card.dataset.category === selectedCategory;
      card.classList.toggle("is-hidden", !shouldShow);
    });
  });
});
