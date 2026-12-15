import { gsap } from "../core/gsap.js";
import { prefersReducedMotion } from "../core/utils.js";

/**
 * Plays the intro loader and resolves when finished.
 * onReveal fires while the panels are opening so the hero overlaps nicely.
 */
export function playPreloader(onReveal = () => {}) {
  const el = document.querySelector(".preloader");
  if (!el) {
    onReveal();
    return Promise.resolve();
  }

  const counter = el.querySelector(".preloader__counter");
  const bar = el.querySelector(".preloader__bar span");
  const loadTime = prefersReducedMotion() ? 0.4 : 2.4;
  const progress = { value: 0 };

  return new Promise((resolve) => {
    gsap
      .timeline({
        onComplete: () => {
          el.remove();
          resolve();
        },
      })
      .to(progress, {
        value: 100,
        duration: loadTime,
        ease: "power3.inOut",
        onUpdate: () => (counter.textContent = Math.round(progress.value)),
      })
      .to(bar, { scaleX: 1, duration: loadTime, ease: "power3.inOut" }, 0)
      .to(".preloader__inner", { yPercent: -50, autoAlpha: 0, duration: 0.6, ease: "power3.in" })
      .to(".preloader__panel--top", { yPercent: -100, duration: 1.2, ease: "nova" }, "-=0.1")
      .to(".preloader__panel--bottom", { yPercent: 100, duration: 1.2, ease: "nova" }, "<")
      .add(onReveal, "<0.35");
  });
}
