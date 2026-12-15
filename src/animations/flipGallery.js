import { gsap, Flip, ScrollTrigger } from "../core/gsap.js";

export function initFlipGallery() {
  const grid = document.querySelector(".lab__grid");
  if (!grid) return;

  const tiles = gsap.utils.toArray(".tile", grid);
  const filters = gsap.utils.toArray(".filter");
  const toggle = document.querySelector(".lab__toggle");
  const innerOf = (els) => els.map((t) => t.querySelector(".tile__inner"));
  let isAnimating = false;

  // Scroll reveal: clip-path wipe, batched so tiles in the same row stagger together
  gsap.set(innerOf(tiles), { clipPath: "inset(100% 0% 0% 0%)" });
  ScrollTrigger.batch(tiles, {
    start: "top 88%",
    once: true,
    onEnter: (batch) =>
      gsap.to(innerOf(batch), {
        clipPath: "inset(0% 0% 0% 0%)",
        duration: 1.2,
        stagger: 0.08,
        ease: "expo.out",
      }),
  });

  /**
   * Captures state -> mutates DOM -> animates from old state.
   * Also tweens the grid height, because absolute-positioned tiles
   * would otherwise collapse the container mid-flip.
   */
  function flipLayout(mutate, vars = {}) {
    if (isAnimating) return;
    isAnimating = true;

    const state = Flip.getState(tiles);
    const fromH = grid.offsetHeight;
    mutate();
    const toH = grid.offsetHeight;

    gsap.fromTo(
      grid,
      { height: fromH },
      { height: toH, duration: 0.85, ease: "nova", clearProps: "height" }
    );

    Flip.from(state, {
      duration: 0.85,
      ease: "nova",
      absolute: true,
      ...vars,
      onComplete: () => {
        isAnimating = false;
        ScrollTrigger.refresh(); // page height changed
      },
    });
  }

  // Filters
  filters.forEach((btn) => {
    btn.addEventListener("click", () => {
      if (btn.classList.contains("is-active") || isAnimating) return;

      filters.forEach((b) => {
        const on = b === btn;
        b.classList.toggle("is-active", on);
        b.setAttribute("aria-pressed", on);
      });

      const cat = btn.dataset.filter;

      flipLayout(
        () => tiles.forEach((t) => t.classList.toggle("is-hidden", cat !== "all" && t.dataset.cat !== cat)),
        {
          stagger: 0.03,
          onEnter: (els) => {
            gsap.set(innerOf(els), { clipPath: "inset(0% 0% 0% 0%)" });
            return gsap.fromTo(
              els,
              { autoAlpha: 0, scale: 0.7 },
              { autoAlpha: 1, scale: 1, duration: 0.6, delay: 0.25, ease: "back.out(1.7)" }
            );
          },
          onLeave: (els) => gsap.to(els, { autoAlpha: 0, scale: 0.7, duration: 0.4, ease: "power2.in" }),
        }
      );
    });
  });

  // Grid <-> list layout morph
  if (toggle) {
    toggle.addEventListener("click", () => {
      flipLayout(
        () => {
          const isList = grid.classList.toggle("is-list");
          toggle.setAttribute("aria-pressed", isList);
        },
        { stagger: 0.025 }
      );
    });
  }
}
