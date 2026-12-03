// NowCaption for gamers: what it costs a game while it captions.
import type { Section } from "../types";

export const gamers: Section = {
  id: "gamers",
  nav: "Gamers",
  title: "Could NowCaption be one of the best offline live-captioning applications for Linux gamers?",
  blocks: [
    { p: "Deaf and hard-of-hearing gamers should be able to understand their friends, their squad and the people around them in a game without buying extra hardware, running a second computer or paying for a cloud subscription. And a captioning app shouldn't take over the computer you want to play on." },
    { p: "That is the balance NowCaption is built for: captions accurate enough to follow a conversation, fast enough to keep up with it, and light enough to leave the computer to the game. Here is what NowCaption 1.2.2 measured:" },
    {
      table: {
        id: "cost",
        caption: "What NowCaption 1.2.2 costs your computer",
        note: "Speech model v4 (INT8), measured on a Ryzen 7 7800X3D",
        columns: ["Measurement", "NowCaption 1.2.2"],
        rows: [
          ["GPU memory (VRAM) for speech recognition", "0 MB"],
          ["CPU while captioning non-stop speech in real time", "7.2% of one core for the speech model, under 1% of the whole 8-core processor (1.2.0: 17.7%)"],
          ["Memory of the whole app after four minutes", "About 385 MB (measured with 1.2.0; the 1.2.2 caption pipeline uses about 20 MB less)"],
          ["Memory of the whole app at its peak", "436 MB (measured with 1.2.0)"],
          ["Speech model download", "About 111 MB"],
          ["Internet needed for recognition", "No"],
          ["Cloud subscription", "Not needed"],
        ],
      },
    },
    { h3: "Why it matters that the GPU is left alone", id: "gpu" },
    { p: "Many accurate speech recognisers are designed to run on a graphics card. In a game, the graphics card is the part already working hardest, and its memory (VRAM) holds the game's textures and models. VR and demanding 3D games push it furthest: a VR game has to draw two views at a high, steady frame rate. A recogniser on the same GPU competes with the game for that memory and time." },
    { p: "NowCaption recognises speech entirely on the CPU, using one thread, so it asks nothing of the graphics card beyond drawing its own small window. On a modern 8-core processor it keeps about one-sixth of a single core busy." },
    {
      note: [
        { strong: "What hasn't been measured yet" },
        "NowCaption still uses some CPU and memory, so it isn't free for a game. Its effect on frame rates, in VRChat or any other game, hasn't been measured yet. And NowCaption shows captions on your Linux desktop, not inside a VR headset: it can caption a VR game's audio when that audio plays through your computer's default output, but drawing captions inside the headset is a different feature, which NowCaption doesn't have.",
      ],
    },
    { h3: "What about cloud speech recognition?", id: "cloud" },
    { p: "Cloud services can be very accurate, and many offer extras such as many languages, translation or speaker labels. Some have free tiers. But a cloud service also means:" },
    {
      list: [
        "no captions when your internet drops or the service is down;",
        "subscription or usage-based costs once you go past any free allowance;",
        "usage limits on how many minutes or hours you can caption;",
        "your audio, including your friends' voices, being sent to someone else's servers;",
        "an extra network round trip before each word appears.",
      ],
    },
    { p: "A recogniser that runs entirely on your computer has none of those: the cost is predictable (nothing), it works offline, and your audio stays with you." },
  ],
};
