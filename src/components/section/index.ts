// A section of a page (its heading, then its blocks), and the hero at the top of a page. In the
// browser, blocks below the fold fade and rise into place as you reach them; with no script or
// with reduced motion, the page is simply all there.
import { $ } from "@xtia/jel";
import type { Hero, Section } from "../../content/types";
import { blocks } from "../blocks";
import { belowFold, onceVisible, reduceMotion, tween } from "../../services/motion";
import "./section.css";

export function section({ id, title, blocks: list }: Section) {
  const heading = `${id}-title`;
  return $.section({
    classes: "section",
    attribs: { id, "aria-labelledby": heading },
    content: $("div.inner", [$.h2({ attribs: { id: heading }, content: title }), blocks(list)]),
  });
}

export function hero({ id, eyebrow, title, blocks: list }: Hero) {
  return $.section({
    classes: ["section", "hero"],
    attribs: { ...(id ? { id } : {}), "aria-labelledby": "title" },
    content: $("div.inner", [
      eyebrow ? $("p.eyebrow", eyebrow) : null,
      $.h1({ attribs: { id: "title" }, content: title }),
      blocks(list),
    ]),
  });
}

export function enhanceSections() {
  if (reduceMotion()) return;
  const hidden = [...document.querySelectorAll<HTMLElement>("main .section:not(.hero) > .inner > *")].filter(belowFold);
  for (const el of hidden) { el.style.opacity = "0"; el.style.transform = "translateY(18px)"; }
  onceVisible(hidden, (el) => tween(650, (p) => {
    el.style.opacity = String(p);
    el.style.transform = p < 1 ? `translateY(${(1 - p) * 18}px)` : "";
  }));
  // printing shows everything, even what hasn't been scrolled to
  addEventListener("beforeprint", () => hidden.forEach((el) => { el.style.opacity = ""; el.style.transform = ""; }));
}
