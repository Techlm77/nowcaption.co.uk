// Animation lengths, shortened to nothing when the visitor's system asks for less motion
// (as on techlm77.co.uk), plus helpers for things that happen as the page scrolls into view.
import { animate } from "@xtia/timeline";

export const reduceMotion = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
const duration = (ms: number) => (reduceMotion() ? 1 : ms);

/** Runs `draw` with progress 0 → 1, eased, over `ms` (instantly when motion is reduced). */
export function tween(ms: number, draw: (p: number) => void, delay = 0) {
  const start = () => animate(duration(ms)).ease("easeOut").apply(draw);
  if (delay && !reduceMotion()) setTimeout(start, delay);
  else start();
}

/** Calls `fn` the first time each element comes into view. */
export function onceVisible<T extends Element>(elements: Iterable<T>, fn: (el: T) => void, margin = "0px 0px -8% 0px") {
  const seen = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      seen.unobserve(entry.target);
      fn(entry.target as T);
    }
  }, { rootMargin: margin });
  for (const el of elements) seen.observe(el);
}

/** true if the element starts below the visible part of the page */
export const belowFold = (el: Element) => el.getBoundingClientRect().top > innerHeight;
