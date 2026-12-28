// The Download page: every way to install NowCaption, and where it runs (sections/install.ts).
import type { Hero, Section } from "./types";
import { hero as homeHero } from "./sections/hero";
import { install } from "./sections/install";
import { site } from "./site";
import { buildDate, latest } from "../services/data";

export const title = "Download | NowCaption";
export const description = "How to install NowCaption on Linux: the Flatpak, with automatic updates, or the AppImage, with no installation, and the systems it is tested on.";
export const updated = `Page last updated on ${buildDate}, for NowCaption ${latest.version}.`;

export const hero: Hero = {
  eyebrow: homeHero.eyebrow,
  title: "Download NowCaption",
  blocks: [
    { p: "Two ways to install it on Linux: the Flatpak, with automatic updates, or the AppImage, with no installation.", style: "lead" },
    {
      actions: [
        { label: "Flatpak (recommended)", href: "#install-flatpak", primary: true },
        { label: "AppImage", href: "#install-appimage" },
        { label: "All releases on GitHub", href: `${site.repo}/releases` },
      ],
    },
  ],
};

export const sections: Section[] = [
  {
    ...install,
    blocks: [
      ...install.blocks,
      { h3: "Once it's installed", id: "installed" },
      {
        list: [
          ["How to use it: ", { label: "Using it", href: "/features/#use" }, "."],
          ["Something not working? See ", { label: "If something isn't working", href: "/help/#help" }, "."],
          ["Captions on your stream: ", { label: "NowCaption for OBS", href: "/features/#obs" }, ", for OBS Studio on Windows, macOS and Linux."],
        ],
      },
    ],
  },
];
