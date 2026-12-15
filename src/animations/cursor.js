import { gsap } from "../core/gsap.js";
import { hasFinePointer } from "../core/utils.js";

export function initCursor() {
  if (!hasFinePointer()) return;

  const cursor = document.querySelector(".cursor");
  const dot = cursor.querySelector(".cursor__dot");
  const ring = cursor.querySelector(".cursor__ring");
  const label = cursor.querySelector(".cursor__label");

  document.body.classList.add("has-custom-cursor");
  gsap.set([dot, ring], {
    xPercent: -50,
    yPercent: -50,
    x: window.innerWidth / 2,
    y: window.innerHeight / 2,
  });

  // quickTo = one reusable tween per property, far cheaper than gsap.to() per mousemove
  const dotX = gsap.quickTo(dot, "x", { duration: 0.15, ease: "power3.out" });
  const dotY = gsap.quickTo(dot, "y", { duration: 0.15, ease: "power3.out" });
  const ringX = gsap.quickTo(ring, "x", { duration: 0.55, ease: "power3.out" });
  const ringY = gsap.quickTo(ring, "y", { duration: 0.55, ease: "power3.out" });

  window.addEventListener("pointermove", (e) => {
    dotX(e.clientX);
    dotY(e.clientY);
    ringX(e.clientX);
    ringY(e.clientY);
  });

  const root = document.documentElement;
  root.addEventListener("mouseleave", () => gsap.to(cursor, { autoAlpha: 0, duration: 0.3 }));
  root.addEventListener("mouseenter", () => gsap.to(cursor, { autoAlpha: 1, duration: 0.3 }));

  // Event delegation: works for any [data-cursor], even elements moved by Flip
  let current = null;

  const enter = (el) => {
    const text = el.dataset.cursor;
    label.textContent = text;
    cursor.classList.toggle("is-active", Boolean(text));
    const size = text ? 96 : 64;
    gsap.to(ring, { width: size, height: size, duration: 0.5, ease: "expo.out", overwrite: "auto" });
    gsap.to(label, { opacity: text ? 1 : 0, duration: 0.3 });
    gsap.to(dot, { scale: 0, duration: 0.3 });
  };

  const leave = () => {
    cursor.classList.remove("is-active");
    gsap.to(ring, { width: 38, height: 38, duration: 0.5, ease: "expo.out", overwrite: "auto" });
    gsap.to(label, { opacity: 0, duration: 0.2 });
    gsap.to(dot, { scale: 1, duration: 0.3 });
  };

  document.addEventListener("pointerover", (e) => {
    const el = e.target.closest("[data-cursor]");
    if (el === current) return;
    current = el;
    el ? enter(el) : leave();
  });
}

export function initMagnetic() {
  if (!hasFinePointer()) return;

  document.querySelectorAll(".magnetic").forEach((el) => {
    const strength = parseFloat(el.dataset.strength) || 0.35;
    const xTo = gsap.quickTo(el, "x", { duration: 0.6, ease: "power3.out" });
    const yTo = gsap.quickTo(el, "y", { duration: 0.6, ease: "power3.out" });

    el.addEventListener("pointermove", (e) => {
      const r = el.getBoundingClientRect();
      xTo((e.clientX - (r.left + r.width / 2)) * strength);
      yTo((e.clientY - (r.top + r.height / 2)) * strength);
    });

    el.addEventListener("pointerleave", () => {
      xTo(0);
      yTo(0);
    });
  });
}
