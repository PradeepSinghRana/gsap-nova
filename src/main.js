import "./styles/base.css";
import "./styles/components.css";
import "./styles/sections.css";

import { ScrollTrigger } from "./core/gsap.js";
import { createSmoother } from "./core/smoother.js";
import { playPreloader } from "./animations/preloader.js";
import { initCursor, initMagnetic } from "./animations/cursor.js";
import { initNav } from "./animations/nav.js";
import { initHero } from "./animations/hero.js";
import { initMarquee } from "./animations/marquee.js";
import { initHorizontal } from "./animations/horizontal.js";
import { initStackCards } from "./animations/stackCards.js";
import { initFlipGallery } from "./animations/flipGallery.js";
import { initProcess } from "./animations/process.js";
import { initFooter } from "./animations/footer.js";
import { initTextReveals } from "./animations/textReveal.js";

async function init() {
  // SplitText must measure text AFTER web fonts load, or line breaks will be wrong
  await document.fonts.ready;

  const smoother = createSmoother();
  smoother.paused(true); // lock scrolling while the preloader runs

  initCursor();
  initMagnetic();
  const heroIntro = initHero();

  // ORDER MATTERS: create pinning ScrollTriggers top-to-bottom, and any trigger
  // that sits BELOW a pin after that pin, so start/end values include pin spacing.
  initMarquee();
  initHorizontal();
  initStackCards();
  initFlipGallery();
  initProcess();
  initFooter();
  initTextReveals();
  initNav(smoother); // global triggers using end:"max" go last

  await playPreloader(() => heroIntro.play());

  smoother.paused(false);
  ScrollTrigger.refresh();
}

init();
