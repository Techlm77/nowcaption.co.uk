// The site as a whole: its name and address, and the links and notices at the foot of every page.
import type { Link, Rich } from "./types";

export const site = {
  name: "NowCaption",
  url: "https://nowcaption.co.uk",
  author: "Techlm77",
  repo: "https://github.com/Techlm77/NowCaption",
  icon: "/assets/nowcaption-icon.png",
  themeColour: "#0b0810",
  socialCard: {
    src: "/assets/social-card.png", width: 1200, height: 630,
    alt: "NowCaption: free, offline live captions for Linux, with a caption box showing recognised speech",
  },
};

export const footerLinks: Link[] = [
  { label: "NowCaption on GitHub", href: site.repo },
  { label: "All releases", href: `${site.repo}/releases` },
  { label: "NowCaption history", href: "/history/" },
  { label: "Support NowCaption on Ko-fi", href: "https://ko-fi.com/techlm77" },
  { label: "GitHub Sponsors", href: "https://github.com/sponsors/Techlm77" },
  { label: "Benchmark methods", href: `${site.repo}/blob/main/benchmark/README.md` },
  { label: "Model card", href: `${site.repo}/blob/main/MODEL-CARD-v4.md` },
  { label: "Licences", href: `${site.repo}/blob/main/MODEL-LICENSES.md` },
  { label: "techlm77.co.uk", href: "https://techlm77.co.uk/" },
  { label: "Privacy note", href: "/privacy/" },
];

/** licences, the trade mark, where the official NowCaption comes from, other names, this site's code */
export const footerNotices: Rich[] = [
  "NowCaption is MIT licensed. Its speech model is a fine-tune of NVIDIA's FastConformer, under CC-BY-4.0. Caption examples on this site use recordings from Mozilla Common Voice (CC0).",
  ["NowCaption™ is a trademark of Techlm77, in use since ", { label: "11 October 2026", href: `${site.repo}/releases/tag/v1.0.0` }, "."],
  [
    "The official NowCaption is only available from ", { label: "GitHub", href: site.repo },
    ", nowcaption.co.uk and ", { label: "techlm77.co.uk/nowcaption", href: "https://techlm77.co.uk/nowcaption/" },
    ". Other websites or apps using the NowCaption name are not made by Techlm77 and are not connected to this project. Anyone can use, change and share NowCaption’s code under the MIT licence, and forks are welcome. Please just make clear that yours is a fork, and don’t present it as the official NowCaption.",
  ],
  "Other product and company names on this site, such as Discord, NVIDIA, Whisper, Vosk, Moonshine, Parakeet, April-ASR and Live Captions, belong to their owners. They are used only to say what NowCaption works with and to report our own published test results. NowCaption is not affiliated with or endorsed by them.",
  [
    "This website is built with ", { label: "Aleta", href: "https://github.com/tiadrop" }, "’s libraries ", { label: "Jel", href: "https://www.npmjs.com/package/@xtia/jel" },
    " and ", { label: "Timeline", href: "https://www.npmjs.com/package/@xtia/timeline" },
    " (MIT; ", { label: "licences", href: "/assets/licenses.txt" },
    ") and published from ", { label: "its own repository", href: "https://github.com/Techlm77/nowcaption.co.uk" }, " on GitHub.",
  ],
];
