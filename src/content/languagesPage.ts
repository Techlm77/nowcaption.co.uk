// The languages page: how many languages and how many are ready (from the training status, see
// sections/languages.ts), what every language pack has to pass, the languages that are available or
// being trained, and the ones planned after them. Links to nowcaption.co.uk/#languages land at its top.
// The plan is typed in by hand; a language moves from here to the training status when work on it starts.
import type { Block, Hero, Row, Section } from "./types";
import { askLink, list, overview, statusNote } from "./sections/languages";
import { languageProgress as progress } from "../services/data";
import { site } from "./site";

export const title = "Languages | NowCaption";
export const description = "Every language NowCaption has, is learning or plans to learn, and the checks each language pack must pass before it ships.";
export const updated = "The plan was last updated on 7 December 2026. The training status updates by itself.";

const ask = (name: string) => ({ label: "Ask for it first", href: askLink(name) });
const row = (name: string, note: string): Row => [name, note, ask(name)];

export const hero: Hero = {
  id: "languages",
  eyebrow: "Languages",
  title: "Every language NowCaption is learning",
  blocks: [
    {
      p: "Each language is its own small download, about 120 MB, and NowCaption only loads the one you choose. This page lists every language that's available, being trained or planned, and what each one has to pass before it ships.",
      style: "lead",
    },
    ...overview,
  ],
};

const checks: Section = {
  id: "checks",
  nav: "The checks",
  title: "The checks",
  blocks: [
    { p: "Every language has to pass the same checks as English before it's released:" },
    {
      list: [
        [{ strong: "Accuracy:" }, " fewer than 14 wrong words in every 100 on everyday speech, measured on whole videos the model has never heard. Chinese, Japanese, Korean and Thai are written without spaces between words, so their check counts characters instead: fewer than 12 wrong characters in every 100 for Chinese (Mandarin and Cantonese) and Thai, 14 for Japanese and 10 for Korean."],
        [{ strong: "Light on your computer:" }, " less than a fifth of one CPU core."],
        [{ strong: "Memory:" }, " under 380 MB."],
        [{ strong: "Download:" }, " under 150 MB."],
        [{ strong: "Checked by people too" }, " (since 29 December 2026): on recordings that people transcribed, such as FLEURS and Common Voice, fewer than 25 wrong words in every 100 on average (characters for the languages above that count characters). This is read speech with rare names and numbers, harder than everyday speech, so the limit is higher; it makes sure a pack does not just copy the machine transcripts it learned from. A new version of a language must also never do worse here than the one it replaces."],
      ],
    },
    { p: "Every pack is trained only from recordings that are free to use, under the CC0, CC BY or Apache-2.0 licences, so the finished packs can be shared freely too (CC BY 4.0). A language is only released once it passes every check, so the order can change, and asking for a language moves it up." },
    { p: "The research for each new language (which recordings and tools are openly licensed, and what's special about how the language is written) is gathered with Qwen4-35B-A3B, an open model running locally on our own computer, and checked before anything is used." },
  ],
};

// What each next language starts from or needs (shown on its card; the order and dates come from the training status)
const notes: Record<string, string> = {
  "Chinese (Mandarin)": "Moved to the front because it was asked for; counts characters.",
  "Slovak": "Close to Czech, so it can start from the Czech pack.",
  "Croatian": "An openly licensed starting model already exists for it.",
  "Bulgarian": "Works in NowCaption 1.2.5 or newer. Everyday online speech, parliament speech and read speech, in Cyrillic.",
  "Turkish": "Thousands of hours of openly licensed recordings.",
  "Indonesian": "Works in NowCaption 1.2.5 or newer. Everyday online speech and read speech, in Indonesian's own spelling.",
  "Vietnamese": "Works in NowCaption 1.2.5 or newer. Everyday online speech and read speech.",
  "Catalan": "Thousands of hours of donated recordings, and it can start from the Spanish pack.",
  "Hindi": "About 1,800 hours of openly licensed videos with subtitles; needs NowCaption 1.2.27 or newer, which brings a font for its script.",
  "Estonian": "Can start from the Finnish pack.",
  "Latvian": "Many donated recordings of read speech.",
  "Lithuanian": "Works in NowCaption 1.2.5 or newer. Everyday online speech, parliament speech and read speech.",
  "Slovenian": "Can start from a Croatian starting model.",
  "Norwegian (Bokmål)": "Can start from the Danish or Swedish pack.",
  "Arabic": "Needs NowCaption 1.2.16 or newer; reads right to left. Modern Standard Arabic and everyday online speech.",
  "Japanese": "Thousands of hours of openly licensed recordings; counts characters.",
  "Korean": "Thousands of hours of openly licensed recordings; counts characters.",
  "Thai": "An openly licensed starting model exists; counts characters.",
};
// What an available language needs (shown on its card)
const readyNotes: Record<string, string> = {
  "Chinese (Mandarin)": "Needs NowCaption 1.2.6 or newer.",
  "Persian": "Needs NowCaption 1.2.16 or newer; reads right to left.",
  "Hebrew": "Needs NowCaption 1.2.16 or newer; reads right to left. A first version.",
  "Japanese": "Needs NowCaption 1.2.18 or newer, which brings its own Japanese font.",
  "Arabic": "Needs NowCaption 1.2.16 or newer; reads right to left.",
  "Hindi": "Needs NowCaption 1.2.27 or newer, which brings a font for its script.",
  "Vietnamese": "Puts punctuation in about 4 of 10 lines of everyday speech, so many caption lines end without a full stop. Capitals with two marks (Ỗ, Ễ) show whole from NowCaption 1.2.35.",
};
const withNotes = list.map((language) => ({ ...language, note: (language.state === "ready" ? readyNotes : notes)[language.name] }));
const group = (state: string, h3: string, id: string, label: string): Block[] => {
  const languages = withNotes.filter((language) => language.state === state);
  return languages.length ? [{ h3, id } as Block, { languages, label } as Block] : [];
};

const now: Section = {
  id: "now",
  nav: "All languages",
  title: "Every language, and how far along it is",
  blocks: [
    { p: "English is built in. The languages below are trained one at a time, in this order. Expected dates are worked out from how long the other languages took, so they're a guide, not a promise." },
    ...(progress
      ? [
          ...group("ready", "Available now", "available", "Languages available now"),
          ...group("training", "Training now", "training", "The language being trained now"),
          ...group("next", "Up next, in order", "next", "Languages up next, in order"),
          ...group("waiting", "On hold", "on-hold", "Languages on hold"),
          ...statusNote,
        ]
      : [{ p: ["The current status is on ", { label: "GitHub", href: `${site.repo}/releases/tag/language-packs` }, "."] } as Block]),
  ],
};

const later: Section = {
  id: "later",
  nav: "Waiting",
  title: "Waiting for more recordings",
  blocks: [
    { p: "There aren't yet enough freely licensed recordings of everyday speech in these languages to pass the checks. As more are shared, they move up." },
    {
      table: {
        id: "waiting-list",
        caption: "Waiting for more recordings",
        columns: ["Language", "Note", "Want it sooner?"],
        rows: [
          row("Welsh", "Donated recordings help most."),
          row("Irish", "Donated recordings help most."),
          row("Maltese", "Donated recordings help most."),
        ],
      },
    },
    {
      p: [
        "You can help any language: reading a few sentences aloud for ",
        { label: "Mozilla Common Voice", href: "https://commonvoice.mozilla.org/" },
        " adds free recordings that anyone can use, NowCaption included.",
      ],
    },
  ],
};

const missing: Section = {
  id: "missing",
  title: "Don't see your language?",
  blocks: [
    {
      p: [
        "Ask for it on ",
        { label: "GitHub", href: `${site.repo}/issues/new?template=language-request.yml` },
        " (you'll need a free GitHub account). Every request is read, and the most asked-for languages move up the list.",
      ],
    },
  ],
};

export const sections: Section[] = [checks, now, later, missing];
