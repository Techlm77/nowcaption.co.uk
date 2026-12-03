// Fetches the numbers and reviews the site shows, at build time, into data/site-data.json.
// Visitors' browsers never contact GitHub or any other service: everything is written into
// the pages as plain HTML. If a fetch fails, the last saved data is kept and the build goes on.
// No dependencies: Node 20+ has fetch built in. Set GITHUB_TOKEN to raise GitHub's rate limit.
import { readFile, writeFile } from "node:fs/promises";

const REPO = "Techlm77/NowCaption";
const REVIEWS_URL = "https://techlm77.co.uk/data/nowcaption-reviews.json";
const OUT = new URL("../data/site-data.json", import.meta.url);

const headers = { "User-Agent": "nowcaption.co.uk-build", Accept: "application/vnd.github+json" };
if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;

async function getJson(url, extraHeaders = {}) {
  const res = await fetch(url, { headers: { ...headers, ...extraHeaders }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

let saved = {};
try { saved = JSON.parse(await readFile(OUT, "utf8")); } catch { /* first run */ }
const data = { ...saved };

try {
  const repo = await getJson(`https://api.github.com/repos/${REPO}`);
  const releases = await getJson(`https://api.github.com/repos/${REPO}/releases?per_page=100`);
  const published = releases.filter((r) => !r.draft && !r.prerelease)
    .map((r) => ({ tag: r.tag_name, name: r.name || r.tag_name, published: r.published_at, url: r.html_url }))
    .sort((a, b) => a.published.localeCompare(b.published));
  const app = published.filter((r) => /^v\d+\.\d+\.\d+$/.test(r.tag));
  const latest = app.at(-1);
  if (!latest) throw new Error("no app release found");
  data.github = {
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    latest: { ...latest, version: latest.tag.slice(1) },
    releases: published,
    fetched: new Date().toISOString(),
  };
  console.log(`GitHub: ${data.github.stars} stars, ${data.github.forks} forks, latest ${latest.tag}`);
} catch (e) {
  console.warn(`GitHub fetch failed, keeping the saved numbers: ${e.message}`);
}

try {
  const reviews = await getJson(REVIEWS_URL, { Accept: "application/json" });
  if (!Array.isArray(reviews.reviews) || typeof reviews.ratings?.count !== "number") throw new Error("unexpected format");
  data.reviews = reviews;
  console.log(`Reviews: ${reviews.ratings.count} rating(s), ${reviews.reviews.length} review(s)`);
} catch (e) {
  console.warn(`Reviews fetch failed, keeping the saved reviews: ${e.message}`);
}

if (!data.github || !data.reviews) {
  console.error("No data saved yet and a fetch failed: the build needs data/site-data.json.");
  process.exit(1);
}
await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");
