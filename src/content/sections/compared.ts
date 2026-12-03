// How NowCaption compares with other offline recognisers, with the numbers and how they were measured.
import type { Section } from "../types";

export const compared: Section = {
  id: "compare",
  nav: "Compared",
  title: "How NowCaption compares with other offline recognisers",
  blocks: [
    {
      p: [
        "A ",
        { strong: "speech-recognition engine" },
        " turns audio into text. A ",
        { strong: "captioning app" },
        " also captures your computer's sound, keeps up with it live, shows readable captions and keeps a transcript. Several engines below are excellent but don't come with a Linux captioning app, and some published accuracy figures come from very different conditions. So we ran them ourselves, under the same conditions.",
      ],
    },
    {
      p: [
        { strong: "How we tested." },
        " Each engine captioned the same 3,200 clips of everyday speech (eight test sets of 400 clips: meetings, calls, podcasts and YouTube, speeches, crowd-sourced recordings with many accents, noisy speech and audiobooks), joined into long streams with 2-second pauses and fed in 40-millisecond pieces, as a live app hears them. Same PC (Ryzen 7 7800X3D), same clips, same scoring. Speech was never reset between clips, as in continuous use.",
      ],
    },
    {
      chart: {
        id: "chart",
        title: "Words wrong on the same 3,200 everyday-speech clips",
        note: "Continuous live use, average of eight test sets; lower is better. The numbers are also in the table below.",
        label: "Words wrong by engine",
        max: 35,
        bars: [
          { name: "NowCaption 1.2.2", value: "13.04%", ours: true },
          { name: "NowCaption 1.2.0", value: "13.31%" },
          { name: "Moonshine Medium", value: "13.64%" },
          { name: "Moonshine Small", value: "15.23%" },
          { name: "Parakeet Realtime EOU", value: "16.46%" },
          { name: "NowCaption 1.1.x", value: "17.31%" },
          { name: "Vosk Large", value: "28.46%" },
          { name: "Vosk Small", value: "31.53%" },
          { name: "April (Live Captions)", value: "32.37%" },
        ],
      },
    },
    {
      table: {
        id: "engines",
        caption: "Offline recognisers on the same 3,200 clips, continuous live use",
        note: "Ryzen 7 7800X3D, one thread per engine. Delay, CPU and memory are from a session on 25 October 2026 in which the engines ran side by side; NowCaption 1.2.0 and 1.2.2 were measured on 26 and 28 October (see the note below).",
        columns: [
          "Engine",
          "What it is",
          { label: "Words wrong", num: true },
          { label: "Delay, median", num: true },
          { label: "90% of words within", num: true },
          { label: "CPU (cores)", num: true },
          { label: "Peak memory", num: true },
        ],
        rows: [
          { highlight: ["NowCaption 1.2.2", "Captioning app (MIT); model CC-BY-4.0", "13.04%", "0.21 s*", "0.41 s*", "0.14*", "333 MB*"] },
          ["NowCaption 1.2.0", "The previous model (v3)", "13.31%", "0.22 s*", "0.41 s*", "0.19*", "348 MB*"],
          ["Moonshine Medium (streaming)", "Engine (MIT)", "13.64%", "0.91 s", "1.47 s", "0.52", "926 MB"],
          ["Moonshine Small (streaming)", "Engine (MIT)", "15.23%", "0.80 s", "1.22 s", "0.38", "577 MB"],
          ["Parakeet Realtime EOU 120M", "Engine (NVIDIA Open Model License); no punctuation or capitals", "16.46%", "0.15 s", "0.39 s", "0.23", "309 MB"],
          ["NowCaption 1.1.x", "The previous version", "17.31%", "0.23 s", "0.42 s", "0.24", "314 MB"],
          ["Vosk Large (en-us 0.22)", "Engine (Apache 2.0)", "28.46%", "0.56 s", "1.13 s", "0.35", "7,296 MB"],
          ["Vosk Small (small-en-us 0.15)", "Engine (Apache 2.0)", "31.53%", "0.24 s", "0.48 s", "0.06", "523 MB"],
          ["April (english-dev-01110)", "The engine the Live Captions app uses (Live Captions: GPL-3.0)", "32.37%", "0.29 s", "0.43 s", "0.38", "733 MB"],
        ],
      },
    },
    {
      p: [
        { strong: "How to read this." },
        " \"Words wrong\" is explained under ",
        { label: "what the numbers mean", href: "#terms" },
        "; with this many clips, differences under about 0.7 points between engines can be luck. \"Delay\" is the time from the end of a spoken word until it is shown on screen in the right place. CPU is the number of processor cores kept busy (0.19 = 19% of one core); peak memory is the test program's, not a whole app's.",
      ],
      style: "small",
    },
    {
      p: "* NowCaption 1.2.0 and 1.2.2 were measured on 26 and 28 October with the same clips, settings and scoring, but not alongside the other engines. Words wrong don't depend on that: NowCaption 1.1.x got exactly 17.31% on both days. Delay and CPU do: with the other engines running beside it on the 25th, 1.1.x measured 0.23 s and 0.24 cores; alone on the 26th, 0.22 s and 0.19 cores. So compare 1.2.0's and 1.2.2's delay and CPU with 1.1.x's on the 26th: about the same delay, and 0.19 cores for 1.1.x and 1.2.0 against 0.14 for 1.2.2.",
      style: "small",
    },
    {
      p: [
        "Method, every engine's results per test set, and the commands to run it yourself: ",
        { label: "the benchmark README", href: "https://github.com/Techlm77/NowCaption/blob/main/benchmark/README.md#against-other-offline-engines-streaming" },
        " and ",
        { label: "engines.md", href: "https://github.com/Techlm77/NowCaption/blob/main/benchmark/results/1.2.0/engines.md" },
        ".",
      ],
      style: "small",
    },
    { h3: "Vosk Small and Vosk Large", id: "vosk" },
    {
      p: [
        { label: "Vosk's model page", href: "https://alphacephei.com/vosk/models" },
        " describes two kinds of model: a small model \"is around 50Mb in size and requires about 300Mb of memory in runtime\", while \"big models require up to 16Gb in memory\".",
      ],
    },
    {
      list: [
        [
          { strong: "Vosk Small" },
          " is genuinely light. In our test it used the least CPU of any engine (0.06 cores, about a third of NowCaption's) and showed words quickly, which makes it a sensible choice for weak hardware. The cost is accuracy: on everyday speech it got 31.5% of words wrong, against 13.0% for NowCaption 1.2.2.",
        ],
        [
          { strong: "Vosk Large" },
          " was more accurate than Small (28.5%), but our test program reached 7.3 GB of memory and showed words more slowly (0.56 s median). On a gaming PC with 8 or 16 GB of memory, a recogniser that large competes with the game for memory.",
        ],
      ],
    },
    {
      p: [
        { strong: "Why Vosk's own figures look so different." },
        " Vosk publishes 9.85% words wrong for the small English model and 5.69% for the large one, on LibriSpeech test-clean: clearly read audiobook speech. In our streaming test on LibriSpeech clean, Vosk Small got 10.3% and Vosk Large 8.1%, close to the published figures. The big gap is the speech itself: meetings, phone calls, accents and noise are much harder than audiobooks, for every engine. That is why a fair comparison needs the same audio, the same conditions and the same scoring.",
      ],
    },
    { h3: "Whisper", id: "whisper" },
    {
      p: [
        { label: "OpenAI's Whisper", href: "https://github.com/openai/whisper" },
        " comes in several sizes and is multilingual (English-only versions of the smaller sizes exist too). Its official implementation lists about 1 GB of VRAM for the tiny and base models, about 2 GB for small, about 5 GB for medium and about 10 GB for large. Whisper doesn't need a dedicated GPU, though: ",
        { label: "whisper.cpp", href: "https://github.com/ggml-org/whisper.cpp" },
        " runs it on the CPU, supports quantised models to save memory, and lists about 273 MB of memory for the tiny model up to about 3.9 GB for large.",
      ],
    },
    { p: "Whisper is built to transcribe chunks of audio rather than to stream, so live captions need extra code around it, and the choices there matter as much as the model. In our test, a live setup of Whisper small.en (faster-whisper, INT8, four CPU threads, with the whisper_streaming method) got 20.6% of words wrong on the first 100 clips of each set, where NowCaption 1.2.2 got 13.3% on the same clips (1.2.0: 13.4%). It showed words about 3.1 seconds after they were spoken (90% within about 10 seconds), and used about 3.2 CPU cores and 1.2 GB of memory. Other Whisper sizes, implementations and streaming methods will behave differently, so take this as one data point, not a verdict on Whisper. For transcribing recordings, or for languages other than English, Whisper is excellent." },
    { h3: "Other engines", id: "others" },
    {
      list: [
        [
          { strong: "April-ASR" },
          " is the engine behind ",
          { label: "Live Captions", href: "https://github.com/abb128/LiveCaptions" },
          ", another free Linux captioning app that runs locally and supports English. It is the closest like-for-like alternative to NowCaption, and well worth a look. On our everyday-speech test its model got 32.4% of words wrong.",
        ],
        [
          { strong: "Parakeet Realtime EOU 120M" },
          " from NVIDIA showed words faster than anything else we tested (0.15 s median) and got 16.5% of words wrong. It is English-only, doesn't add punctuation or capitals, and is released under the NVIDIA Open Model License; we don't know of a Linux captioning app that ships it.",
        ],
        [
          { strong: "Moonshine" },
          " streaming models (MIT licence) were the most accurate other engines in our test: Medium got 13.6% of words wrong, about the same as NowCaption 1.2.2's 13.0% (the difference is within luck). But they showed words about four times later (0.80 to 0.91 s median) and used more CPU and memory.",
        ],
      ],
    },
    { p: "On a small extra set of hard cases (names, numbers, gaming and streaming talk), Moonshine and Parakeet made noticeably fewer mistakes than NowCaption 1.1.x (6.6 to 8.6% against 12.6%). NowCaption 1.2.0 gets 9.1% there and 1.2.2 8.8%, still more than Moonshine and Parakeet." },
    { h3: "So is it the best?", id: "verdict" },
    { p: "There is no single best recogniser for everyone. In our tests NowCaption 1.2.2 had the fewest words wrong of every engine we tried, although its lead over Moonshine Medium (13.0% against 13.6%) is within luck; it showed words about four times sooner than Moonshine, and used less memory than every other engine except Parakeet. Vosk Small is lighter on CPU, and Parakeet is faster. For a gamer who wants dependable live English captions that leave the graphics card to the game, cost nothing and keep audio private, NowCaption is a strong choice, and the measurements on this page are there so you can judge for yourself." },
  ],
};
