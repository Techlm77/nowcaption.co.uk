// What NowCaption is (home page), how it works (the How it works page), and what it looks like
// (the Features page).
import type { Section } from "../types";
import { languageProgress } from "../../services/data";

// how many languages can be downloaded besides English (from the training status, as on the Languages page)
const more = languageProgress?.ready;

export const what: Section = {
  id: "what",
  nav: "What it is",
  title: "What NowCaption is",
  blocks: [
    { p: "NowCaption is a free, open-source live-captioning app for the Linux desktop. It is made for people who are deaf or hard of hearing and want to follow what is being said on their computer without relying on their hearing. It captions:" },
    {
      list: [
        "videos and livestreams;",
        "Discord and other voice conversations;",
        "games, including the voices in multiplayer and social games such as VRChat;",
        "meetings and calls;",
        "anything else your computer plays through its sound output;",
        "your microphone, for the people around you.",
      ],
    },
    {
      p: [
        "It recognises ",
        { strong: "English" },
        ...(more ? [" speech out of the box, and ", { label: `${more} more languages`, href: "/languages/" }, " with a one-time download. It adds"] : [" speech, adds"]),
        " punctuation and capital letters, and shows the words in a small caption box that floats over your other windows or docks along an edge of the screen. A transcript window keeps what was said, so you can scroll back, search, copy or save it.",
      ],
    },
  ],
};

export const how: Section = {
  id: "how",
  title: "How it works",
  blocks: [
    {
      list: [
        [
          { strong: "It listens." },
          " NowCaption takes a copy of the sound your computer is playing (or your microphone) through PulseAudio or PipeWire, in 40-millisecond pieces. It doesn't change or interrupt what you hear.",
        ],
        [
          { strong: "It recognises speech on your computer." },
          " NowCaption's own speech model (a streaming FastConformer, a 127 MB download) runs on the CPU through ONNX Runtime. It works through the audio as it arrives, in steps of 160 milliseconds, and looks only 80 milliseconds ahead, so words appear while people are still talking.",
        ],
        [{ strong: "It tidies the text." }, " A small second model adds punctuation and capital letters."],
        [
          { strong: "It shows the captions" },
          " in the caption box, and adds finished lines to the transcript.",
        ],
      ],
      ordered: true,
    },
    {
      note: [
        { strong: "Your audio never leaves your computer." },
        " There is no cloud recognition and no account. NowCaption goes online only when you press Download, Update or Check for updates for a language: you need the internet only for those, to install it and to get updates.",
      ],
    },
  ],
};

export const screenshots: Section = {
  id: "screenshots",
  nav: "Screenshots",
  title: "What it looks like",
  blocks: [
    {
      screenshots: [
        {
          src: "/assets/transcript-1.2.0.png",
          width: 730,
          height: 770,
          alt: "The Transcript window, titled This session only, listing four timestamped caption lines from Tuesday 27 October 2026, with buttons to search, copy, save and delete.",
          caption: "The transcript: search with Ctrl+F, copy everything or save it to a file.",
        },
        {
          src: "/assets/more-options-1.2.0.png",
          width: 610,
          height: 943,
          alt: "The More options window. Under Listen to: Desktop audio, Everything your computer plays, selected; Microphone; and a Restart button. Under New words: a sample caption and the choices None, Fade, Pixel assemble, Pixel dissolve, Mosaic sharpen and Pixel rain, with Fast, Normal and Slow speeds.",
          caption: "More options: what to listen to, and how new words appear.",
        },
      ],
    },
  ],
};
