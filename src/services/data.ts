// The numbers that change: the latest release, GitHub stars and forks, and ratings and reviews from
// the software centres. scripts/fetch-data.mjs saves them in data/site-data.json before each build,
// so they end up in the pages as plain text and visitors never contact GitHub.
import data from "../../data/site-data.json";
import { longDate } from "./format";

export type Release = { tag: string; name: string; published: string; url: string };

const { github: gh, reviews: centres } = data;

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

/** when the numbers were fetched, and when the site was built */
export const dataDate = longDate(gh.fetched);
export const buildDate = longDate(new Date().toISOString());

/** "NowCaption 1.2.4" or "Speech model v4", from a release's tag */
export function releaseName(r: Release) {
  if (/^v\d/.test(r.tag)) return `NowCaption ${r.tag.slice(1)}`;
  const model = r.tag.match(/^models-v(\d+)$/);
  return model ? `Speech model v${model[1]}` : r.name;
}
