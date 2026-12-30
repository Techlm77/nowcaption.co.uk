// The About page: why NowCaption was made, what people say, who shaped it, what comes next, and its history (the
// milestones and every release, from content/history.ts; /history/ sends its visitors here).
import type { Block, Hero, Section } from "./types";
import * as history from "./history";
import { future } from "./sections/future";
import { reviews } from "./sections/reviews";
import { story } from "./sections/story";
import { thanks } from "./sections/thanks";

export const title = "About | NowCaption";
export const description = "Why NowCaption was made, what people say about it, what comes next, and every release and milestone since its first release on 11 October 2026, each linked to a public record.";
export const updated = history.updated;

// the history's own introduction goes at the start of its milestones
const [milestones, ...rest] = history.sections;
const historyIntro = history.hero.blocks.map((b): Block => ("p" in b ? { p: b.p } : b));

export const sections: Section[] = [
  story, reviews, thanks, future,
  { ...milestones, blocks: [...historyIntro, ...milestones.blocks] },
  ...rest,
];

export const hero: Hero = {
  eyebrow: history.hero.eyebrow,
  title: "About NowCaption",
  blocks: [
    { p: "Why NowCaption was made, what people say about it, who shaped it, what comes next, and how it has grown since its first release on 11 October 2026.", style: "lead" },
  ],
};
