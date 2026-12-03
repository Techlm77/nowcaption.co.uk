// The bar at the top of every page: the name (a link home), then the page's sections.
import { $ } from "@xtia/jel";
import type { Link } from "../../content/types";
import { sectionNav } from "../sectionNav";
import "./header.css";

type HeaderOptions = { name: string; icon: string; nav: Link[] };

export function header({ name, icon, nav }: HeaderOptions) {
  const home = $.a({
    classes: "site-name",
    href: "/",
    content: [$.img({ src: icon, width: 28, height: 28, attribs: { alt: "" } }), $.span([name, $("span.tm", "™")])],
  });
  return $.header({ classes: "site-header", content: $("div.inner", [home, sectionNav(nav)]) });
}
