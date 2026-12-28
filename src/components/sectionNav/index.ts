// The site's pages, in the bar at the top, the same on every page; the page you're on is marked.
// In the browser it keeps that link in sight when the bar has to scroll sideways (phones and narrow
// windows). Given links to a page's own sections (#id) instead, it marks the section you're reading.
import { $ } from "@xtia/jel";
import type { Link, Section } from "../../content/types";
import { link } from "../link";
import { rich } from "../richText";
import { reduceMotion } from "../../services/motion";
import "./sectionNav.css";

/** links to the sections that have a short name (`nav`) */
export const sectionLinks = (sections: Section[]): Link[] =>
  sections.flatMap((s) => (s.nav ? [{ label: s.nav, href: `#${s.id}` }] : []));

/** the links in the bar; the one to `current` (the page's own address) is marked as the page you're on */
export function sectionNav(links: Link[], current?: string) {
  return $.nav({
    classes: "page-nav",
    attribs: { "aria-label": "Pages" },
    content: $.ul(links.map((l) => $.li(link(rich(l.label), l.href, l.href === current ? { current: true } : {})))),
  });
}

type Target = { a: HTMLAnchorElement; section: HTMLElement };

export function enhanceSectionNav() {
  const nav = document.querySelector<HTMLElement>(".page-nav");
  if (!nav) return;
  // the page you're on, in sight when the bar scrolls sideways
  const here = nav.querySelector<HTMLElement>('a[aria-current="page"]');
  if (here && nav.scrollWidth > nav.clientWidth) nav.scrollLeft = here.offsetLeft - (nav.clientWidth - here.offsetWidth) / 2;
  const targets = [...nav.querySelectorAll<HTMLAnchorElement>('a[href^="#"]')]
    .map((a) => ({ a, section: document.getElementById(a.hash.slice(1)) }))
    .filter((t): t is Target => !!t.section);
  if (!targets.length) return;

  let current: HTMLAnchorElement | null = null;
  const update = () => {
    const active = reading(targets);
    if (active === current) return;
    current?.removeAttribute("aria-current");
    active?.setAttribute("aria-current", "true");
    current = active;
    if (nav.scrollWidth > nav.clientWidth) {
      const left = active ? active.offsetLeft - (nav.clientWidth - active.offsetWidth) / 2 : 0;
      nav.scrollTo({ left, behavior: reduceMotion() ? "auto" : "smooth" });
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

/** the link of the section being read: the last one whose top is above 30% of the window */
function reading(targets: Target[]) {
  // at the very bottom, the last section counts as read even if it's short
  if (innerHeight + scrollY >= document.documentElement.scrollHeight - 4) return targets[targets.length - 1].a;
  const line = innerHeight * 0.3;
  let active: HTMLAnchorElement | null = null;
  for (const { a, section } of targets) if (section.getBoundingClientRect().top <= line) active = a;
  return active;
}
