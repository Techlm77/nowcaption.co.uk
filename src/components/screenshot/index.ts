// Screenshots with a caption (the first loads straight away, the rest as you scroll to them). In the
// browser, selecting one opens it larger in the viewer.
import { $ } from "@xtia/jel";
import type { Screenshot } from "../../content/types";
import { button } from "../button";
import { rich } from "../richText";
import { viewer } from "../viewer";
import "./screenshot.css";

const NARROW = "(max-width: 40rem)";

export function screenshot(shot: Screenshot, lazy = false) {
  const img = $.img({ src: shot.src, width: shot.width, height: shot.height, attribs: { loading: lazy && "lazy", alt: shot.alt } });
  const narrow = shot.narrow;
  const picture = narrow
    ? $.picture([$.source({ attribs: { media: NARROW, srcset: narrow.src, width: narrow.width, height: narrow.height } }), img])
    : img;
  return $("figure.figure", [picture, $.figcaption(rich(shot.caption))]);
}

export const screenshots = (list: Screenshot[]) => $("div.shots", list.map((shot) => screenshot(shot, true)));

export function enhanceScreenshots() {
  const figures = [...document.querySelectorAll<HTMLElement>("main .figure")].filter((f) => f.querySelector("img"));
  if (!figures.length) return;
  const shots = figures.map((f) => ({
    image: f.querySelector("img")!,
    caption: f.querySelector("figcaption")?.textContent?.trim() ?? "",
  }));
  const view = viewer(shots);
  figures.forEach((figure, i) => {
    const picture = figure.querySelector("picture") ?? shots[i].image;
    const opener = button($("span.sr-only", "View larger: "), () => view.open(i), { classes: "zoom" });
    picture.before(opener.element);
    opener.element.append(picture);
  });
}
