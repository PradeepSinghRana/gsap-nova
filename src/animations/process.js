import { gsap } from "../core/gsap.js";

export function initProcess() {
  const wrap = document.querySelector(".process__wrap");
  if (!wrap) return;

  const steps = gsap.utils.toArray(".process__step", wrap);
  const mm = gsap.matchMedia();

  mm.add(
    { isDesktop: "(min-width: 900px)", isMobile: "(max-width: 899px)" },
    (ctx) => {
      const { isDesktop } = ctx.conditions;

      if (isDesktop) {
        const path = wrap.querySelector(".process__path--fg");
        const dot = wrap.querySelector(".process__dot");

        // Line draws itself while a glowing dot rides the same curve
        gsap
          .timeline({
            scrollTrigger: { trigger: wrap, start: "top 60%", end: "bottom 60%", scrub: 1 },
          })
          .fromTo(path, { drawSVG: "0%" }, { drawSVG: "100%", ease: "none" }, 0)
          .to(
            dot,
            {
              ease: "none",
              immediateRender: true, // place dot at path start before scrolling
              motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
            },
            0
          );
      } else {
        gsap.fromTo(
          ".process__line",
          { scaleY: 0 },
          {
            scaleY: 1,
            ease: "none",
            scrollTrigger: { trigger: wrap, start: "top 70%", end: "bottom 70%", scrub: true },
          }
        );
      }

      steps.forEach((step) => {
        const fromX = isDesktop ? (step.classList.contains("is-left") ? -80 : 80) : 40;
        gsap.from(step, {
          x: fromX,
          autoAlpha: 0,
          duration: 1.2,
          ease: "expo.out",
          scrollTrigger: { trigger: step, start: "top 78%", toggleActions: "play none none reverse" },
        });
      });
    }
  );
}
