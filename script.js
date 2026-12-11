// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Fade sections in as you scroll
const items = document.querySelectorAll(".section, .stats, .project, .skill-card");
if ("IntersectionObserver" in window) {
  items.forEach((el) => el.classList.add("reveal"));
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  items.forEach((el) => observer.observe(el));
}
