// Builds the site into dist/:
//   1. bundles src/index.ts, the small browser script (Jel + Timeline), named by its content;
//   2. bundles src/render.ts and runs it here in Node, with linkedom standing in for the browser's
//      DOM, so every page is written out as finished HTML: visitors (and search engines) get all
//      of it without running a script;
//   3. puts every component's CSS into one stylesheet, also named by its content;
//   4. copies public/, and writes the licences, robots.txt, sitemap.xml and .nojekyll.
// The numbers come from data/site-data.json (scripts/fetch-data.mjs), bundled in at step 2.
import { build } from "esbuild";
import { parseHTML } from "linkedom";
import { cp, mkdir, mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const dist = join(root, "dist");
const assets = join(dist, "assets");
const temp = await mkdtemp(join(tmpdir(), "nowcaption-site-"));

await rm(dist, { recursive: true, force: true });
await mkdir(assets, { recursive: true });

// ---------------------------------------------------------------- 1. the browser script
const js = await bundle({
  entryPoints: { main: join(root, "src/index.ts") },
  format: "iife",
  minify: true,
  outdir: assets,
  entryNames: "[name]-[hash]",
  loader: { ".css": "empty" }, // the stylesheet is made at step 3
  legalComments: "eof",
  banner: { js: "/* nowcaption.co.uk. Includes Jel and Timeline by Aleta Lovelace (MIT): /assets/licenses.txt */" },
});

// ---------------------------------------------------------------- 2. the pages
await bundle({ entryPoints: { render: join(root, "src/render.ts") }, format: "esm", platform: "node", outdir: temp });
useLinkedom();
const { pages, render, site } = await import(pathToFileURL(join(temp, "render.js")).href);

// ---------------------------------------------------------------- 3. the stylesheet
const css = await bundle({ entryPoints: { main: join(temp, "render.css") }, minify: true, outdir: assets, entryNames: "[name]-[hash]" });

for (const page of pages) {
  const file = join(dist, page.path, "index.html");
  await mkdir(dirname(file), { recursive: true });
  await writeFile(file, render(page, { css, js }));
}

// ---------------------------------------------------------------- 4. static files, notices, sitemap
await cp(join(root, "public"), dist, { recursive: true });
await writeFile(join(assets, "licenses.txt"), await licences(js));
await writeFile(join(dist, "robots.txt"), `User-agent: *\nAllow: /\n\nSitemap: ${site.url}/sitemap.xml\n`);
await writeFile(join(dist, "sitemap.xml"), sitemap(pages.map((p) => p.path)));
await writeFile(join(dist, ".nojekyll"), "");
await rm(temp, { recursive: true, force: true });

const data = JSON.parse(await readFile(join(root, "data/site-data.json"), "utf8"));
console.log(`Built ${pages.length} pages for NowCaption ${data.github.latest.version} (${data.github.stars} stars, ${data.github.forks} forks, ${data.reviews.ratings.count} rating(s)) → dist/`);

// ---------------------------------------------------------------- helpers

/** runs esbuild and returns the name of the file it wrote (the .js, or the .css for a CSS entry) */
async function bundle(options) {
  const result = await build({ bundle: true, target: "es2022", metafile: true, logLevel: "warning", ...options });
  const out = Object.keys(result.metafile.outputs).find((f) => /\.(js|css)$/.test(f) && !f.endsWith("render.css"));
  return out.split("/").pop();
}

/** the parts of a browser the page code uses, from linkedom */
function useLinkedom() {
  const { window } = parseHTML("<!DOCTYPE html><html><head></head><body></body></html>");
  for (const name of ["window", "document", "Node", "Element", "HTMLElement", "Text"]) globalThis[name] = name === "window" ? window : window[name];
}

/** the notice for the third-party code in the browser script */
async function licences(jsFile) {
  const pkg = async (name) => JSON.parse(await readFile(join(root, `node_modules/${name}/package.json`), "utf8"));
  const jel = await pkg("@xtia/jel"), timeline = await pkg("@xtia/timeline");
  const mit = await readFile(join(root, "node_modules/@xtia/timeline/LICENSE"), "utf8");
  return `Third-party code in this website's script (assets/${jsFile})

${jel.name} ${jel.version}, by ${jel.author}, ${jel.license} licence (${jel.repository.url})
${timeline.name} ${timeline.version}, by ${timeline.author}, ${timeline.license} licence (${timeline.repository.url})

Both are released under this licence (Jel's package states the MIT licence, with the same author):

${mit}`;
}

function sitemap(paths) {
  const today = new Date().toISOString().slice(0, 10);
  const urls = paths.sort().map((p) => `  <url><loc>${site.url}${p}</loc><lastmod>${today}</lastmod></url>`);
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls.join("\n")}\n</urlset>\n`;
}
