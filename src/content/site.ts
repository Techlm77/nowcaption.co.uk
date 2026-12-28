// The site as a whole: its name and address, the pages in the bar at the top, and the links and
// notices at the foot of every page.
import type { Link, Rich } from "./types";

export const site = {
  name: "NowCaption",
  url: "https://nowcaption.co.uk",
  author: "Techlm77",
  repo: "https://github.com/Techlm77/NowCaption",
  email: "techlm77@nowcaption.co.uk",
  icon: "/assets/nowcaption-icon.png",
  themeColour: "#0b0810",
  socialCard: {
    src: "/assets/social-card.png", width: 1200, height: 630,
    alt: "NowCaption: free, offline live captions for Linux, with a caption box showing recognised speech",
  },
};

/** the pages in the bar at the top of every page (the name on the left goes home) */
export const siteNav: Link[] = [
  { label: "Download", href: "/download/" },
  { label: "Features", href: "/features/" },
  { label: "Languages", href: "/languages/" },
  { label: "How it works", href: "/how-it-works/" },
  { label: "About", href: "/about/" },
  { label: "Help", href: "/help/" },
];

/** the link columns at the foot of every page */
export const footerGroups: { title: string; links: Link[] }[] = [
  {
    title: "NowCaption",
    links: siteNav,
  },
  {
    title: "Details",
    links: [
      { label: "On GitHub", href: site.repo },
      { label: "All releases", href: `${site.repo}/releases` },
      { label: "Benchmark methods", href: `${site.repo}/blob/main/benchmark/README.md` },
      { label: "Model card", href: `${site.repo}/blob/main/MODEL-CARD-v4.md` },
      { label: "Licences", href: `${site.repo}/blob/main/MODEL-LICENSES.md` },
    ],
  },
  {
    title: "Support",
    links: [
      { label: "Ko-fi", href: "https://ko-fi.com/techlm77" },
      { label: "GitHub Sponsors", href: "https://github.com/sponsors/Techlm77" },
    ],
  },
  {
    title: "More",
    links: [
      { label: "Privacy note", href: "/privacy/" },
      { label: "Official sources", href: "/notice/" },
      { label: "techlm77.co.uk", href: "https://techlm77.co.uk/" },
    ],
  },
];

/** the line under the name in the footer */
export const footerTagline = "Free, offline live captions for Linux, made by Techlm77.";

/** how to get in touch, under the tagline */
export const footerContact: Rich = ["Contact: ", { label: site.email, href: `mailto:${site.email}` }];

/** the trade mark and where the official NowCaption comes from, licences, other names (the small print) */
export const footerNotices: Rich[] = [
  [
    "NowCaption™ is a trademark of Techlm77, in use since ", { label: "11 October 2026", href: `${site.repo}/releases/tag/v1.0.0` },
    ". The official NowCaption only comes from GitHub, nowcaption.co.uk and techlm77.co.uk/nowcaption: see ",
    { label: "official sources", href: "/notice/" }, ".",
  ],
  "NowCaption is MIT licensed. Its speech model is a fine-tune of NVIDIA's FastConformer (CC-BY-4.0), and caption examples on this site use recordings from Mozilla Common Voice (CC0).",
  "Other product and company names on this site, such as Discord, Twitch, YouTube, Kick, NVIDIA, Whisper, Vosk, Moonshine, Parakeet, April-ASR and Live Captions, belong to their owners. They are used only to say what NowCaption works with and to report our own published test results. NowCaption is not affiliated with or endorsed by them.",
];

/** who built this website, in the bottom line of the footer */
export const footerCredit: Rich = [
  "Built with ", { label: "Aleta", href: "https://github.com/tiadrop" }, "’s ", { label: "Jel", href: "https://www.npmjs.com/package/@xtia/jel" },
  " and ", { label: "Timeline", href: "https://www.npmjs.com/package/@xtia/timeline" },
  " (MIT; ", { label: "licences", href: "/assets/licenses.txt" }, ") · ", { label: "source of this site", href: "https://github.com/Techlm77/nowcaption.co.uk" },
];
