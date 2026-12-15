import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ScrollSmoother } from "gsap/ScrollSmoother";
import { SplitText } from "gsap/SplitText";
import { Flip } from "gsap/Flip";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { CustomEase } from "gsap/CustomEase";

gsap.registerPlugin(
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  Flip,
  DrawSVGPlugin,
  MotionPathPlugin,
  CustomEase
);

// Project-wide signature ease (same curve as cubic-bezier(0.76, 0, 0.24, 1))
CustomEase.create("nova", "0.76, 0, 0.24, 1");

gsap.defaults({ ease: "nova", duration: 1 });

// Stops mobile address-bar show/hide from triggering expensive refreshes
ScrollTrigger.config({ ignoreMobileResize: true });

export {
  gsap,
  ScrollTrigger,
  ScrollSmoother,
  SplitText,
  Flip,
  DrawSVGPlugin,
  MotionPathPlugin,
  CustomEase,
};
