// The foot of every page: links, the notices, and when the page was last updated.
import { $ } from "@xtia/jel";
import type { Link, Rich } from "../../content/types";
import { link } from "../link";
import { rich } from "../richText";
import "./footer.css";

type FooterOptions = { links: Link[]; notices: Rich[]; updated: Rich };

export function footer({ links, notices, updated }: FooterOptions) {
  return $.footer({
    classes: "site-footer",
    content: $("div.inner", [
      $("ul.footer-links", links.map((l) => $.li(link(rich(l.label), l.href)))),
      notices.map((n) => $.p(rich(n))),
      $("p.muted.small", rich(updated)),
    ]),
  });
}
