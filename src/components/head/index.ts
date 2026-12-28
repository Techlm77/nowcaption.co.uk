// A page's <head>: title and description, the security policy (only this site's own files may
// load), the address search engines should use, the card shown when the page is shared, and
// structured data for search engines. `redirect` is a script that runs before the page is drawn
// (sending old links on to where their content is now); `refresh` sends browsers without scripts
// to another address (a page that has moved).
import { $ } from "@xtia/jel";

const CSP = "default-src 'none'; img-src 'self'; style-src 'self'; script-src 'self'; base-uri 'none'; form-action 'none'";

type Card = { src: string; width: number; height: number; alt: string };

type HeadOptions = {
  title: string; description: string; url: string;
  siteName: string; author: string; icon: string; themeColour: string; card: Card;
  css: string; js: string; redirect?: string; refresh?: string;
  structuredData: object[];
};

const meta = (attribs: Record<string, string | number>) => $.meta({ attribs });
const og = (property: string, content: string | number) => meta({ property: `og:${property}`, content });

export function head(o: HeadOptions) {
  return $.head([
    meta({ charset: "utf-8" }),
    meta({ name: "viewport", content: "width=device-width, initial-scale=1" }),
    meta({ "http-equiv": "Content-Security-Policy", content: CSP }),
    o.redirect ? $.script({ src: o.redirect }) : null,
    o.refresh ? $.noscript(meta({ "http-equiv": "refresh", content: `0; url=${o.refresh}` })) : null,
    $.title(o.title),
    meta({ name: "description", content: o.description }),
    $.link({ href: o.url, attribs: { rel: "canonical" } }),
    $.link({ href: o.icon, attribs: { rel: "icon", type: "image/png" } }),
    $.link({ href: o.css, attribs: { rel: "stylesheet" } }),
    $.script({ src: o.js, attribs: { defer: true } }),
    meta({ name: "theme-color", content: o.themeColour }),
    meta({ name: "author", content: o.author }),
    sharing(o),
    o.structuredData.map((data) => $.script({ attribs: { type: "application/ld+json" }, content: json(data) })),
  ]);
}

/** Open Graph tags: what chat apps and social sites show for a link to the page */
function sharing({ title, description, url, siteName, card }: HeadOptions) {
  return [
    og("type", "website"), og("site_name", siteName), og("title", title), og("description", description), og("url", url),
    og("image", new URL(card.src, url).href), og("image:width", card.width), og("image:height", card.height), og("image:alt", card.alt),
    meta({ name: "twitter:card", content: "summary_large_image" }),
  ];
}

/** JSON for a script tag: "<" is escaped, so nothing in it can close the tag */
const json = (data: object) => JSON.stringify(data, null, 2).replace(/</g, "\\u003c");
