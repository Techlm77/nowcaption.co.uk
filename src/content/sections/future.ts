// What comes next: more languages, and translation.
import type { Rich, Section } from "../types";
import { languageProgress } from "../../services/data";
import { plural } from "../../services/format";

// Translation isn't here yet; with languages ready, how they work meanwhile (or that the first step is under way)
const total = languageProgress?.total;
const ready = languageProgress?.ready;
const notYet: Rich = [
  { strong: "Not available yet" },
  ...(ready ? [
    `Translation is still in development. Since NowCaption 1.2.5, each of its ${ready + 1} languages works the way English always has: choose the language of the videos, calls and games you listen to, and the captions are written in that language, such as Spanish captions for Spanish videos (see `,
    { label: "Languages", href: "#languages" },
    ").",
  ] : total ? [
    `Everything in this section is a future goal, not a feature: for now, NowCaption recognises English speech only. The first step is under way, though: NowCaption is learning ${total} more ${plural(total, "language", "languages")} (see `,
    { label: "Languages", href: "#languages" },
    ").",
  ] : ["Everything in this section is a future goal, not a feature. NowCaption recognises English speech only."]),
];

export const future: Section = {
  id: "future",
  nav: "Future",
  title: "The future: more languages, and translation",
  blocks: [
    { note: notYet },
    { p: "The goal is to let you choose two things: the language someone is speaking, and the language you want to read. For example, Spanish speech shown as English captions, or German speech shown in Spanish, and other pairs as reliable local recognition and translation become practical." },
    { p: "An earlier experiment with translation wasn't accurate or reliable enough, so it was withdrawn. Some languages are harder than others: Japanese, for example, often leaves out words that the context supplies, which makes live translation especially difficult." },
    { p: "So languages will be added gradually, and each language or language pair only once it has been properly tested. It is better for NowCaption to support a few languages reliably than to advertise dozens of unreliable ones." },
  ],
};
