import { gsap } from "../core/gsap.js";

export function initStackCards() {
  const cards = gsap.utils.toArray(".stack__card");
  if (cards.length < 2) return;

  const mm = gsap.matchMedia();

  mm.add("(prefers-reduced-motion: no-preference)", () => {
    const TOP = 110; // px from viewport top where the first card sticks
    const STEP = 22; // each following card sticks a little lower
    const last = cards[cards.length - 1];

    cards.slice(0, -1).forEach((card, i) => {
      const depth = cards.length - 1 - i; // how many cards will land on top of this one

      gsap
        .timeline({
          scrollTrigger: {
            trigger: card,
            start: () => "top " + (TOP + i * STEP) + "px",
            endTrigger: last,
            end: () => "top " + (TOP + (cards.length - 1) * STEP) + "px",
            pin: true,
            pinSpacing: false, // next card scrolls OVER this one
            scrub: true,
            invalidateOnRefresh: true,
          },
        })
        .to(card, { scale: 1 - depth * 0.05, ease: "none" }, 0)
        .to(card.querySelector(".stack__shade"), { opacity: 0.15 + depth * 0.12, ease: "none" }, 0);
    });
  });
}
