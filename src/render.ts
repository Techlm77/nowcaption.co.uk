// Build time: every page as finished HTML, so visitors and search engines get all of it without
// running a script. scripts/build.mjs runs this in Node, with linkedom standing in for the browser's
// DOM, and writes each page to dist/. In the browser, src/index.ts then adds the behaviours.
import "./styles/theme.css";
import "./styles/base.css";
import { layout, type Assets, type Page } from "./pages/layout";
import { home } from "./pages/home";
import { download } from "./pages/download";
import { features } from "./pages/features";
import { languagesPage } from "./pages/languages";
import { howItWorks } from "./pages/howItWorks";
import { about } from "./pages/about";
import { help } from "./pages/help";
import { privacy } from "./pages/privacy";
import { notice } from "./pages/notice";
import { historyMoved } from "./pages/history";
import { movedPages, oldHomeLinks } from "./content/oldLinks";

export { site } from "./content/site";
export const pages: Page[] = [home, download, features, languagesPage, howItWorks, about, help, privacy, notice, historyMoved];

const has = (o: object, key: string) => Object.prototype.hasOwnProperty.call(o, key);

/**
 * Every page as HTML. Links between the pages are pointed at where things are now: content written
 * for the old home page says "#benchmarks", which becomes "/how-it-works/#benchmarks" on any other
 * page, and "/history/" becomes "/about/#milestones". The build stops if a link to one of the pages,
 * or an old address in content/oldLinks.ts, doesn't land on something.
 */
export function renderAll(assets: Assets) {
  const built = pages.map((page) => ({ page, root: layout(page, assets).element as Element }));
  const ids = new Map(built.map(({ page, root }) => [page.path, new Set([...root.querySelectorAll("[id]")].map((e) => e.id))]));
  const fail = (message: string): never => { throw new Error(message); };
  const lands = (to: string) => { const [path, id] = to.split("#"); return !!ids.get(path)?.has(id); };

  for (const [id, to] of Object.entries(oldHomeLinks)) {
    if (ids.get("/")?.has(id)) fail(`content/oldLinks.ts: #${id} is still on the home page`);
    if (!lands(to)) fail(`content/oldLinks.ts: /#${id} goes to ${to}, which isn't there`);
  }
  for (const [from, to] of Object.entries(movedPages)) if (!lands(to)) fail(`content/oldLinks.ts: ${from} goes to ${to}, which isn't there`);

  /** where a link goes now, written relative to the page it's on */
  function resolve(href: string, from: string): string {
    const local = href.startsWith("#") || (href.startsWith("/") && !href.startsWith("//"));
    if (!local) return href;
    let [path, id = ""] = href.split("#");
    path ||= from;
    if (has(movedPages, path)) [path, id] = id ? [movedPages[path].split("#")[0], id] : movedPages[path].split("#");
    if (!ids.has(path)) return href; // a file, not a page: /assets/…, /data/…
    if (id && !ids.get(path)!.has(id)) {
      // written for the old home page: find where that part is now
      const now = has(oldHomeLinks, id) ? oldHomeLinks[id] : [...ids].filter(([, set]) => set.has(id)).map(([p]) => `${p}#${id}`);
      if (typeof now === "string") [path, id] = now.split("#");
      else if (now.length === 1) [path, id] = now[0].split("#");
      else fail(`${from}: the link to ${href} goes ${now.length ? `to more than one page (${now.join(", ")})` : "nowhere"}`);
    }
    return path === from ? (id ? `#${id}` : href) : `${path}${id ? `#${id}` : ""}`;
  }

  return built.map(({ page, root }) => {
    for (const a of root.querySelectorAll("a[href]")) a.setAttribute("href", resolve(a.getAttribute("href")!, page.path));
    return { page, html: `<!DOCTYPE html>\n${root.outerHTML}\n` };
  });
}
