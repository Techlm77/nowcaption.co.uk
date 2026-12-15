// NowCaption for OBS: the OBS Studio plugin for captions on streams and videos (its own repository).
import type { Section } from "../types";

const repo = "https://github.com/Techlm77/nowcaption-obs";

export const obs: Section = {
  id: "obs",
  nav: "OBS",
  title: "NowCaption for OBS: captions on your stream",
  blocks: [
    {
      p: [
        { strong: "NowCaption for OBS" },
        " brings NowCaption's own speech models to OBS Studio on Windows, macOS and Linux. Add it to your microphone, your desktop audio, a game or any other audio source, and what is said appears as captions on your stream: on Twitch, YouTube, Kick, Facebook, Instagram and anywhere else you stream or upload.",
      ],
    },
    {
      list: [
        [{ strong: "20 languages:" }, " English and the same 19 languages as this app, each downloaded once when you choose it. Its menus follow OBS's own language."],
        [{ strong: "Captions in your style:" }, " any font, colours, an outline, a shadow, a background box, rows, and words that fade in as they are spoken. Every scene can have its own look."],
        [{ strong: "Captions inside the stream" }, " (CEA-608) for platforms with a CC button in their player, and a .srt subtitle file beside each recording. The captions and subtitle files are free to use on your own channels."],
        [{ strong: "Light and private:" }, " the same speech engine as this app, on one CPU thread (about 6–9% of one core) and no graphics card. Your sound never leaves your computer, there is no account or tracking, and it only goes online when you press Download."],
      ],
    },
    {
      p: [
        { label: "Download NowCaption for OBS", href: `${repo}/releases/latest` },
        " (Windows .zip, macOS .pkg, Linux .deb or any-distribution .tar.xz). How to install and use it: the ",
        { label: "README", href: `${repo}#readme` },
        ".",
      ],
    },
    { p: "Coming next: live translation of the captions. Once all the languages are finished, NowCaption will translate captions into another language as they appear, in real time." },
  ],
};
