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
  training?: { updated: string; languages: { code: string; name: string; status: LanguageState; estimate?: string }[] };
  requests?: { languages: Record<string, { people: number; working: boolean } | undefined> };
};

const { github: gh, reviews: centres } = data;
const { training, requests } = data as Optional;
// read through unknown: the packs have different test sets, which the JSON's own inferred type cannot hold
const modelData = (data as unknown as { models?: Models }).models;

export const latest = {
  version: gh.latest.version,
  date: longDate(gh.latest.published),
  iso: gh.latest.published.slice(0, 10),
  url: gh.latest.url,
};

/** downloads: the app's own files from GitHub releases (see scripts/fetch-data.mjs); missing in data saved before it */
export const github = { stars: gh.stars, forks: gh.forks, downloads: (gh as { downloads?: number }).downloads ?? null };
export const releases: Release[] = gh.releases;
export const ratings = { count: centres.ratings.count, average: centres.ratings.average };
export const writtenReviews = centres.reviews;
export const reviewSource = centres.source;

const STATE_ORDER: LanguageState[] = ["ready", "training", "next", "waiting"];

/** the languages being trained, ready ones first, each with when it's expected to be ready (if it
 *  isn't), how many people asked for it and whether it's being worked on; null when no training
 *  status has been saved yet */
export const languageProgress = training?.languages.length ? {
  updated: longDate(training.updated),
  ready: training.languages.filter((l) => l.status === "ready").length,
  total: training.languages.length,
  languages: [...training.languages]
    .sort((a, b) => STATE_ORDER.indexOf(a.status) - STATE_ORDER.indexOf(b.status))
    .map(({ code, name, status, estimate }) => {
      const asked = requests?.languages[code];
      return { name, status, expected: estimate && partOfMonth(estimate), people: asked?.people ?? 0, working: !!asked?.working };
    }),
} : null;

/** "early December", "mid-December" or "late December" (with the year when it isn't this year's),
 *  for a YYYY-MM-DD date: estimates are rough, so no exact day */
function partOfMonth(iso: string) {
  const date = new Date(`${iso}T12:00:00Z`), day = date.getUTCDate();
  const month = date.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
  const year = date.getUTCFullYear() === new Date().getUTCFullYear() ? "" : ` ${date.getUTCFullYear()}`;
  return `${day <= 10 ? "early " : day <= 20 ? "mid-" : "late "}${month}${year}`;
}

/** when the numbers were fetched, and when the site was built */
export const dataDate = longDate(gh.fetched);
export const buildDate = longDate(new Date().toISOString());

/** "NowCaption 1.2.4" or "Speech model v4", from a release's tag */
export function releaseName(r: Release) {
  if (/^v\d/.test(r.tag)) return `NowCaption ${r.tag.slice(1)}`;
  const model = r.tag.match(/^models-v(\d+)$/);
  return model ? `Speech model v${model[1]}` : r.name;
}

/** one language model's measurements: its own test results (`measure`: wer or cer, in %), and its CPU (share of
 *  one core), RAM and time per 80 ms step on 1 thread, as NowCaption runs it */
/** one model on a Raspberry Pi 5: its 1-thread footprint, and its errors on the Pi and on a PC from the same clips */
export type PiTest = { measure: "wer" | "cer"; pi5: number; pc: number; clips: number; same_text_clips: number };
export type OnPi = { cpu_cores: number; ram_mb: number; step_p95_ms: number; runs: number; youtube_test?: PiTest; fleurs_40?: PiTest };
export type ModelRow = {
  id: string; language: string; name: string; native: string; version: number; packaged: string; licence: string;
  measure: "wer" | "cer"; youtube: number; average: number; sets: Record<string, number>;
  cpu_cores: number; ram_mb: number; step_p95_ms: number; footprint_source: string; onnx_mb: number;
  download_bytes: number; readme: string; notes: string | null; pi5?: OnPi | null;
};
export type Models = {
  rows: ModelRow[];
  english?: { name: string; native: string; cpu_cores: number; ram_mb: number; step_p95_ms: number; onnx_mb: number;
    wer_everyday: number; wer_clear: number; pi5?: OnPi | null };
  method: string; measured: string; machine: string; fetched: string;
  pi5?: { method: string; measured: string; machine: string; errors_method: string };
};

/** every language model, measured; null until the build has fetched them once */
export const models: Models | null = modelData?.rows?.length ? modelData : null;
