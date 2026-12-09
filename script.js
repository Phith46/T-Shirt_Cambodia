// script.js
document.addEventListener("DOMContentLoaded", () => {
  const carouselEl = document.getElementById("tcAboutCarousel");
  const counterEl = document.getElementById("slideCounter");

  if (!carouselEl || !window.bootstrap) return;

  const items = carouselEl.querySelectorAll(".carousel-item");
  const totalSlides = items.length;

  const carousel = bootstrap.Carousel.getOrCreateInstance(carouselEl, {
    interval: 3200,
    ride: "carousel",
    pause: "hover"
  });

  const updateCounter = (index) => {
    if (!counterEl) return;
    const current = String(index + 1).padStart(2, "0");
    const total = String(totalSlides).padStart(2, "0");
    counterEl.textContent = `${current} / ${total}`;
  };

  updateCounter(0);

  carouselEl.addEventListener("slid.bs.carousel", (event) => {
    updateCounter(event.to);
  });

  document.addEventListener("visibilitychange", () => {
    if (document.hidden) {
      carousel.pause();
    } else {
      carousel.cycle();
    }
  });
});