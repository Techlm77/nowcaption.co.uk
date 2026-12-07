// The languages NowCaption is learning, each in a small card: its name, its status in words (the
// marker beside the words only repeats them), then whether it's being worked on, how many people
// asked for it, and the link to ask for it first.
import { $ } from "@xtia/jel";
import type { Language } from "../../content/types";
import { link } from "../link";
import { rich } from "../richText";
import "./languages.css";

type LanguagesOptions = { label: string };

export const languages = (list: Language[], { label }: LanguagesOptions) =>
  $.ul({ classes: "languages", attribs: { "aria-label": label }, content: list.map(language) });

function language({ name, state, status, expected, ask, asked, working, note }: Language) {
  const parts = [
    $("span.language-status", status),
    // the date part never splits across lines ("mid-" on one line, "December" on the next)
    expected ? $("span.language-expected", ["Expected ", $("span.language-when", expected)]) : null,
    note ? $("span.language-note", note) : null,
    working ? $("span.language-working", working) : null,
    asked ? $("span.language-asked", asked) : null,
    // the same words on every ready language, so screen readers also hear which one it's for
    ask ? link([rich(ask.label), $("span.sr-only", ` (${name})`)], ask.href, { classes: "language-ask" }) : null,
  ];
  // the spaces between the parts keep their words apart when the page is read as text
  return $.li({
    classes: ["language", state],
    content: [$("strong.language-name", name), parts.flatMap((part) => (part ? [" ", part] : []))],
  });
}
