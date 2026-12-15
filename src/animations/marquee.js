import { gsap, ScrollTrigger } from "../core/gsap.js";
import { prefersReducedMotion } from "../core/utils.js";

/**
 * Ticker-driven infinite marquee:
 * - seamless loop via gsap.utils.wrap()
 * - flips direction with scroll direction
 * - speeds up + skews with scroll velocity, then eases back
 */
export function initMarquee() {
  const section = document.querySelector(".marquee");
  if (!section) return;

  const rows = gsap.utils.toArray(".marquee__row", section).map((row) => {
    const track = row.querySelector(".marquee__track");
    const group = track.querySelector(".marquee__group");
    const clone = group.cloneNode(true);
    clone.setAttribute("aria-hidden", "true");
    track.appendChild(clone); // two identical groups => loop at -50%

    return {
      dir: row.dataset.direction === "right" ? 1 : -1,
      x: 0,
      setX: gsap.quickSetter(track, "xPercent"),
      setSkew: gsap.quickSetter(track, "skewX", "deg"),
    };
  });

  if (prefersReducedMotion()) return;

  const wrap = gsap.utils.wrap(-50, 0);
  const clampSkew = gsap.utils.clamp(-10, 10);
  const BASE_SPEED = 0.035; // % of track width per frame at 60fps
  const state = { boost: 1, scrollDir: 1, visible: false };

  gsap.ticker.add((time, deltaTime) => {
    if (!state.visible) return; // no work while off-screen
    const frames = deltaTime / (1000 / 60); // frame-rate independent

    rows.forEach((r) => {
      r.x = wrap(r.x + BASE_SPEED * r.dir * state.scrollDir * state.boost * frames);
      r.setX(r.x);
      r.setSkew(clampSkew((state.boost - 1) * 1.5 * r.dir * state.scrollDir));
    });
  });

  ScrollTrigger.create({
    trigger: section,
    start: "top bottom",
    end: "bottom top",
    onToggle: (self) => (state.visible = self.isActive),
    onUpdate: (self) => {
      state.scrollDir = self.direction;
      state.boost = 1 + Math.min(Math.abs(self.getVelocity()) / 250, 6);
      gsap.to(state, { boost: 1, duration: 1.2, ease: "power2.out", overwrite: true });
    },
  });
}
