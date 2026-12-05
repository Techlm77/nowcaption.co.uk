// The languages page: what every language pack has to pass, the languages that are available or
// being trained (from the training status, as on the home page), and the ones planned after them.
// The plan is typed in by hand; a language moves from here to the training status when work on it starts.
import type { Block, Hero, Row, Section } from "./types";
import { askLink, list } from "./sections/languages";
import { languageProgress as progress } from "../services/data";
import { site } from "./site";

export const title = "Languages | NowCaption";
export const description = "Every language NowCaption has, is learning or plans to learn, and the four checks each language pack must pass before it ships.";
export const updated = "The plan was last updated on 5 December 2026. The training status updates by itself.";

const ask = (name: string) => ({ label: "Ask for it first", href: askLink(name) });
const row = (name: string, note: string): Row => [name, note, ask(name)];

export const hero: Hero = {
  eyebrow: "Languages",
  title: "Every language NowCaption is learning",
  blocks: [
    {
      p: "Each language is its own small download, about 120 MB, and NowCaption only loads the one you choose. This page lists every language that's available, being trained or planned, and what each one has to pass before it ships.",
      style: "lead",
    },
  ],
};

const checks: Section = {
  id: "checks",
  nav: "The checks",
  title: "The four checks",
  blocks: [
    { p: "Every language has to pass the same four checks as English before it's released:" },
    {
      list: [
        [{ strong: "Accuracy:" }, " fewer than 14 wrong words in every 100 on everyday speech, measured on whole videos the model has never heard."],
        [{ strong: "Light on your computer:" }, " less than a fifth of one CPU core."],
        [{ strong: "Memory:" }, " under 380 MB."],
        [{ strong: "Download:" }, " under 150 MB."],
      ],
    },
    { p: "Every pack is trained only from recordings that are free to use, under the CC0, CC BY or Apache-2.0 licences, so the finished packs can be shared freely too (CC BY 4.0). A language is only released once it passes all four checks, so the order below can change, and asking for a language moves it up." },
  ],
};

const now: Section = {
  id: "now",
  nav: "Available",
  title: "Available and being trained",
  blocks: [
    { p: "English is built in. These are the other languages, and how far along each one is:" },
    ...(progress
      ? [{ languages: list, label: "The languages available now or being trained" } as Block]
      : [{ p: ["The current status is on ", { label: "GitHub", href: `${site.repo}/releases/tag/language-packs` }, "."] } as Block]),
  ],
};

const planned: Section = {
  id: "planned",
  nav: "Planned",
  title: "Planned next",
  blocks: [
    { p: "Roughly in this order. Each of these has enough freely licensed recordings, or a good starting point, to aim for the four checks." },
    {
      table: {
        id: "planned-next",
        caption: "Planned next, in order",
        columns: ["Language", "Why it's next", "Want it sooner?"],
        rows: [
          row("Slovak", "Close to Czech, so it can start from the Czech pack."),
          row("Croatian", "An openly licensed starting model already exists for it."),
          row("Bulgarian", "Can start from the Russian or Ukrainian pack."),
          row("Turkish", "Thousands of hours of openly licensed recordings."),
          row("Indonesian", "Thousands of hours of openly licensed recordings."),
          row("Vietnamese", "Thousands of hours of openly licensed recordings."),
          row("Catalan", "Thousands of hours of donated recordings, and it can start from the Spanish pack."),
          row("Hindi", "An openly licensed starting model already exists for it."),
        ],
      },
    },
  ],
};

const later: Section = {
  id: "later",
  nav: "Later",
  title: "After that",
  blocks: [
    { h3: "To try", id: "to-try" },
    { p: "There are fewer freely licensed recordings of everyday speech for these so far. Each one will be tried, and the four checks decide when it's ready." },
    {
      table: {
        id: "to-try-list",
        caption: "To try",
        columns: ["Language", "Note", "Want it sooner?"],
        rows: [
          row("Estonian", "Can start from the Finnish pack."),
          row("Latvian", "Many donated recordings of read speech."),
          row("Lithuanian", "Mostly recordings of formal speech so far."),
          row("Slovenian", "Can start from a Croatian starting model."),
          row("Norwegian (Bokmål)", "Can start from the Danish or Swedish pack."),
          row("Arabic", "Modern Standard Arabic first; an openly licensed starting model exists."),
          row("Persian", "An openly licensed starting model exists."),
        ],
      },
    },
    { h3: "Need a different accuracy check", id: "different-check" },
    { p: "These are written without spaces between words, so the accuracy check has to count characters instead of words. That check is being worked out first, so they come a little later." },
    {
      table: {
        id: "different-check-list",
        caption: "Need a different accuracy check",
        columns: ["Language", "Note", "Want it sooner?"],
        rows: [
          row("Japanese", "Thousands of hours of openly licensed recordings."),
          row("Korean", "Thousands of hours of openly licensed recordings."),
          row("Thai", "An openly licensed starting model exists."),
          row("Chinese (Mandarin)", "Freely licensed recordings are mostly read speech so far."),
        ],
      },
    },
    { h3: "Waiting for more recordings", id: "waiting" },
    { p: "There aren't yet enough freely licensed recordings of everyday speech in these languages to pass the four checks. As more are shared, they move up." },
    {
      table: {
        id: "waiting-list",
        caption: "Waiting for more recordings",
        columns: ["Language", "Note", "Want it sooner?"],
        rows: [
          row("Welsh", "Donated recordings help most."),
          row("Irish", "Donated recordings help most."),
          row("Maltese", "Donated recordings help most."),
          row("Hebrew", "Donated recordings help most."),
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

export const sections: Section[] = [checks, now, planned, later, missing];
