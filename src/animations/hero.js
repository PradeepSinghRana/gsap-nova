import { gsap, SplitText } from "../core/gsap.js";
import { hasFinePointer } from "../core/utils.js";

export function initHero() {
  const hero = document.querySelector(".hero");

  const split = SplitText.create(hero.querySelectorAll(".hero__line"), {
    type: "lines,chars",
    mask: "lines", // each line clips its chars, so they rise from "nowhere"
  });

  // 1) Intro timeline: paused, played by the preloader as its panels open
  const intro = gsap
    .timeline({ paused: true, defaults: { ease: "expo.out", duration: 1.4 } })
    .from(split.chars, { yPercent: 120, rotate: 6, stagger: 0.022 })
    .from(".orb", { scale: 0, autoAlpha: 0, stagger: 0.15, duration: 2.2 }, 0)
    .from(".hero__eyebrow", { yPercent: 100, autoAlpha: 0, duration: 1 }, 0.25)
    .from(".hero__meta > *", { yPercent: 60, autoAlpha: 0, stagger: 0.12, duration: 1.1 }, 0.55)
    .from(".nav > *", { yPercent: -120, autoAlpha: 0, stagger: 0.1, duration: 1 }, 0.45)
    .from(".hero__scroll", { autoAlpha: 0, duration: 1 }, 1);

  // 2) Scroll-out: headline drifts down and fades as the hero leaves
  gsap.to(".hero__title", {
    yPercent: 35,
    autoAlpha: 0.15,
    ease: "none",
    scrollTrigger: { trigger: hero, start: "top top", end: "bottom top", scrub: true },
  });

  // 3) Looping scroll hint
  gsap.to(".hero__scroll", { y: 12, repeat: -1, yoyo: true, duration: 1.2, ease: "sine.inOut" });

  // 4) Mouse parallax on the gradient orbs (desktop only)
  if (hasFinePointer()) {
    const orbs = gsap.utils.toArray(".orb").map((orb) => ({
      depth: parseFloat(orb.dataset.depth) || 0.5,
      x: gsap.quickTo(orb, "x", { duration: 1.4, ease: "power3.out" }),
      y: gsap.quickTo(orb, "y", { duration: 1.4, ease: "power3.out" }),
    }));

    hero.addEventListener("pointermove", (e) => {
      const nx = e.clientX / window.innerWidth - 0.5;
      const ny = e.clientY / window.innerHeight - 0.5;
      orbs.forEach((o) => {
        o.x(nx * 160 * o.depth);
        o.y(ny * 160 * o.depth);
      });
    });
  }

  return intro;
}
