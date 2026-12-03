// The numbers that change: the latest release, GitHub stars and forks, ratings and reviews from
// the software centres, and the languages being trained with the requests for them.
// scripts/fetch-data.mjs saves them in data/site-data.json before each build, so they end up in the
// pages as plain text and visitors never contact GitHub.
import data from "../../data/site-data.json";
import type { LanguageState } from "../content/types";
import { longDate } from "./format";

export type Release = { tag: string; name: string; published: string; url: string };

/** the parts that may not be saved yet (the training status, and the requests that go with it) */
type Optional = {
  training?: { updated: string; languages: { code: string; name: string; status: LanguageState }[] };
  requests?: { languages: Record<string, { people: number; working: boolean } | undefined> };
};

const { github: gh, reviews: centres } = data;
const { training, requests } = data as Optional;

export const latest = {
  version: gh.latest.version,
  date: longDate(gh.latest.published),
  iso: gh.latest.published.slice(0, 10),
  url: gh.latest.url,
};

export const github = { stars: gh.stars, forks: gh.forks };
export const releases: Release[] = gh.releases;
export const ratings = { count: centres.ratings.count, average: centres.ratings.average };
export const writtenReviews = centres.reviews;
export const reviewSource = centres.source;

const STATE_ORDER: LanguageState[] = ["ready", "training", "next"];

/** the languages being trained, ready ones first, each with how many people asked for it and whether
 *  it's being worked on; null when no training status has been saved yet */
export const languageProgress = training?.languages.length ? {
  updated: longDate(training.updated),
  ready: training.languages.filter((l) => l.status === "ready").length,
  total: training.languages.length,
  languages: [...training.languages]
    .sort((a, b) => STATE_ORDER.indexOf(a.status) - STATE_ORDER.indexOf(b.status))
    .map(({ code, name, status }) => {
      const asked = requests?.languages[code];
      return { name, status, people: asked?.people ?? 0, working: !!asked?.working };
    }),
} : null;

/** when the numbers were fetched, and when the site was built */
export const dataDate = longDate(gh.fetched);
export const buildDate = longDate(new Date().toISOString());

/** "NowCaption 1.2.4" or "Speech model v4", from a release's tag */
export function releaseName(r: Release) {
  if (/^v\d/.test(r.tag)) return `NowCaption ${r.tag.slice(1)}`;
  const model = r.tag.match(/^models-v(\d+)$/);
  return model ? `Speech model v${model[1]}` : r.name;
}
