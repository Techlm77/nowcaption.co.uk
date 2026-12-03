// What comes next: more languages, and translation.
import type { Section } from "../types";

export const future: Section = {
  id: "future",
  nav: "Future",
  title: "The future: more languages, and translation",
  blocks: [
    {
      note: [
        { strong: "Not available yet" },
        "Everything in this section is a future goal, not a feature. NowCaption recognises English speech only.",
      ],
    },
    { p: "The goal is to let you choose two things: the language someone is speaking, and the language you want to read. For example, Spanish speech shown as English captions, or German speech shown in Spanish, and other pairs as reliable local recognition and translation become practical." },
    { p: "An earlier experiment with translation wasn't accurate or reliable enough, so it was withdrawn. Some languages are harder than others: Japanese, for example, often leaves out words that the context supplies, which makes live translation especially difficult." },
    { p: "So languages will be added gradually, and each language or language pair only once it has been properly tested. It is better for NowCaption to support a few languages reliably than to advertise dozens of unreliable ones." },
  ],
};
