"use strict";

function initHeroSlider() {
  const slider = document.querySelector("[data-hero-slider]");
  if (!slider) return;

  const slides = [...slider.querySelectorAll(".hero-slide")];
  const dots = [...slider.querySelectorAll(".hero-dot")];
  const previous = slider.querySelector("[data-hero-prev]");
  const next = slider.querySelector("[data-hero-next]");
  let current = 0;
  let timer;

  function show(index) {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, position) =>
      slide.classList.toggle("is-active", position === current)
    );

    dots.forEach((dot, position) =>
      dot.classList.toggle("is-active", position === current)
    );
  }

  function restart() {
    window.clearInterval(timer);
    timer = window.setInterval(() => show(current + 1), 6000);
  }

  previous?.addEventListener("click", () => {
    show(current - 1);
    restart();
  });

  next?.addEventListener("click", () => {
    show(current + 1);
    restart();
  });

  dots.forEach((dot, index) =>
    dot.addEventListener("click", () => {
      show(index);
      restart();
    })
  );

  slider.addEventListener("mouseenter", () =>
    window.clearInterval(timer)
  );

  slider.addEventListener("mouseleave", restart);

  show(0);
  restart();
}

initHeroSlider();

// =========================================================
// COUNT UP STATS
// Counts only when the stats section comes into view
// 0 → target value → stops at target
// =========================================================

function initStatsCounter() {
  const counters = document.querySelectorAll(".count-up");

  if (!counters.length) return;

  const animateCounter = (counter) => {

    // Prevent animation from running again
    if (counter.dataset.counted === "true") return;

    counter.dataset.counted = "true";

    const target = Number(counter.dataset.count || 0);
    const suffix = counter.dataset.suffix || "";
    const duration = 1800;

    const startTime = performance.now();

    function updateCounter(currentTime) {

      const elapsed = currentTime - startTime;

      const progress = Math.min(
        elapsed / duration,
        1
      );

      // Smooth ease-out animation
      const easedProgress =
        1 - Math.pow(1 - progress, 3);

      const currentValue = Math.floor(
        easedProgress * target
      );

      counter.textContent =
        currentValue + suffix;

      if (progress < 1) {

        requestAnimationFrame(updateCounter);

      } else {

        // FINAL VALUE
        counter.textContent =
          target + suffix;
      }
    }

    // Start from 0
    counter.textContent = "0";

    requestAnimationFrame(updateCounter);
  };


  // =========================================================
  // RUN COUNTER ONLY WHEN STATS SECTION IS VISIBLE
  // =========================================================

  const statsSection = document.querySelector(".stats");

  if (!statsSection) return;


  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, observerInstance) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            counters.forEach((counter) => {
              animateCounter(counter);
            });

            // Run only once
            observerInstance.unobserve(entry.target);
          }

        });

      },
      {
        threshold: 0.35
      }
    );

    observer.observe(statsSection);

  } else {

    // Fallback for older browsers
    counters.forEach((counter) => {
      animateCounter(counter);
    });

  }
}


// Initialize stats counter
initStatsCounter();

