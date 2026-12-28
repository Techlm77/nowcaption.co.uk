// In the browser, in the <head> of the home page and of pages that have moved, before anything is
// drawn: an old link (nowcaption.co.uk/#models, /history/) goes on to where its content is now.
// The addresses are in content/oldLinks.ts.
import { movedPages, oldHomeLinks } from "./content/oldLinks";

const has = (o: object, key: string) => Object.prototype.hasOwnProperty.call(o, key);

function go() {
  const path = location.pathname.replace(/index\.html$/, "");
  const id = location.hash.slice(1);
  const to = has(movedPages, path)
    ? (id ? movedPages[path].replace(/#.*/, "") + location.hash : movedPages[path])
    : path === "/" && has(oldHomeLinks, id) ? oldHomeLinks[id] : null;
  if (to) location.replace(to);
}

go();
addEventListener("hashchange", go);
