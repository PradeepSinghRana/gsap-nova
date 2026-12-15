export const mq = (query) => window.matchMedia(query).matches;

export const prefersReducedMotion = () => mq("(prefers-reduced-motion: reduce)");

export const hasFinePointer = () => mq("(hover: hover) and (pointer: fine)");
