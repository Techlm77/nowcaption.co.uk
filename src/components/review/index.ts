// Reviews from the software centres: stars, the reviewer's summary and words, and who wrote it.
import { $ } from "@xtia/jel";
import type { Review } from "../../content/types";
import { longDate } from "../../services/format";
import "./review.css";

export const reviews = (list: Review[]) => $("div.reviews", list.map(review));

function review({ stars, summary, text, author, distro, version, date }: Review) {
  return $("article.review", [
    $("p.review-stars", [
      $.span({ attribs: { "aria-hidden": "true" }, content: "★".repeat(stars) + "☆".repeat(5 - stars) }),
      $("span.sr-only", `${stars} out of 5 stars`),
    ]),
    $.h3(summary),
    $.blockquote($.p(text)),
    $("p.review-meta", `${author} · ${distro} · NowCaption ${version} · ${longDate(date)}`),
  ]);
}
