// Fetches the numbers and reviews the site shows, at build time, into data/site-data.json.
// Visitors' browsers never contact GitHub or any other service: everything is written into
// the pages as plain HTML. If a fetch fails, the last saved data is kept and the build goes on.
// No dependencies: Node 20+ has fetch built in. Set GITHUB_TOKEN to raise GitHub's rate limit.
// For previews: NC_TRAINING_FILE=<path> reads the language training status from a file instead of
// techlm77.co.uk, and NC_REQUESTS_FILE=<path> reads language requests from a file of issues (as
// GitHub's issues API returns them) instead of GitHub.
import { readFile, writeFile } from "node:fs/promises";

const REPO = "Techlm77/NowCaption";
const REVIEWS_URL = "https://techlm77.co.uk/data/nowcaption-reviews.json";
const TRAINING_URL = "https://techlm77.co.uk/data/nowcaption-training.json";
const LANGUAGE_STATES = ["ready", "training", "next", "waiting"];
const REQUEST_LABEL = "language request"; // the label the issue form gives a request
const WORKING_LABEL = "working on it";    // added by hand when work on a requested language starts
// Requests made in a comment instead of a language request issue, counted by hand with the issues
// (each person once per language).
const COMMENT_REQUESTS = [
  { language: "he", login: "bbb651", url: "https://github.com/Techlm77/NowCaption/issues/2#issuecomment-7086409330" }, // 22 Nov 2026
];
const OUT = new URL("../data/site-data.json", import.meta.url);

const headers = { "User-Agent": "nowcaption.co.uk-build", Accept: "application/vnd.github+json" };
// the token goes to GitHub's API only, never to the other sites the data comes from
const auth = process.env.GITHUB_TOKEN ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` } : {};

async function getJson(url, extraHeaders = {}) {
  const github = new URL(url).origin === "https://api.github.com";
  const res = await fetch(url, { headers: { ...headers, ...(github ? auth : {}), ...extraHeaders }, signal: AbortSignal.timeout(20_000) });
  if (!res.ok) throw new Error(`${url}: HTTP ${res.status}`);
  return res.json();
}

let saved = {};
try { saved = JSON.parse(await readFile(OUT, "utf8")); } catch { /* first run */ }
const data = { ...saved };

try {
  const repo = await getJson(`https://api.github.com/repos/${REPO}`);
  // every release, page by page (GitHub gives at most 100 at a time)
  const releases = [];
  for (let page = 1; ; page++) {
    const part = await getJson(`https://api.github.com/repos/${REPO}/releases?per_page=100&page=${page}`);
    releases.push(...part);
    if (part.length < 100) break;
  }
  // Downloads of the app itself, as GitHub counts them: its AppImage and Flatpak files, in every release. Only
  // people download those. Left out: the .deb, .rpm and pacman packages in the repository releases (the
  // repository checks in .github/workflows install them after every release, so their counts are mostly ours),
  // the small files that check for updates (.zsync), signatures, repository indexes and the speech models.
  const appFile = /\.(AppImage|flatpak)$/;
  const downloads = releases.filter((r) => !r.draft)
    .flatMap((r) => r.assets ?? []).filter((a) => appFile.test(a.name)).reduce((n, a) => n + a.download_count, 0);
  const published = releases.filter((r) => !r.draft && !r.prerelease)
    .map((r) => ({ tag: r.tag_name, name: r.name || r.tag_name, published: r.published_at, url: r.html_url }))
    .sort((a, b) => a.published.localeCompare(b.published));
  const app = published.filter((r) => /^v\d+\.\d+\.\d+$/.test(r.tag));
  const latest = app.at(-1);
  if (!latest) throw new Error("no app release found");
  data.github = {
    stars: repo.stargazers_count,
    forks: repo.forks_count,
    downloads,
    latest: { ...latest, version: latest.tag.slice(1) },
    releases: published,
    fetched: new Date().toISOString(),
  };
  console.log(`GitHub: ${data.github.stars} stars, ${data.github.forks} forks, ${downloads} downloads, latest ${latest.tag}`);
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

// The languages being trained and how far along each is. Optional: with none saved yet, the site
// is built without its Languages section.
try {
  const file = process.env.NC_TRAINING_FILE;
  const feed = file ? JSON.parse(await readFile(file, "utf8")) : await getJson(TRAINING_URL, { Accept: "application/json" });
  data.training = checkTraining(feed);
  const ready = data.training.languages.filter((l) => l.status === "ready").length;
  console.log(`Languages: ${ready} of ${data.training.languages.length} ready, as of ${data.training.updated}${file ? ` (from ${file})` : ""}`);
} catch (e) {
  console.warn(`Training status fetch failed, ${data.training ? "keeping the saved status" : "no status saved: the Languages section is left out"}: ${e.message}`);
}

// Requests to have a language first: GitHub issues with the "language request" label, open and closed.
if (data.training) {
  try {
    const file = process.env.NC_REQUESTS_FILE;
    const issues = file ? JSON.parse(await readFile(file, "utf8")) : await requestIssues();
    data.requests = { languages: countRequests(issues, data.training.languages), fetched: new Date().toISOString() };
    const asked = Object.entries(data.requests.languages).map(([code, r]) => `${code} ${r.people}${r.working ? " (being worked on)" : ""}`);
    console.log(`Language requests: ${asked.length ? asked.join(", ") : "none"}${file ? ` (from ${file})` : ""}`);
  } catch (e) {
    console.warn(`Language requests fetch failed, keeping the saved requests: ${e.message}`);
  }
}

if (!data.github || !data.reviews) {
  console.error("No data saved yet and a fetch failed: the build needs data/site-data.json.");
  process.exit(1);
}
// Every language model, measured, for the Language models table and /data/language-models.json: the packs
// NowCaption offers now (NowCaption Web's catalogue lists the same packs as the app's, with their folders on Hugging
// Face), each pack's own manifest.json there, and data/model-footprint-1t.json: the packs measured on 2 threads before
// 11 December 2026 measured again on 1 thread, as NowCaption runs them, so the table compares like with like.
const WEB_CATALOGUE = "https://web.nowcaption.co.uk/models/catalogue.json";
try {
  const footprint = JSON.parse(await readFile(new URL("../data/model-footprint-1t.json", import.meta.url), "utf8"));
  // the same models on a Raspberry Pi 5 (data/pi5-1t.json): footprint on 1 thread, and errors on the Pi and a PC
  const pi5 = JSON.parse(await readFile(new URL("../data/pi5-1t.json", import.meta.url), "utf8"));
  const onPi = (id) => pi5.models[id] ?? null;
  const catalogue = await getJson(WEB_CATALOGUE, { Accept: "application/json" });
  const base = new URL(catalogue.base, WEB_CATALOGUE).href;
  const rows = [];
  for (const language of catalogue.languages) {
    const folder = language.files?.[0]?.path?.split("/")[0];
    if (!folder || language.code === "en") continue;
    const m = await getJson(`${base}${folder}/manifest.json`, { Accept: "application/json" });
    rows.push({ ...modelRow(language, m, `${base}${folder}/README.txt`, footprint), pi5: onPi(m.id) });
  }
  if (!rows.length) throw new Error("no packs in the catalogue");
  const english = footprint.models["english-v4"];
  data.models = {
    rows: rows.sort((a, b) => a.name.localeCompare(b.name)),
    english: english && { ...english, name: "English", native: "English", pi5: onPi("english-v4") },
    method: footprint.method, measured: footprint.measured, machine: footprint.machine,
    pi5: { method: pi5.method, measured: pi5.measured, machine: pi5.machine, errors_method: pi5.errors_method },
    fetched: new Date().toISOString(),
  };
  console.log(`Language models: ${rows.length} packs${english ? " and English" : ""}`);
} catch (e) {
  console.warn(`Language models fetch failed, ${data.models ? "keeping the saved ones" : "no table"}: ${e.message}`);
}

await writeFile(OUT, JSON.stringify(data, null, 2) + "\n");

/** the training status, checked: a date, and languages each with a code, a name and a known status */
function checkTraining(feed) {
  if (!feed || typeof feed !== "object" || !Array.isArray(feed.languages) || !feed.languages.length) throw new Error("unexpected format");
  if (typeof feed.updated !== "string" || Number.isNaN(Date.parse(feed.updated))) throw new Error("no valid \"updated\" date");
  const codes = new Set(), names = new Set();
  const languages = feed.languages.map((l) => {
    const code = l?.code, name = typeof l?.name === "string" ? l.name.trim() : l?.name, status = l?.status;
    if (typeof code !== "string" || !/^[a-z]{2,3}(-[A-Za-z0-9]{2,8})*$/.test(code)) throw new Error(`bad language code ${JSON.stringify(code)}`);
    if (typeof name !== "string" || !/^\p{L}[\p{L}\p{M} '’()-]{0,39}$/u.test(name)) throw new Error(`bad language name ${JSON.stringify(name)}`);
    if (!LANGUAGE_STATES.includes(status)) throw new Error(`bad status ${JSON.stringify(status)} for ${name}`);
    if (codes.has(code) || names.has(name.toLowerCase())) throw new Error(`${name} (${code}) is listed twice`);
    codes.add(code); names.add(name.toLowerCase());
    const estimate = checkEstimate(l?.estimate, status, feed.updated);
    return estimate ? { code, name, status, estimate } : { code, name, status };
  });
  const ready = languages.filter((l) => l.status === "ready").length;
  if ((feed.ready !== undefined && feed.ready !== ready) || (feed.total !== undefined && feed.total !== languages.length)) {
    throw new Error(`the counts (${feed.ready} of ${feed.total} ready) don't match the list (${ready} of ${languages.length})`);
  }
  return { updated: new Date(feed.updated).toISOString(), languages };
}

/** an expected date (YYYY-MM-DD) for a language still training or up next, within 200 days of the
 *  status; anything else is dropped rather than failing the whole status */
function checkEstimate(value, status, updated) {
  if (value === undefined || !["training", "next"].includes(status)) return undefined;
  if (typeof value !== "string" || !/^\d{4}-\d{2}-\d{2}$/.test(value)) return undefined;
  const t = Date.parse(`${value}T12:00:00Z`), from = Date.parse(updated);
  if (Number.isNaN(t) || new Date(t).toISOString().slice(0, 10) !== value) return undefined;
  return t > from - 86400e3 && t < from + 200 * 86400e3 ? value : undefined;
}

/** every issue with the request label, open and closed (GitHub's issues API also returns pull requests) */
async function requestIssues() {
  const issues = [];
  for (let page = 1; page <= 20; page++) {
    const batch = await getJson(`https://api.github.com/repos/${REPO}/issues?labels=${encodeURIComponent(REQUEST_LABEL)}&state=all&per_page=100&page=${page}`);
    if (!Array.isArray(batch)) throw new Error("unexpected format");
    issues.push(...batch);
    if (batch.length < 100) break;
  }
  return issues;
}

/** per language code: how many different people asked for it, and whether an open request is being worked on */
function countRequests(issues, languages) {
  if (!Array.isArray(issues)) throw new Error("unexpected format");
  const byName = new Map(languages.map((l) => [l.name.toLowerCase(), l.code]));
  const people = new Map(), working = new Set();
  for (const issue of issues) {
    if (!issue || issue.pull_request || typeof issue.user?.login !== "string") continue;
    const code = requestedLanguage(issue, byName);
    if (!code) continue;
    if (!people.has(code)) people.set(code, new Set());
    people.get(code).add(issue.user.login.toLowerCase());
    const labels = Array.isArray(issue.labels) ? issue.labels.map((l) => String(typeof l === "string" ? l : l?.name).toLowerCase()) : [];
    if (issue.state === "open" && labels.includes(WORKING_LABEL)) working.add(code);
  }
  const codes = new Set(languages.map((l) => l.code));
  for (const { language, login } of COMMENT_REQUESTS) {
    if (!codes.has(language)) continue;
    if (!people.has(language)) people.set(language, new Set());
    people.get(language).add(login.toLowerCase());
  }
  return Object.fromEntries(languages.filter((l) => people.has(l.code))
    .map((l) => [l.code, { people: people.get(l.code).size, working: working.has(l.code) }]));
}

/** the language an issue asks for: the name after "Language request:" in its title, or else the
 *  answer under "### Language" in the issue form's text; only a language in the list counts */
function requestedLanguage({ title, body }, byName) {
  const fromTitle = typeof title === "string" ? /^\s*language request:\s*(.+?)\s*$/i.exec(title)?.[1] : undefined;
  const fromForm = typeof body === "string" ? /^###[ \t]*language[ \t]*\r?\n(?:[ \t]*\r?\n)*[ \t]*(\S[^\r\n]*?)[ \t]*$/im.exec(body)?.[1] : undefined;
  return [fromTitle, fromForm].map((name) => name && byName.get(name.toLowerCase())).find(Boolean);
}

/** one pack's row: its own test results and size, and its footprint on 1 thread (its manifest's own figures when it
 *  was measured on 1 thread, else the remeasured ones) */
function modelRow(language, m, readme, footprint) {
  const t = m.test ?? {}, fp = m.footprint ?? {};
  const key = "cer_youtube" in t ? "cer" : "wer";
  const own = fp.threads === 1 ? fp : null, again = footprint.models[m.id];
  const one = own ?? again;
  if (!one) throw new Error(`${m.id}: no 1-thread footprint`);
  return {
    id: m.id, language: m.language, name: m.language_name, native: language.native, version: m.version,
    packaged: m.packaged, licence: m.licence, measure: key, youtube: t[`${key}_youtube`], average: t[`${key}_average`],
    sets: t[`${key}_sets`] ?? {}, cpu_cores: one.cpu_cores, ram_mb: one.ram_mb, step_p95_ms: one.step_p95_ms,
    footprint_source: own ? "manifest" : "measured again on 1 thread", onnx_mb: fp.onnx_mb,
    download_bytes: m.download_bytes, readme, notes: m.notes ?? null,
  };
}
