// The history page: milestones, and every release. Releases newer than the table are added from
// GitHub at build time (services/data.ts), so a new version shows up here by itself.
import type { Hero, Row, Section } from "./types";
import { buildDate, releaseName, releases } from "../services/data";
import { shortDateTime } from "../services/format";

export const title = "NowCaption history";
export const description = "How NowCaption grew from its first release on 11 October 2026: every release and milestone, each linked to a public record.";
export const updated = `Page last updated on ${buildDate}.`;

/** the releases typed in by hand, up to `listedUntil`; three early ones no longer have release pages */
const listedUntil = "2026-11-16T12:50:34Z";
const listed: Row[] = [
  [
    "11 Oct 2026, 17:01 UTC",
    [{ label: "NowCaption 1.0.0", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.0" }, " ", { small: "(tag only; its release page was removed later)" }],
  ],
  [
    "11 Oct 2026, 17:46 UTC",
    [{ label: "NowCaption 1.0.1", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.1" }, " ", { small: "(tag only; its release page was removed later)" }],
  ],
  [
    "11 Oct 2026, 19:18 UTC",
    [{ label: "NowCaption 1.0.2", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.2" }, " ", { small: "(tag only; its release page was removed later)" }],
  ],
  ["11 Oct 2026, 20:39 UTC", { label: "Speech model v1 (CC-BY-4.0)", href: "https://github.com/Techlm77/NowCaption/releases/tag/models-v1" }],
  ["11 Oct 2026, 20:43 UTC", { label: "NowCaption 1.0.4", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.4" }],
  ["11 Oct 2026, 23:44 UTC", { label: "NowCaption 1.0.5", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.5" }],
  ["12 Oct 2026, 00:08 UTC", { label: "NowCaption 1.0.6", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.6" }],
  ["12 Oct 2026, 01:29 UTC", { label: "NowCaption 1.0.7", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.7" }],
  ["12 Oct 2026, 01:58 UTC", { label: "NowCaption 1.0.8", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.8" }],
  ["12 Oct 2026, 03:40 UTC", { label: "NowCaption 1.0.9", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.9" }],
  ["12 Oct 2026, 04:49 UTC", { label: "NowCaption 1.1.0", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.0" }],
  ["12 Oct 2026, 06:31 UTC", { label: "NowCaption 1.1.1", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.1" }],
  ["13 Oct 2026, 15:48 UTC", { label: "NowCaption 1.1.2", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.2" }],
  ["13 Oct 2026, 17:08 UTC", { label: "NowCaption 1.1.3", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.3" }],
  ["13 Oct 2026, 20:50 UTC", { label: "NowCaption 1.1.4", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.4" }],
  ["16 Oct 2026, 17:09 UTC", { label: "NowCaption 1.1.5", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.5" }],
  ["23 Oct 2026, 03:04 UTC", { label: "Speech model v2 (CC-BY-4.0)", href: "https://github.com/Techlm77/NowCaption/releases/tag/models-v2" }],
  ["23 Oct 2026, 03:10 UTC", { label: "NowCaption 1.1.6", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.6" }],
  ["23 Oct 2026, 08:45 UTC", { label: "NowCaption 1.1.7", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.7" }],
  ["23 Oct 2026, 13:09 UTC", { label: "NowCaption 1.1.8", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.8" }],
  ["23 Oct 2026, 16:15 UTC", { label: "NowCaption 1.1.9", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.9" }],
  ["24 Oct 2026, 04:25 UTC", { label: "NowCaption 1.1.10", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.10" }],
  ["24 Oct 2026, 07:05 UTC", { label: "NowCaption 1.1.11", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.11" }],
  ["24 Oct 2026, 08:57 UTC", { label: "NowCaption 1.1.12", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.12" }],
  ["24 Oct 2026, 10:28 UTC", { label: "NowCaption 1.1.13", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.13" }],
  ["24 Oct 2026, 11:12 UTC", { label: "NowCaption 1.1.14", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.14" }],
  ["24 Oct 2026, 14:46 UTC", { label: "NowCaption 1.1.15", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.15" }],
  ["24 Oct 2026, 17:16 UTC", { label: "NowCaption 1.1.16", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.16" }],
  ["27 Oct 2026, 02:08 UTC", { label: "Speech model v3 (CC-BY-4.0)", href: "https://github.com/Techlm77/NowCaption/releases/tag/models-v3" }],
  ["27 Oct 2026, 02:12 UTC", { label: "NowCaption 1.2.0", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.2.0" }],
  ["27 Oct 2026, 09:28 UTC", { label: "NowCaption 1.2.1", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.2.1" }],
  ["29 Oct 2026, 07:09 UTC", { label: "Speech model v4 (CC-BY-4.0)", href: "https://github.com/Techlm77/NowCaption/releases/tag/models-v4" }],
  ["29 Oct 2026, 07:14 UTC", { label: "NowCaption 1.2.2", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.2.2" }],
  ["15 Nov 2026, 17:59 UTC", { label: "NowCaption 1.2.3", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.2.3" }],
  ["16 Nov 2026, 12:50 UTC", { label: "NowCaption 1.2.4", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.2.4" }],
];
const newer: Row[] = releases
  .filter((r) => r.published > listedUntil)
  .map((r) => [shortDateTime(r.published), { label: releaseName(r), href: r.url }]);
const releaseRows = [...listed, ...newer];
export const releaseCount = releaseRows.length;

export const hero: Hero = {
  eyebrow: `${releaseCount} releases since 11 October 2026`,
  title: "NowCaption history",
  blocks: [
    { p: "How NowCaption grew, from its first release on 11 October 2026 to today. Every date below comes from a public record that anyone can check, and the most important ones also have a saved copy on the Internet Archive’s Wayback Machine (or on archive.today, for Reddit, which the Wayback Machine can’t save).", style: "lead" },
  ],
};

export const sections: Section[] = [
  {
    id: "milestones",
    nav: "Milestones",
    title: "Milestones",
    blocks: [
      {
        table: {
          id: "milestones",
          caption: "NowCaption’s milestones",
          note: "Times in UTC; the saved copies were made on 30 November 2026 unless another date is shown",
          columns: ["Date", "What happened", "Public record", "Saved copy"],
          rows: [
            [
              "11 Oct 2026, 16:28 UTC",
              "First commit: “NowCaption 1.0.0: on-device live captions for Linux”",
              { label: "Commit 9b61d16", href: "https://github.com/Techlm77/NowCaption/commit/9b61d166e5c594e873d7d9cd74a97f2be5366423" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130175759/https://github.com/Techlm77/NowCaption/commit/9b61d166e5c594e873d7d9cd74a97f2be5366423" },
            ],
            [
              "11 Oct 2026, 16:37 UTC",
              "The NowCaption repository is created on GitHub, public from the start",
              { label: "GitHub’s record (created_at)", href: "https://api.github.com/repos/Techlm77/NowCaption" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130180002/https://api.github.com/repos/Techlm77/NowCaption" },
            ],
            [
              "11 Oct 2026, 17:01 UTC",
              "NowCaption 1.0.0 is tagged and released",
              { label: "Tag v1.0.0", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.0" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130175554/https://github.com/Techlm77/NowCaption/releases/tag/v1.0.0" },
            ],
            [
              "11 Oct 2026, 20:43 UTC",
              "NowCaption 1.0.4, the oldest release still listed on GitHub, with speech model v1",
              { label: "Release 1.0.4", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.4" },
              { label: "Saved copy of all releases", href: "https://web.archive.org/web/20261130173115/https://github.com/Techlm77/NowCaption/releases" },
            ],
            [
              "23 Oct 2026, 03:10 UTC",
              "NowCaption 1.1.6: its own speech model (v2) replaces the original one",
              { label: "Release 1.1.6", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.1.6" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130181719/https://github.com/Techlm77/NowCaption/releases/tag/v1.1.6" },
            ],
            [
              "23 Oct 2026, 03:56 UTC",
              "NowCaption is shared on r/linux, Reddit’s Linux community, with a link to the GitHub repository",
              { label: "Reddit post", href: "https://www.reddit.com/r/linux/comments/1xd3ox0/" },
              { label: "Saved copy on archive.today", href: "https://archive.ph/BpJsA" },
            ],
            [
              "24 Oct 2026, 08:18 UTC",
              "The creator of the AppImage format proposes adding NowCaption to AppImageHub, the official AppImage catalogue, where it is listed under Techlm77",
              { label: "Catalogue pull request", href: "https://github.com/AppImage/appimage.github.io/pull/10662" },
              { label: "Saved copy, made 1 Dec 2026", href: "https://web.archive.org/web/20261201134426/https://github.com/AppImage/appimage.github.io/pull/10662" },
            ],
            [
              "27 Oct 2026, 02:12 UTC",
              "NowCaption 1.2.0, with speech model v3",
              { label: "Release 1.2.0", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.2.0" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130181904/https://github.com/Techlm77/NowCaption/releases/tag/v1.2.0" },
            ],
            [
              "27 Oct 2026, 02:55 UTC",
              "First user review in KDE Discover and GNOME Software: five stars, “Excellent captioning”",
              { label: "Review feed", href: "https://techlm77.co.uk/data/nowcaption-reviews.json" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130174012/https://techlm77.co.uk/data/nowcaption-reviews.json" },
            ],
            [
              "27 Oct 2026",
              "The NowCaption website goes live at techlm77.co.uk/nowcaption; the first video, the same day, links to it as the official website",
              { label: "NowCaption website", href: "https://techlm77.co.uk/nowcaption/" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130173156/https://techlm77.co.uk/nowcaption/" },
            ],
            [
              "27 Oct 2026, 08:10 UTC",
              "First NowCaption video on YouTube, showing NowCaption 1.2.0",
              { label: "YouTube video", href: "https://www.youtube.com/watch?v=PL9c9ltI-yI" },
              { label: "Saved copy, made 27 Oct 2026", href: "https://web.archive.org/web/20261027101003/https://www.youtube.com/watch?app=desktop&v=PL9c9ltI-yI" },
            ],
            [
              "29 Oct 2026, 07:14 UTC",
              "NowCaption 1.2.2, with speech model v4",
              { label: "Release 1.2.2", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.2.2" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130182048/https://github.com/Techlm77/NowCaption/releases/tag/v1.2.2" },
            ],
            [
              "29 Oct 2026, 09:17 UTC",
              "Second NowCaption video on YouTube, showing NowCaption 1.2.2 and speech model v4",
              { label: "YouTube video", href: "https://www.youtube.com/watch?v=lQJehzp-86k" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130201914/https://www.youtube.com/watch?v=lQJehzp-86k" },
            ],
            [
              "16 Nov 2026, 12:50 UTC",
              "NowCaption 1.2.4, tested on 21 Linux systems",
              { label: "Release 1.2.4", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.2.4" },
              { label: "Saved copy", href: "https://web.archive.org/web/20261130182224/https://github.com/Techlm77/NowCaption/releases/tag/v1.2.4" },
            ],
          ],
        },
      },
    ],
  },
  {
    id: "releases",
    nav: "Every release",
    title: "Every release",
    blocks: [
      { p: "Each release of the app and of its speech models, with the date GitHub published it. The first three were tagged on 11 October 2026; their tags are still on GitHub, though their release pages were removed later." },
      {
        table: {
          id: "releases",
          caption: "All NowCaption releases",
          note: "From GitHub, oldest first",
          columns: ["Published", "Release"],
          rows: releaseRows,
        },
      },
    ],
  },
];

