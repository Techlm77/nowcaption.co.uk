// The Features page: what it looks like, using it, what it costs a game, and NowCaption for OBS.
import type { Hero, Section } from "./types";
import { gamers } from "./sections/gamers";
import { use } from "./sections/install";
import { obs } from "./sections/obs";
import { screenshots } from "./sections/what";
import { buildDate, latest } from "../services/data";

export const title = "Features | NowCaption";
export const description = "What NowCaption does: live captions and a transcript on the Linux desktop, how to use it, what it costs a game while it captions, and NowCaption for OBS.";
export const updated = `Page last updated on ${buildDate}, for NowCaption ${latest.version}.`;

export const sections: Section[] = [screenshots, use, gamers, obs];

export const hero: Hero = {
  eyebrow: "Features",
  title: "What NowCaption does",
  blocks: [
    { p: "Live captions for anything your computer plays, or your microphone, in a caption box that floats or docks, with a transcript you can search, copy and save.", style: "lead" },
  ],
};
