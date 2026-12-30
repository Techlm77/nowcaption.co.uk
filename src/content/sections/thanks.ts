// Thanks: the people whose requests on GitHub shaped NowCaption, each linked to their issue (GitHub usernames only;
// anyone can ask to be left out). Kept in step with the README's "Thanks" section.
import type { Inline, Rich, Section } from "../types";

const GH = "https://github.com/";
const ISSUE = "https://github.com/Techlm77/NowCaption/issues/";
const who = (name: string): Inline => ({ label: { strong: name }, href: GH + name });
const issue = (n: number): Inline => ({ label: `#${n}`, href: ISSUE + n });

const features: Rich[] = [
  [who("rafamadriz"), ": the transcript and its history (", issue(1), "), and languages beyond English (", issue(2), ")"],
  [who("tea0112"), ": how long transcripts are kept, pausing captions, and keyboard shortcuts (", issue(5), ")"],
  [who("22soylent"), ": captions that stay on top on GNOME (", issue(13), ")"],
  [who("xmha97"), ": the teleprompter (", issue(14), "), subtitles from a file (", issue(15), "), Open with for audio, video and text files (",
    issue(17), ", ", issue(18), "), choosing the language from the captions' menu (", issue(19), "), and live translation, which is being built (",
    issue(16), ")"],
  [who("alpalbayrak91-boop"), ": the transcript's new-lines button (", issue(24), ")"],
];

const languages: Rich[] = [
  [who("Krystallbo"), ": French (", issue(8), ")"],
  [who("JSGRD22"), ": Chinese (Mandarin), and the first feedback on it (", issue(10), ")"],
  [who("xmha97"), ": Persian (", issue(11), "), and the Persian guide for NowCaption for OBS (",
    { label: "nowcaption-obs#1", href: "https://github.com/Techlm77/nowcaption-obs/issues/1" }, ")"],
  [who("jossgamerYT156"), ": Japanese (", issue(12), ")"],
  [who("bbb651"), ": Hebrew (", issue(2), ")"],
  [who("arsapentester"), ": Hindi (", issue(22), ")"],
  [who("Youssefassoul"), ": Arabic (", issue(23), ")"],
];

export const thanks: Section = {
  id: "thanks",
  nav: "Thanks",
  title: "Thanks",
  blocks: [
    { p: "NowCaption is shaped by the people who use it. These people asked for the features and languages below, or tested them, and each one is in NowCaption today or on its way." },
    { h3: "Features", id: "thanks-features" },
    { list: features },
    { h3: "Languages", id: "thanks-languages" },
    { list: languages },
    { p: [
      "Would you like your idea or language here too? ",
      { label: "Ask for a language", href: "https://github.com/Techlm77/NowCaption/issues/new?template=language-request.yml" },
      " or ", { label: "suggest a feature", href: "https://github.com/Techlm77/NowCaption/issues/new" },
      ". Every request counts the same, whoever sends it. Rather not be listed, or listed differently? Say so on your issue, or ",
      { label: "open a new one", href: "https://github.com/Techlm77/NowCaption/issues/new" }, ", and it's changed.",
    ] },
  ],
};
