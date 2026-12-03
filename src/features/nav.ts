// Section nav: marks the section you're reading, and keeps that link in sight when the
// bar has to scroll sideways (phones and narrow windows).
import { reduceMotion } from "../services/motion";

export function sectionNav() {
  const nav = document.querySelector<HTMLElement>(".page-nav");
  if (!nav) return;
  const links = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')];
  const targets = links
    .map((a) => ({ a, section: document.getElementById(a.hash.slice(1)) }))
    .filter((t): t is { a: HTMLAnchorElement; section: HTMLElement } => !!t.section);
  if (!targets.length) return;

  let current: HTMLAnchorElement | null = null;
  const update = () => {
    const line = innerHeight * 0.3;
    let active: HTMLAnchorElement | null = null;
    for (const { a, section } of targets) if (section.getBoundingClientRect().top <= line) active = a;
    // at the very bottom, the last section counts as read even if it's short
    if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) active = targets.at(-1)!.a;
    if (active === current) return;
    current?.removeAttribute("aria-current");
    active?.setAttribute("aria-current", "true");
    current = active;
    if (nav.scrollWidth > nav.clientWidth) {
      const left = active ? active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2 : 0;
      nav.scrollTo({ left, behavior: reduceMotion ? "auto" : "smooth" });
    }
  };

  let queued = false;
  const queue = () => {
    if (queued) return;
    queued = true;
    requestAnimationFrame(() => { queued = false; update(); });
  };
  addEventListener("scroll", queue, { passive: true });
  addEventListener("resize", queue);
  update();
}
