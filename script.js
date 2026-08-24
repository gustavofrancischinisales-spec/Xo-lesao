const menuToggle = document.getElementById("menuToggle");
const nav = document.getElementById("nav");

menuToggle.addEventListener("click", () => {
  nav.classList.toggle("open");
  menuToggle.textContent = nav.classList.contains("open") ? "✕" : "☰";
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuToggle.textContent = "☰";
  });
});

const form = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = document.getElementById("name").value.trim();

  if (!name) {
    formMessage.textContent = "Digite seu nome para continuar.";
    return;
  }

  formMessage.textContent = `Obrigado, ${name}! Sua mensagem foi registrada nesta demonstração.`;
  form.reset();
});

const revealElements = document.querySelectorAll(
  ".value-card, .care-card, .product-card, .info-card"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealElements.forEach((element, index) => {
  element.style.transitionDelay = `${Math.min(index * 50, 250)}ms`;
  observer.observe(element);
});
