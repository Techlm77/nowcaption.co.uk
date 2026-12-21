// The home page: its title and description, the sections in the order they're shown, and what
// search engines are told about the app.
import { benchmarks } from "./sections/benchmarks";
import { compared } from "./sections/compared";
import { faq } from "./sections/faq";
import { future } from "./sections/future";
import { gamers } from "./sections/gamers";
import { install } from "./sections/install";
import { languages } from "./sections/languages";
import { modelsSection } from "./sections/models";
import { obs } from "./sections/obs";
import { prosCons } from "./sections/prosCons";
import { reviews } from "./sections/reviews";
import { story } from "./sections/story";
import { training } from "./sections/training";
import { what } from "./sections/what";
import { buildDate, latest } from "../services/data";
import type { Section } from "./types";

export { hero } from "./sections/hero";
export { questions } from "./sections/faq";

export const title = "NowCaption: free, offline live captions for Linux";
export const description = "The official NowCaption™ website, by Techlm77: free, open-source live captions for Linux that run offline on your own computer, with no GPU and no subscription.";
export const updated = `Page last updated on ${buildDate}, for NowCaption ${latest.version}.`;

// Languages is left out until there is a training status to show (see sections/languages.ts)
export const sections: Section[] = [
  what, install, reviews, gamers, obs, compared, benchmarks, training, prosCons, story, ...(languages ? [languages] : []), ...(modelsSection ? [modelsSection] : []), future, faq,
];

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
