import { ScrollSmoother } from "./gsap.js";
import { prefersReducedMotion } from "./utils.js";

export function createSmoother() {
  const reduce = prefersReducedMotion();

  return ScrollSmoother.create({
    wrapper: "#smooth-wrapper",
    content: "#smooth-content",
    smooth: reduce ? 0 : 1.2, // seconds to "catch up" to native scroll
    smoothTouch: 0.1,
    effects: !reduce, // enables data-speed / data-lag attributes
  });
}
