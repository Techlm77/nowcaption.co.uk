// The privacy note for this website (the app has its own, on GitHub).
import type { Hero, Section } from "./types";

export const title = "Privacy note | NowCaption";
export const description = "Privacy note for nowcaption.co.uk: no cookies, no analytics and no trackers.";
export const updated = "Privacy note last updated on 27 December 2026.";

export const hero: Hero = {
  title: "Privacy note",
  blocks: [
    { p: "nowcaption.co.uk is a plain information website. It has no cookies, no analytics, no adverts and no trackers, and it doesn’t ask you for anything.", style: "lead" },
  ],
};

export const sections: Section[] = [
  {
    id: "details",
    title: "What happens when you visit",
    blocks: [
      {
        list: [
          [
            { strong: "Hosting." },
            " This website is hosted by GitHub Pages. Like any web server, GitHub receives your IP address and the usual details your browser sends (such as the page asked for and your browser’s name) so it can deliver the page, and it may log them for security. That is covered by ",
            { label: "GitHub’s privacy statement", href: "https://docs.github.com/en/site-policy/privacy-policies/github-general-privacy-statement" },
            ". I don’t receive these logs.",
          ],
          [
            { strong: "No third parties." },
            " Every file on these pages comes from nowcaption.co.uk itself: no fonts, scripts or images are loaded from anywhere else. The GitHub numbers, reviews and language progress you see were copied in when the site was last built, so your browser doesn’t contact GitHub or any other service to show them.",
          ],
          [
            { strong: "No cookies or storage." },
            " The site doesn’t set cookies or keep anything in your browser’s storage.",
          ],
          [
            { strong: "Links." },
            " Links to other websites, such as GitHub, Ko-fi or techlm77.co.uk, take you to those sites, and their own privacy policies apply there.",
          ],
        ],
      },
      { h2: "The NowCaption app", id: "app-title" },
      { p: "The app is separate from this website. It recognises speech on your own computer: your audio isn’t sent anywhere, there is no account, and it goes online only when you ask it to download or update a language. Transcript history stays on your computer, and you can turn it off." },
      { h2: "Contact", id: "contact-title" },
      {
        p: [
          "Questions about this note: ",
          { label: "techlm77@nowcaption.co.uk", href: "mailto:techlm77@nowcaption.co.uk" },
          ".",
        ],
      },
    ],
  },
];

