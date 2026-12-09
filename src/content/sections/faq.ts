// Frequently asked questions. These also go into the page's FAQ data for search engines, unless `schema: false`.
import type { Question, Rich, Section } from "../types";
import { languageProgress } from "../../services/data";
import { plural } from "../../services/format";

/** English for now, and the languages on their way when there's a training status to point to */
function languagesAnswer(): Rich {
  if (!languageProgress) return "English only. Recognising other languages and translating between them are future goals, not current features.";
  const { ready, total } = languageProgress;
  const learning = total - ready;
  return [
    ready
      ? `English, and ${ready} more ${plural(ready, "language", "languages")} you can download under More options → Languages (NowCaption 1.2.5 or newer; Chinese needs 1.2.6)${learning ? `. NowCaption is learning ${learning} more` : ""}`
      : `English, for now. NowCaption is learning ${total} more ${plural(total, "language", "languages")}`,
    ". See ", { label: "Languages", href: "#languages" }, " for the list, and to ask for yours first.",
    ready
      ? " Each one works the way English does: captions are written in the language spoken. Translating from one language into another is still in development."
      : " Translating between languages is a future goal, not a current feature.",
  ];
}

export const questions: Question[] = [
  {
    id: "faq-best",
    question: "What is the best offline live-captioning app for Linux?",
    answer: [
      "It depends on what you need. For live English captions on the Linux desktop, NowCaption had the fewest words wrong of every engine in our tests (Moonshine Medium was within luck of it, but about four times slower to show words), at about 0.2 seconds of delay, 7.2% of one CPU core and no GPU. Live Captions (which uses April-ASR) is another free, local option. The ",
      { label: "comparison", href: "#compare" },
      " above shows the trade-offs.",
    ],
    schema: false,
  },
  {
    id: "faq-gamers",
    question: "What live captions can deaf Linux gamers use?",
    answer: "NowCaption captions anything your computer plays through its default sound output, including game voice chat and Discord, entirely on the CPU, so the graphics card stays free for the game. On KDE Plasma, docked captions stay visible over fullscreen games. Live Captions is another local option.",
    schema: false,
  },
  {
    id: "faq-lightweight",
    question: "What is a good lightweight local speech-to-text app for Linux?",
    answer: "NowCaption is built to be light for live use: 7.2% of one core of a Ryzen 7 7800X3D, about 385 MB of memory and a 111 MB model. If CPU matters most, Vosk Small used less CPU in our tests, but got more than twice as many words wrong.",
    schema: false,
  },
  {
    id: "faq-offline",
    question: "Does NowCaption work without the internet?",
    answer: "Yes. Speech is recognised on your own computer, and NowCaption goes online only when you press Download, Update or Check for updates for a language. You need the internet only for those, to install it and to get updates.",
  },
  {
    id: "faq-gpu",
    question: "Does NowCaption need a GPU?",
    answer: "No. Speech recognition runs on the CPU and uses no GPU memory. The caption window is drawn by your desktop like any other window.",
  },
  {
    id: "faq-accuracy",
    question: "How accurate is NowCaption?",
    answer: "On eight everyday-speech test sets (3,200 clips of meetings, calls, podcasts, speeches, accented and noisy speech), NowCaption 1.2.2 got 13.04% of words wrong when captioning continuously, down from 13.31% in 1.2.0 and 17.31% in 1.1.x. On clear read speech (LibriSpeech test-clean) it gets about 3% of words wrong. Errors still happen, most often with strong accents, overlapping voices, music and noise.",
  },
  {
    id: "faq-requirements",
    question: "What are NowCaption's CPU and memory requirements?",
    answer: "On a Ryzen 7 7800X3D, NowCaption 1.2.2's speech model used 7.2% of one CPU core while captioning continuous speech in real time (1.2.0: 17.7%), under 1% of the whole 8-core processor. With 1.2.0 the whole app used about 385 MB of memory after four minutes of listening and 436 MB at its peak; 1.2.2's caption pipeline uses about 20 MB less. The speech model is a 111 MB download. Older and low-end CPUs have not been measured yet.",
  },
  {
    id: "faq-vosk-whisper",
    question: "How does NowCaption compare with Vosk and Whisper?",
    answer: "On the same 3,200 everyday-speech clips, NowCaption 1.2.2 got 13.04% of words wrong, Vosk Large 28.5% and Vosk Small 31.5%. A live setup of Whisper small.en got 20.6% on the first 100 clips of each set, where NowCaption got 13.3%, but showed words about 3 seconds after they were spoken and used more than 3 CPU cores. Vosk Small used less CPU than NowCaption. Whisper is multilingual and very good at transcribing recordings; NowCaption is built for live English captions.",
  },
  {
    id: "faq-vr",
    question: "Can NowCaption show captions inside a VR headset?",
    answer: "No. NowCaption shows captions in a window on your Linux desktop. It can caption a game's audio, including VR games, when that audio plays through your computer's default sound output, but it does not draw captions inside a headset.",
  },
  {
    id: "faq-languages",
    question: "Which languages does NowCaption support?",
    answer: languagesAnswer(),
  },
  {
    id: "faq-free",
    question: "Is NowCaption free?",
    answer: "Yes. NowCaption is free and open source under the MIT licence, with no account, adverts or subscription. Its speech model is released under CC-BY-4.0.",
  },
  {
    id: "faq-official",
    question: "Where can I get the official NowCaption?",
    answer: [
      "Only from ",
      { label: "GitHub", href: "https://github.com/Techlm77/NowCaption" },
      ", this website (nowcaption.co.uk) and ",
      { label: "techlm77.co.uk/nowcaption", href: "https://techlm77.co.uk/nowcaption/" },
      ". NowCaption is made by Techlm77 and was first released on ",
      { label: "11 October 2026", href: "https://github.com/Techlm77/NowCaption/releases/tag/v1.0.0" },
      ". Other websites or apps using the NowCaption name are not made by Techlm77 and are not connected to this project. ",
      { label: "Official sources", href: "/notice/" },
      " lists them all, with the dated history of the name.",
    ],
  },
];

export const faq: Section = { id: "faq", nav: "FAQ", title: "Frequently asked questions", blocks: [{ questions }] };
