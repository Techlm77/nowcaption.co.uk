// The official-sources notice: where the real NowCaption comes from, that other uses of the name
// aren't connected to it, and the dated history of the name (with Internet Archive copies).
// It names nobody and compares nothing: it is only about NowCaption itself.
import type { Hero, Section } from "./types";
import { site } from "./site";

export const title = "Official sources | NowCaption";
export const description = "Where the official NowCaption comes from, and the history of its name since its first release on 11 October 2026.";
export const updated = "Notice last updated on 5 December 2026.";

const archive = (stamp: string, url: string) => `https://web.archive.org/web/${stamp}/${url}`;

export const hero: Hero = {
  eyebrow: "Notice",
  title: "NowCaption™: official sources",
  blocks: [
    {
      p: "NowCaption™ is free, open-source live-caption software for Linux, made by Techlm77 in the United Kingdom. It shows captions for any audio on your desktop, such as videos, calls, streams and games, or for your microphone, and it recognises speech entirely on your own computer. It has been called NowCaption since its first release on 11 October 2026.",
      style: "lead",
    },
  ],
};

export const sections: Section[] = [
  {
    id: "sources",
    title: "Where NowCaption comes from",
    blocks: [
      { p: "NowCaption is only published in these places:" },
      {
        list: [
          [{ strong: "nowcaption.co.uk" }, ": this website"],
          [{ strong: { label: "github.com/Techlm77/NowCaption", href: site.repo } }, ": the source code and every download (Flatpak, AppImage, speech models and language packs)"],
          [{ strong: { label: "techlm77.co.uk/nowcaption", href: "https://techlm77.co.uk/nowcaption/" } }, ": Techlm77’s own page about it"],
        ],
      },
      { p: "Listings elsewhere, such as the AppImage catalogue, link back to these." },
      { p: "Anyone can use, change and share NowCaption’s code under the MIT licence, and forks are welcome. Please just make clear that yours is a fork, and don’t present it as the official NowCaption." },
      { p: "NowCaption is free. It never asks you to pay, create an account or sign in." },
    ],
  },
  {
    id: "other-names",
    title: "Not connected with other names",
    blocks: [
      { p: "NowCaption is not made by, connected with or endorsed by any other website, app, online service or social media account that uses the name NowCaption or a similar name. If something says it is NowCaption but isn’t listed above, it isn’t made by Techlm77." },
    ],
  },
  {
    id: "history",
    title: "History of the name",
    blocks: [
      { p: "Dated copies kept by the Internet Archive, independent of this website:" },
      {
        timeline: [
          {
            title: "11 October 2026",
            text: [
              "NowCaption 1.0.0 published on GitHub. Archived: ",
              { label: "the repository record", href: archive("20261130180002", "https://api.github.com/repos/Techlm77/NowCaption") },
              " (created 11 October 2026, 16:37 UTC) and ",
              { label: "version 1.0.0", href: archive("20261130175554", "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.0") }, ".",
            ],
          },
          {
            title: "24 October 2026",
            text: ["Proposed for the AppImage catalogue, where it is listed at ", { label: "appimage.github.io/NowCaption", href: "https://appimage.github.io/NowCaption/" }, "."],
          },
          {
            title: "27 October 2026",
            text: [
              "NowCaption 1.2.0 with its own speech model, and the first NowCaption video. Archived the same day: ",
              { label: "the video page", href: archive("20261027101003", "https://www.youtube.com/watch?v=PL9c9ltI-yI") }, ".",
            ],
          },
          {
            title: "4 December 2026",
            text: [
              "NowCaption 1.2.5, with 13 more languages. Every version: ",
              { label: "the history page", href: "/history/" }, " and ",
              { label: "all releases on GitHub", href: `${site.repo}/releases` }, ".",
            ],
          },
        ],
      },
    ],
  },
  {
    id: "unsure",
    title: "Not sure?",
    blocks: [
      { p: ["If you’re not sure whether something is really NowCaption, ask on ", { label: "GitHub", href: `${site.repo}/issues` }, "."] },
    ],
  },
];
