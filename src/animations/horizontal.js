import { gsap } from "../core/gsap.js";

export function initHorizontal() {
  const section = document.querySelector(".work");
  if (!section) return;

  const track = section.querySelector(".work__track");
  const projects = gsap.utils.toArray(".project", section);
  const bar = section.querySelector(".work__progress span");

  const mm = gsap.matchMedia();

  // Desktop + motion allowed only. Mobile/reduced motion falls back to a vertical grid (CSS).
  mm.add("(min-width: 900px) and (prefers-reduced-motion: no-preference)", () => {
    section.classList.add("is-horizontal");

    const distance = () => track.scrollWidth - window.innerWidth;
    const setBar = gsap.quickSetter(bar, "scaleX");
    const setSkew = gsap.quickSetter(projects, "skewX", "deg");
    const clampSkew = gsap.utils.clamp(-6, 6);
    const proxy = { skew: 0 };

    // ease MUST be "none" when used as a containerAnimation
    const scrollTween = gsap.to(track, {
      x: () => -distance(),
      ease: "none",
      onUpdate() {
        setBar(this.progress());
      },
      scrollTrigger: {
        trigger: section,
        start: "top top",
        end: () => "+=" + distance(),
        pin: true,
        scrub: 1,
        invalidateOnRefresh: true,
        onUpdate(self) {
          // velocity-based skew that settles back to 0
          const skew = clampSkew(self.getVelocity() / -350);
          if (Math.abs(skew) > Math.abs(proxy.skew)) {
            proxy.skew = skew;
            gsap.to(proxy, {
              skew: 0,
              duration: 0.8,
              ease: "power3.out",
              overwrite: true,
              onUpdate: () => setSkew(proxy.skew),
            });
          }
        },
      },
    });

    projects.forEach((project) => {
      const inner = project.querySelector(".project__inner");
      const info = project.querySelectorAll(".project__info > *");

      // Inner parallax, driven by the HORIZONTAL position of each card
      gsap.fromTo(
        inner,
        { xPercent: -10 },
        {
          xPercent: 10,
          ease: "none",
          scrollTrigger: {
            trigger: project,
            containerAnimation: scrollTween,
            start: "left right",
            end: "right left",
            scrub: true,
          },
        }
      );

      gsap.from(info, {
        yPercent: 100,
        autoAlpha: 0,
        stagger: 0.08,
        duration: 0.9,
        ease: "expo.out",
        scrollTrigger: {
          trigger: project,
          containerAnimation: scrollTween,
          start: "left 80%",
          toggleActions: "play none none reverse",
        },
      });
    });

    return () => section.classList.remove("is-horizontal");
  });
}
