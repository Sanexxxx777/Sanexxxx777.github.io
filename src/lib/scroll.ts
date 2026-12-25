/* Smooth-scroll to a section id. Native scrollIntoView + `scroll-padding-top`
   on <html> (global.css) accounts for the fixed header — no smooth-scroll
   library needed. */
export function scrollToId(id: string) {
  const el = document.getElementById(id);
  if (!el) return;
  el.scrollIntoView({ behavior: smoothBehavior(), block: "start" });
}

/* An explicit `behavior: "smooth"` ignores the CSS `scroll-behavior` reset, so the
   reduced-motion branch has to live in JS. Every programmatic scroll uses this. */
export function smoothBehavior(): ScrollBehavior {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth";
}

/* A camera that follows the scroll with a little weight. By time, not by frames: the same glide at 30, 60 and 120 frames a second. */
export const follow = (at: number, goal: number, dt: number) => {
  if (at < 0 || Math.abs(goal - at) > 0.5) return goal;
  const next = goal + (at - goal) * Math.exp(-Math.min(dt, 100) / 90);
  return Math.abs(goal - next) < 0.0003 ? goal : next;
};
