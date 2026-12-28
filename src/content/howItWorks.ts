// The How it works page: what happens to the sound (sections/what.ts), then every language model
// measured, the 1.2.2 benchmarks, the comparison with other recognisers, and how the model was made.
import type { Hero, Section } from "./types";
import { benchmarks } from "./sections/benchmarks";
import { compared } from "./sections/compared";
import { modelsSection } from "./sections/models";
import { training } from "./sections/training";
import { how } from "./sections/what";
import { buildDate, latest } from "../services/data";

export const title = "How it works | NowCaption";
export const description = "How NowCaption turns speech into captions on your own computer: every language model measured, the benchmarks, how it compares with other offline recognisers, and how the speech model was made.";
export const updated = `Page last updated on ${buildDate}, for NowCaption ${latest.version}.`;

// Models is left out when there are no model numbers (see sections/models.ts)
export const sections: Section[] = [...(modelsSection ? [modelsSection] : []), benchmarks, compared, training];

export const hero: Hero = {
  id: how.id,
  eyebrow: how.title,
  title: "How NowCaption works",
  blocks: how.blocks,
};
