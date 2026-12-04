const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector("#main-nav");

hamburger.addEventListener("click", () => {
  const isOpen = nav.classList.toggle("active");
  hamburger.setAttribute("aria-expanded", isOpen);
});

document.querySelector("header").classList.add("menu-enabled");

const navLinks = document.querySelectorAll("#main-nav a");

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    hamburger.setAttribute("aria-expanded", "false");
  });
});

const fadeElements = document.querySelectorAll(".fade-in");

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.1
});

fadeElements.forEach((element) => {
  element.classList.add("ready");
  observer.observe(element);
});