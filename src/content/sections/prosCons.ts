// Advantages and limitations.
import type { Rich, Section } from "../types";
import { languageProgress } from "../../services/data";
import { plural } from "../../services/format";

const total = languageProgress?.total;
const ready = languageProgress?.ready ?? 0;
const learning = (total ?? 0) - ready;
const englishOnly: Rich = ready
  ? [`English and ${ready} more ${plural(ready, "language", "languages")} so far, with no translation between them yet`,
     ...(learning ? ["; ", { label: `${learning} more ${plural(learning, "is", "are")} on the way`, href: "#languages" }] : []), "."]
  : total
  ? ["English only for now; ", { label: `${total} more ${plural(total, "language is", "languages are")} on the way`, href: "#languages" }, "."]
  : "English only.";

export const prosCons: Section = {
  id: "pros-cons",
  nav: "Pros and cons",
  title: "Advantages and limitations",
  blocks: [
    {
      cards: [
        {
          title: "Advantages",
          items: [
            "Works offline: speech is recognised on your computer.",
            "Private: audio never leaves your computer, and NowCaption goes online only when you download or update a language.",
            "Free: no account, no adverts, no subscription.",
            "Uses no GPU memory for recognition, leaving the graphics card to your games.",
            "Measured to be light: 7.2% of one CPU core for the speech model, and about 385 MB of memory for the whole app.",
            "Fast streaming English captions: a typical word shows about 0.2 s after it is spoken.",
            "About a quarter fewer mistakes than 1.1.x in continuous use (17.3% → 13.0%).",
            "Open source (MIT), with clean, modular code, a published model, benchmarks and per-clip results.",
            "Made for the Linux desktop: floating or docked captions, a transcript and history.",
          ],
        },
        {
          title: "Limitations",
          items: [
            englishOnly,
            "Mistakes still happen: about 13 words in 100 on everyday speech.",
            "A short sentence straight after a pause can show slightly later than in 1.1.x.",
            "Strong accents, overlapping voices, music and noisy recordings reduce accuracy; sung lyrics are mostly wrong.",
            "Results vary with your hardware and your audio.",
            "Its effect on game frame rates hasn't been measured yet.",
            "No captions inside a VR headset: they appear on your desktop.",
            "Two of the 1.2.0 targets are still missed (word errors and delay); the CPU target is met since 1.2.2.",
            "A word said several times in a row can occasionally show one copy fewer than was said.",
            "Older and low-end CPUs haven't been tested enough.",
          ],
        },
      ],
    },
  ],
};
