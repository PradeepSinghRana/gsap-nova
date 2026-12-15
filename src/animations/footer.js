import { gsap, SplitText } from "../core/gsap.js";

export function initFooter() {
  const footer = document.querySelector(".footer");
  if (!footer) return;

  const inner = footer.querySelector(".footer__inner");
  const cta = footer.querySelector(".footer__cta");

  // "Uncover" parallax: content slides into place as the footer arrives
  gsap.fromTo(
    inner,
    { yPercent: -30 },
    {
      yPercent: 0,
      ease: "none",
      scrollTrigger: { trigger: footer, start: "top bottom", end: "bottom bottom", scrub: true },
    }
  );

  // 3D character flip-in
  const split = SplitText.create(cta, { type: "chars" });
  gsap.from(split.chars, {
    yPercent: 60,
    rotateX: -90,
    autoAlpha: 0,
    transformOrigin: "50% 100%",
    transformPerspective: 700,
    stagger: 0.045,
    duration: 1.3,
    ease: "expo.out",
    scrollTrigger: { trigger: footer, start: "top 35%", toggleActions: "play none none reverse" },
  });

  // Hover wave using keyframe arrays
  cta.addEventListener("pointerenter", () => {
    gsap.to(split.chars, {
      keyframes: { yPercent: [0, -18, 0], easeEach: "sine.inOut" },
      duration: 0.6,
      ease: "none",
      stagger: 0.03,
      overwrite: "auto",
    });
  });

  // Live local clock
  const clock = footer.querySelector("[data-clock]");
  if (clock) {
    const fmt = new Intl.DateTimeFormat([], { hour: "2-digit", minute: "2-digit" });
    const tick = () => (clock.textContent = fmt.format(new Date()));
    tick();
    setInterval(tick, 30000);
  }
}
