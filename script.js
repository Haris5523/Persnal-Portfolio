const menu = document.getElementById("menu");
const links = document.getElementById("links");

menu.addEventListener("click", () => {
  links.classList.toggle("show");
});

// Close menu when clicking link (mobile)
document.querySelectorAll(".links a").forEach(link => {
  link.addEventListener("click", () => {
    links.classList.remove("show");
  });
});

const revealElements = document.querySelectorAll(".card, .project-card");

window.addEventListener("scroll", () => {
  revealElements.forEach(el => {
    const windowHeight = window.innerHeight;
    const elementTop = el.getBoundingClientRect().top;

    if (elementTop < windowHeight - 100) {
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    }
  });
});

const viewBtn = document.getElementById("viewProjects");

viewBtn.addEventListener("click", () => {
  document.getElementById("projects").scrollIntoView({
    behavior: "smooth"
  });
});