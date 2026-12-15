import { gsap, SplitText } from "../core/gsap.js";

export function initTextReveals() {
  // 1) Masked line reveal for headings: <h2 data-split>
  document.querySelectorAll("[data-split]").forEach((el) => {
    SplitText.create(el, {
      type: "lines",
      mask: "lines",
      autoSplit: true, // re-splits on resize/font swap and rebuilds the returned tween
      onSplit: (self) =>
        gsap.from(self.lines, {
          yPercent: 110,
          duration: 1.2,
          stagger: 0.1,
          ease: "expo.out",
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none reverse" },
        }),
    });
  });

  // 2) Scroll-scrubbed word highlight: <p data-reveal-scrub>
  document.querySelectorAll("[data-reveal-scrub]").forEach((el) => {
    const split = SplitText.create(el, { type: "words" });
    gsap.fromTo(
      split.words,
      { opacity: 0.12 },
      {
        opacity: 1,
        stagger: 0.1,
        ease: "none",
        scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 50%", scrub: true },
      }
    );
  });

  // 3) Counters: <span data-count="140" data-suffix="+">
  document.querySelectorAll("[data-count]").forEach((el) => {
    const target = Number(el.dataset.count);
    const suffix = el.dataset.suffix || "";
    const counter = { value: 0 };

    gsap.to(counter, {
      value: target,
      duration: 2.2,
      ease: "power2.out",
      onUpdate: () => (el.textContent = Math.round(counter.value) + suffix),
      scrollTrigger: { trigger: el, start: "top 88%", once: true },
    });
  });
}
