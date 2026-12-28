// The foot of every page: the name, how to get in touch and the link columns, the small print, then
// who built the site and when the page was last updated.
import { $ } from "@xtia/jel";
import type { Link, Rich } from "../../content/types";
import { link } from "../link";
import { rich } from "../richText";
import "./footer.css";

type LinkGroup = { title: string; links: Link[] };
type FooterOptions = {
  name: string; icon: string; tagline: Rich; contact?: Rich; groups: LinkGroup[]; notices: Rich[]; credit: Rich; updated: Rich;
};

export function footer({ name, icon, tagline, contact, groups, notices, credit, updated }: FooterOptions) {
  const brand = $("div.footer-brand", [
    $("p.footer-name", [$.img({ src: icon, width: 28, height: 28, attribs: { alt: "" } }), $.span([name, $("span.tm", "™")])]),
    $("p.footer-tagline", rich(tagline)),
    contact ? $("p.footer-tagline", rich(contact)) : null,
  ]);
  const columns = groups.map((g) => $("div.footer-group", [
    $("p.footer-title", g.title),
    $.ul(g.links.map((l) => $.li(link(rich(l.label), l.href)))),
  ]));
  return $.footer({
    classes: "site-footer",
    content: $("div.inner", [
      $("div.footer-top", [brand, $.nav({ classes: "footer-groups", attribs: { "aria-label": "More links" }, content: columns })]),
      $("div.footer-notices", notices.map((n) => $.p(rich(n)))),
      $("div.footer-bottom", [$.p(rich(credit)), $.p(rich(updated))]),
    ]),
  });
}
