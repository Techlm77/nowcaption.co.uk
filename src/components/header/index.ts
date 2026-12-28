// The bar at the top of every page: the name (a link home), then the site's pages, with the one
// you're on (`current`, its address) marked.
import { $ } from "@xtia/jel";
import type { Link } from "../../content/types";
import { sectionNav } from "../sectionNav";
import "./header.css";

type HeaderOptions = { name: string; icon: string; nav: Link[]; current?: string };

export function header({ name, icon, nav, current }: HeaderOptions) {
  const home = $.a({
    classes: "site-name",
    href: "/",
    content: [$.img({ src: icon, width: 28, height: 28, attribs: { alt: "" } }), $.span([name, $("span.tm", "™")])],
  });
  return $.header({ classes: "site-header", content: $("div.inner", [home, sectionNav(nav, current)]) });
}
