import { gsap, ScrollTrigger } from "../core/gsap.js";

export function initNav(smoother) {
  const nav = document.querySelector(".nav");

  // Hide nav on scroll down, reveal on scroll up
  const showNav = gsap
    .from(nav, { yPercent: -150, paused: true, duration: 0.45, ease: "power3.out" })
    .progress(1);

  ScrollTrigger.create({
    start: "top top",
    end: "max",
    onUpdate: (self) => (self.direction === -1 ? showNav.play() : showNav.reverse()),
  });

  // Page scroll progress bar
  gsap.to(".progress__bar", {
    scaleX: 1,
    ease: "none",
    scrollTrigger: { start: 0, end: "max", scrub: 0.3 },
  });

  // Smooth anchor links through ScrollSmoother
  document.querySelectorAll("[data-scroll-to]").forEach((link) => {
    link.addEventListener("click", (e) => {
      const hash = link.getAttribute("href");
      const target = hash === "#top" ? 0 : document.querySelector(hash);
      if (target === null) return;
      e.preventDefault();
      smoother.scrollTo(target, true, "top top");
    });
  });
}
