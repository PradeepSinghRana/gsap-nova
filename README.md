# NOVA — Advanced GSAP Showcase

Immersive one-page studio site built with vanilla JS + Vite and GSAP 3.

## Run

~~~bash
npm install
npm run dev      # dev server
npm run build    # production build -> dist/
npm run preview  # preview the build
~~~

Node 18+ recommended.

## Techniques by module

| Module | GSAP techniques |
|---|---|
| preloader.js | Timeline sequencing, proxy-object counter, CustomEase, Promise hand-off |
| smoother.js | ScrollSmoother + data-speed / data-lag parallax |
| cursor.js | quickTo() follower, event delegation, magnetic elements |
| hero.js | SplitText chars + line masks, mouse parallax, scrubbed scroll-out |
| marquee.js | Ticker loop, utils.wrap, velocity boost + skew, direction flip |
| textReveal.js | autoSplit line reveals, scrubbed word highlight, counters |
| horizontal.js | Pinned horizontal scroll, containerAnimation, velocity skew, matchMedia |
| stackCards.js | Stacking pinned cards (pinSpacing: false + endTrigger) |
| flipGallery.js | Flip filtering, grid/list morph, ScrollTrigger.batch clip-path reveal |
| process.js | DrawSVG + MotionPath dot on a curve, mobile fallback |
| footer.js | Uncover parallax, 3D char entrance, keyframe-array hover wave |
| nav.js | Hide-on-scroll nav, progress bar, smooth anchor links |

## Notes

- Trigger order matters. Pins add scroll distance, so any ScrollTrigger located
  below a pin is created after it. See the ordering in src/main.js.
- Reduced motion: smoothing, horizontal scroll, card stacking and the marquee loop
  turn off when the OS requests reduced motion.
- Theming: colors and fonts are CSS variables at the top of src/styles/base.css.
