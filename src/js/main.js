// CLOCK
const clockEl = document.getElementById("clock");
const ampmEl = document.getElementById("ampm");

function two(n) {
  return String(n).padStart(2, "0");
}

function updateClock() {
  const now = new Date();

  let h = now.getHours();
  const m = now.getMinutes();
  const s = now.getSeconds();

  const isPM = h >= 12;
  let dh = h % 12 || 12;

  clockEl.textContent = `${two(dh)}:${two(m)}:${two(s)}`;
  ampmEl.textContent = isPM ? "PM" : "AM";

  setTimeout(updateClock, 1000 - now.getMilliseconds());
}
updateClock();

// SLIDER
const slides = document.querySelectorAll(".slide");
const prev = document.querySelector(".prev");
const next = document.querySelector(".next");
const sliderWrapper = document.querySelector(".slider-wrapper");

let index = 0;
let autoSlideInterval;

function showSlide(i) {
  slides.forEach((s) => s.classList.remove("active"));
  slides[i].classList.add("active");
}

prev.addEventListener("click", () => {
  index = (index - 1 + slides.length) % slides.length;
  showSlide(index);
});

next.addEventListener("click", () => {
  index = (index + 1) % slides.length;
  showSlide(index);
});

// ავტომატური სლაიდები 5 წამში ერთხელ
function startAutoSlide() {
  autoSlideInterval = setInterval(() => {
    index = (index + 1) % slides.length;
    showSlide(index);
  }, 5000);
}

// ავტომატური სლაიდის გაჩერება
function stopAutoSlide() {
  clearInterval(autoSlideInterval);
}

// მაუსის შეყვანა/გამოყვანა
sliderWrapper.addEventListener("mouseenter", stopAutoSlide);
sliderWrapper.addEventListener("mouseleave", startAutoSlide);

startAutoSlide();

const daysEl = document.getElementById("days");
const hoursEl = document.getElementById("hours");
const minutesEl = document.getElementById("minutes");

const lectureDate = new Date("November 28, 2025 20:00:00");

function updateCountdown() {
  const now = new Date();
  const diff = lectureDate - now;

  if (diff <= 0) {
    daysEl.textContent = "00";
    hoursEl.textContent = "00";
    minutesEl.textContent = "00";
    return;
  }

  const days = Math.floor(diff / (1000 * 60 * 60 * 24));
  const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
  const minutes = Math.floor((diff / (1000 * 60)) % 60);

  daysEl.textContent = String(days).padStart(2, "0");
  hoursEl.textContent = String(hours).padStart(2, "0");
  minutesEl.textContent = String(minutes).padStart(2, "0");

  requestAnimationFrame(updateCountdown);
}

updateCountdown();
