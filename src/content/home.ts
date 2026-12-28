// The home page, kept short: the hero, what NowCaption is with its three main advantages, and a
// line about each of the other pages. Also its title and description, and what search engines are
// told about the app.
import { what } from "./sections/what";
import { buildDate, latest } from "../services/data";
import type { Card, Section } from "./types";

export { hero } from "./sections/hero";

export const title = "NowCaption: free, offline live captions for Linux";
export const description = "The official NowCaption™ website, by Techlm77: free, open-source live captions for Linux that run offline on your own computer, with no GPU and no subscription.";
export const updated = `Page last updated on ${buildDate}, for NowCaption ${latest.version}.`;

/** the three main advantages, in the words of the full list on the Help page (sections/prosCons.ts) */
const advantages: Card[] = [
  {
    title: "Offline and private",
    items: [
      "Works offline: speech is recognised on your computer.",
      "Private: audio never leaves your computer, and NowCaption goes online only when you download or update a language.",
    ],
  },
  {
    title: "No graphics card needed",
    items: [
      "Uses no GPU memory for recognition, leaving the graphics card to your games.",
      "Measured to be light: 7.2% of one CPU core for the speech model, and about 385 MB of memory for the whole app.",
    ],
  },
  {
    title: "Free and open source",
    items: [
      "Free: no account, no adverts, no subscription.",
      "Open source (MIT), with clean, modular code, a published model, benchmarks and per-clip results.",
    ],
  },
];

/** a line about each of the other pages */
const more: Section = {
  id: "more",
  title: "More about NowCaption",
  blocks: [
    {
      list: [
        [{ strong: { label: "Download", href: "/download/" } }, ": the Flatpak, with automatic updates, or the AppImage, with no installation, and the systems it is tested on."],
        [{ strong: { label: "Features", href: "/features/" } }, ": what it looks like, how to use it, what it costs a game while it captions, and NowCaption for OBS."],
        [{ strong: { label: "Languages", href: "/languages/" } }, ": every language NowCaption has, is learning or plans to learn, and how to ask for yours first."],
        [{ strong: { label: "How it works", href: "/how-it-works/" } }, ": every language model measured, the benchmarks, how it compares with other offline recognisers, and how the speech model was made."],
        [{ strong: { label: "About", href: "/about/" } }, ": why NowCaption was made, what people say about it, what comes next, and every release since 11 October 2026."],
        [{ strong: { label: "Help", href: "/help/" } }, ": answers to common questions, what to try when something isn't working, and its advantages and limitations."],
      ],
    },
    { actions: [{ label: "Download NowCaption", href: "/download/", primary: true }] },
  ],
};

export const sections: Section[] = [{ ...what, blocks: [...what.blocks, { cards: advantages }] }, more];

/** the facts for the page's SoftwareApplication data */
export const app = {
  dateCreated: "2026-10-11",
  description: "The official NowCaption, made by Techlm77: free, open-source live captions for the Linux desktop. NowCaption recognises speech in English and other languages from your computer's sound output or your microphone on your own computer, offline, and shows it as captions.",
  applicationCategory: "UtilitiesApplication",
  applicationSubCategory: "Live captioning (speech to text)",
  operatingSystem: "Linux",
  license: "https://github.com/Techlm77/NowCaption/blob/main/LICENSE",
  installUrl: "https://techlm77.github.io/NowCaption/nowcaption.flatpakref",
  softwareRequirements: "Linux on x86_64 or ARM64; Flatpak, or an AppImage on Ubuntu 22.04, Debian 12 or newer",
  processorRequirements: "Speech recognition runs on the CPU: 7.2% of one Ryzen 7 7800X3D core in sustained real-time use",
  memoryRequirements: "About 385 MB for the whole app after four minutes of listening, 436 MB at its peak (measured on the Flatpak with 1.2.0; the 1.2.2 caption pipeline uses about 20 MB less)",
  screenshot: "/assets/captions-1.2.0.png",
  featureList: [
    "Live captions from the computer's sound output or a microphone",
    "Speech recognised offline, on the computer's CPU; no GPU memory used",
    "Punctuation and capital letters",
    "Transcript window with search, copy and save; history kept for 7 days on the computer, or off",
    "Floating or docked captions on KDE Plasma, and with the AppImage on Hyprland, Sway and COSMIC",
    "Tested on 21 fresh, fully updated Linux systems",
  ],
  sameAs: ["https://github.com/Techlm77/NowCaption", "https://techlm77.co.uk/nowcaption/"],
};
