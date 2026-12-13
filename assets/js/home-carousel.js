const carousel = document.querySelector("#home-carousel");
const slides = [...carousel.querySelectorAll(".home-carousel-frame img")];
const controls = carousel.querySelector(".home-carousel-controls");
const position = carousel.querySelector(".home-carousel-position");
const toggle = carousel.querySelector("[data-toggle]");
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
let current = 0;
let timer;

function showSlide(step) {
  slides[current].hidden = true;
  current = (current + step + slides.length) % slides.length;
  slides[current].hidden = false;
  position.textContent = `${current + 1} / ${slides.length}`;
}

function setPlaying(playing) {
  window.clearInterval(timer);
  timer = playing ? window.setInterval(() => showSlide(1), 5000) : undefined;
  const label = playing ? "Pause slideshow" : "Play slideshow";
  toggle.setAttribute("aria-label", label);
  toggle.title = label;
  toggle.querySelector("i").className = playing ? "fa-solid fa-pause" : "fa-solid fa-play";
  position.setAttribute("aria-live", playing ? "off" : "polite");
}

for (const button of controls.querySelectorAll("[data-step]")) {
  button.addEventListener("click", () => {
    setPlaying(false);
    showSlide(Number(button.dataset.step));
  });
}

toggle.addEventListener("click", () => setPlaying(timer === undefined));
reducedMotion.addEventListener("change", (event) => {
  if (event.matches) setPlaying(false);
});
controls.hidden = false;
setPlaying(!reducedMotion.matches);
