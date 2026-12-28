// The top of the home page: version line, title, what it does, the buttons and the key numbers.
import type { Hero } from "../types";
import { github, latest } from "../../services/data";

export const hero: Hero = {
  eyebrow: `Version ${latest.version} · released ${latest.date} · free and open source`,
  title: "NowCaption™: free, offline live captions for Linux",
  blocks: [
    {
      p: "NowCaption turns speech into captions as it happens: videos and livestreams, Discord and other voice chats, games, meetings and calls, anything your computer plays, or your microphone. Everything is recognised on your own computer. No cloud, no account, no subscription and no graphics card needed.",
      style: "lead",
    },
    {
      actions: [
        { label: "Download NowCaption", href: "/download/", primary: true },
        {
          label: "Source code on GitHub",
          href: "https://github.com/Techlm77/NowCaption",
          badge: { text: `★ ${github.stars}`, title: "Stars on GitHub" },
        },
        { label: "See the benchmarks", href: "#benchmarks" },
      ],
    },
    {
      screenshot: {
        src: "/assets/captions-1.2.0.png",
        width: 1100,
        height: 106,
        alt: "The NowCaption caption box, white text on a dark background, captioning a short conversation: I gave you fifty just the other day, no offense, but your agility leaves a lot to be desired.",
        narrow: { src: "/assets/captions-1.2.0-narrow.png", width: 640, height: 147 },
        caption: "NowCaption 1.2.0 captioning a recording from Mozilla Common Voice (CC0), captured from the app itself.",
      },
    },
    {
      stats: [
        { value: "13.0%", label: "of words wrong on everyday speech, down from 17.3% in 1.1.x (about a quarter fewer mistakes)" },
        { value: "0 MB", label: "of GPU memory for speech recognition: it runs on the CPU" },
        { value: "7.2%", label: "of one CPU core (Ryzen 7 7800X3D) for the speech model while captioning non-stop" },
        { value: "≈385 MB", label: "memory for the whole app after four minutes (measured with 1.2.0; 1.2.2's caption pipeline uses about 20 MB less)" },
      ],
      label: "NowCaption 1.2.2 in numbers",
    },
    {
      p: [
        "Measured from 26 to 29 October 2026; how and on what is explained under ",
        { label: "Benchmarks", href: "#benchmarks" },
        ".",
      ],
      style: "small muted",
    },
  ],
};
