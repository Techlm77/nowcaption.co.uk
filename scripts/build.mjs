// Builds the site into dist/: bundles src/main.ts (Jel + Timeline + CSS) with esbuild, fills the
// page templates in src/pages with data/site-data.json (from scripts/fetch-data.mjs), and copies
// public/. Every number and review ends up as plain HTML, so visitors only ever load this site.
import { build } from "esbuild";
import { cp, mkdir, readFile, readdir, rm, writeFile } from "node:fs/promises";
import { dirname, join, relative } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const SITE = "https://nowcaption.co.uk";
const LAST_LISTED = "2026-11-16T12:50:34Z"; // newest release written into the history page by hand
const LISTED_COUNT = 35; // releases in that table (three early ones no longer have release pages)

const data = JSON.parse(await readFile(join(root, "data/site-data.json"), "utf8"));
const { github, reviews } = data;

// ---------------------------------------------------------------- helpers
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];
const longDate = (iso) => { const d = new Date(iso); return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]} ${d.getUTCFullYear()}`; };
const tableDate = (iso) => {
  const d = new Date(iso);
  const hm = `${String(d.getUTCHours()).padStart(2, "0")}:${String(d.getUTCMinutes()).padStart(2, "0")}`;
  return `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()].slice(0, 3)} ${d.getUTCFullYear()}, ${hm} UTC`;
};
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const plural = (n, one, many) => (n === 1 ? one : many);

// ---------------------------------------------------------------- values for the templates
const newer = github.releases.filter((r) => r.published > LAST_LISTED);
const releaseLabel = (r) => {
  if (/^v\d/.test(r.tag)) return `NowCaption ${r.tag.slice(1)}`;
  const model = r.tag.match(/^models-v(\d+)$/);
  return model ? `Speech model v${model[1]}` : r.name;
};
const extraRows = newer.map((r) =>
  `          <tr><th scope="row">${tableDate(r.published)}</th><td><a href="${esc(r.url)}">${esc(releaseLabel(r))}</a></td></tr>`).join("\n");

const stars = (n) => "★".repeat(n) + "☆".repeat(5 - n);
const reviewsHtml = reviews.reviews.length
  ? reviews.reviews.map((r) => `      <article class="review">
        <p class="review-stars"><span aria-hidden="true">${stars(r.stars)}</span><span class="sr-only">${r.stars} out of 5 stars</span></p>
        <h3>${esc(r.summary)}</h3>
        <blockquote><p>${esc(r.text)}</p></blockquote>
        <p class="review-meta">${esc(r.author)} · ${esc(r.distro)} · NowCaption ${esc(r.version)} · ${longDate(r.date)}</p>
      </article>`).join("\n")
  : `      <p>No written reviews yet. You can leave one from your software centre's NowCaption page.</p>`;

const count = reviews.ratings.count;
const values = {
  VERSION: github.latest.version,
  RELEASED: longDate(github.latest.published),
  RELEASED_ISO: github.latest.published.slice(0, 10),
  STARS: String(github.stars),
  FORKS: String(github.forks),
  FORKS_LABEL: plural(github.forks, "fork", "forks"),
  RELEASE_COUNT: String(LISTED_COUNT + newer.length),
  EXTRA_RELEASE_ROWS: extraRows,
  RATING_AVERAGE: count ? reviews.ratings.average.toFixed(1) : "–",
  RATING_LABEL: count
    ? `average from ${count} ${plural(count, "rating", "ratings")} in GNOME Software and KDE Discover`
    : "no ratings yet in GNOME Software and KDE Discover",
  REVIEWS_HTML: reviewsHtml,
  REVIEW_SOURCE: esc(reviews.source),
  DATA_DATE: longDate(github.fetched),
  BUILD_DATE: longDate(new Date().toISOString()),
};

// ---------------------------------------------------------------- bundle
await rm(dist, { recursive: true, force: true });
await mkdir(join(dist, "assets"), { recursive: true });
const result = await build({
  entryPoints: { main: join(root, "src/main.ts") },
  bundle: true,
  minify: true,
  format: "iife",
  target: "es2022",
  outdir: join(dist, "assets"),
  entryNames: "[name]-[hash]",
  metafile: true,
  legalComments: "eof",
  banner: { js: "/* nowcaption.co.uk. Includes Jel and Timeline by Aleta Lovelace (MIT): /assets/licenses.txt */" },
  logLevel: "warning",
});
const outputs = Object.keys(result.metafile.outputs).map((f) => relative(join(dist, "assets"), join(root, f)));
values.JS_FILE = outputs.find((f) => f.endsWith(".js"));
values.CSS_FILE = outputs.find((f) => f.endsWith(".css"));

// ---------------------------------------------------------------- pages
const pages = [];
async function render(dir) {
  for (const entry of await readdir(dir, { withFileTypes: true })) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) { await render(path); continue; }
    if (!entry.name.endsWith(".html")) continue;
    const rel = relative(join(root, "src/pages"), path);
    let html = await readFile(path, "utf8");
    html = html.replace(/\{\{([A-Z_]+)\}\}/g, (all, key) => {
      if (!(key in values)) throw new Error(`${rel}: no value for ${all}`);
      return values[key];
    });
    await mkdir(dirname(join(dist, rel)), { recursive: true });
    await writeFile(join(dist, rel), html);
    pages.push("/" + rel.replace(/index\.html$/, ""));
  }
}
await render(join(root, "src/pages"));

// ---------------------------------------------------------------- static files, notices, sitemap
await cp(join(root, "public"), dist, { recursive: true });
const mit = await readFile(join(root, "node_modules/@xtia/timeline/LICENSE"), "utf8");
const pkg = async (name) => JSON.parse(await readFile(join(root, `node_modules/${name}/package.json`), "utf8"));
const jel = await pkg("@xtia/jel"), timeline = await pkg("@xtia/timeline");
await writeFile(join(dist, "assets/licenses.txt"), `Third-party code in this website's script (assets/${values.JS_FILE})

${jel.name} ${jel.version}, by ${jel.author}, ${jel.license} licence (${jel.repository.url})
${timeline.name} ${timeline.version}, by ${timeline.author}, ${timeline.license} licence (${timeline.repository.url})

Both are released under this licence (Jel's package states the MIT licence, with the same author):

${mit}`);
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${SITE}/sitemap.xml\n`);
const today = new Date().toISOString().slice(0, 10);
await writeFile(join(dist, "sitemap.xml"), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${pages.sort().map((p) => `  <url><loc>${SITE}${p}</loc><lastmod>${today}</lastmod></url>`).join("\n")}
</urlset>
`);
await writeFile(join(dist, ".nojekyll"), "");
console.log(`Built ${pages.length} pages for NowCaption ${values.VERSION} (${values.STARS} stars, ${values.FORKS} forks, ${count} rating(s)) → dist/`);
