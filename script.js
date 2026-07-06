document.getElementById("year").textContent = new Date().getFullYear();

const cards = document.querySelectorAll(".project-card, .skills-grid article");

cards.forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.transform = "translateY(-4px)";
  });

  card.addEventListener("mouseleave", () => {
    card.style.transform = "translateY(0)";
  });
});
