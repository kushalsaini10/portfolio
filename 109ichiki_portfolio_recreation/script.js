const menuButton = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  nav.classList.toggle("open", !isOpen);
});

document.querySelectorAll(".nav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("open");
    menuButton.setAttribute("aria-expanded", "false");
  });
});

// Reveal sections as they enter the viewport.
const revealTargets = document.querySelectorAll(
  ".section-heading, .work-card, .about-content, .contact-bottom"
);
revealTargets.forEach(item => item.classList.add("reveal"));

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      obs.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealTargets.forEach(item => observer.observe(item));

// Small custom cursor on devices with a fine pointer.
const cursor = document.querySelector(".cursor");
if (window.matchMedia("(pointer:fine)").matches) {
  cursor.style.opacity = "1";
  window.addEventListener("mousemove", event => {
    cursor.style.left = `${event.clientX}px`;
    cursor.style.top = `${event.clientY}px`;
  });
  document.querySelectorAll("a, button").forEach(element => {
    element.addEventListener("mouseenter", () => cursor.style.transform = "translate(-50%,-50%) scale(2.2)");
    element.addEventListener("mouseleave", () => cursor.style.transform = "translate(-50%,-50%) scale(1)");
  });
}
