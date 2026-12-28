// The Help page: the FAQ (also given to search engines, see pages/help.ts), what to try when
// something isn't working (sections/install.ts), and the advantages and limitations.
import type { Hero, Section } from "./types";
import { faq } from "./sections/faq";
import { help } from "./sections/install";
import { prosCons } from "./sections/prosCons";
import { buildDate, latest } from "../services/data";

export { questions } from "./sections/faq";

export const title = "Help | NowCaption";
export const description = "Answers to common questions about NowCaption, what to try when something isn't working, and its advantages and limitations.";
export const updated = `Page last updated on ${buildDate}, for NowCaption ${latest.version}.`;

export const sections: Section[] = [faq, help, prosCons];

export const hero: Hero = {
  eyebrow: "Help",
  title: "Help with NowCaption",
  blocks: [
    { p: "Answers to common questions, what to try when something isn't working, and NowCaption's advantages and limitations.", style: "lead" },
  ],
};
