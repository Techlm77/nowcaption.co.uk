// What every page shares: the head, the skip link, the bar at the top (the same pages on every page,
// with the one you're on marked), and the footer. A page gives its address, title, description and
// content (see home.ts); `page()` makes one from a content file with a hero and sections.
import { $, type DOMContent } from "@xtia/jel";
import type { Block, Hero, Inline, Rich, Section } from "../content/types";
import { footerContact, footerCredit, footerGroups, footerNotices, footerTagline, site, siteNav } from "../content/site";
import { footer } from "../components/footer";
import { head } from "../components/head";
import { header } from "../components/header";
import { hero, section } from "../components/section";
import { skipLink } from "../components/skipLink";

export type Page = {
  path: string;
  title: string;
  description: string;
  main: () => DOMContent;
  updated: Rich;
  structuredData?: object[];
  /** sends old links to this address on to where their content is now (content/oldLinks.ts) */
  oldLinks?: boolean;
  /** this address has moved here: the page only sends visitors on, and isn't in the sitemap */
  movedTo?: string;
};

/** the built CSS and scripts, named by their content (so browsers never keep an old copy) */
export type Assets = { css: string; js: string; oldLinks: string };

/** what a content file for a page gives: see content/about.ts */
type PageContent = { title: string; description: string; updated: Rich; hero: Hero; sections: Section[] };

/** a page made of a hero and sections; with two or more sections that have a short name (`nav`),
 *  the hero ends with a link to each ("On this page") */
export const page = (path: string, content: PageContent, more: Partial<Page> = {}): Page => ({
  path,
  title: content.title,
  description: content.description,
  updated: content.updated,
  main: () => [
    hero({ ...content.hero, blocks: [...content.hero.blocks, ...onThisPage(content.sections)] }),
    content.sections.map(section),
  ],
  ...more,
});

function onThisPage(sections: Section[]): Block[] {
  const links = sections.flatMap((s): Inline[] => (s.nav ? [{ label: s.nav, href: `#${s.id}` }] : []));
  return links.length < 2 ? [] : [{ p: ["On this page: ", ...links.flatMap((l, i) => (i ? [" · ", l] : [l]))], style: "small" }];
}

export function layout(page: Page, assets: Assets) {
  return $.html({
    attribs: { lang: "en-GB" },
    content: [
      head({
        title: page.title, description: page.description, url: `${site.url}${(page.movedTo ?? page.path).replace(/#.*/, "")}`,
        siteName: site.name, author: site.author, icon: site.icon, themeColour: site.themeColour, card: site.socialCard,
        css: `/assets/${assets.css}`, js: `/assets/${assets.js}`,
        redirect: page.oldLinks || page.movedTo ? `/assets/${assets.oldLinks}` : undefined, refresh: page.movedTo,
        structuredData: page.structuredData ?? [],
      }),
      $.body([
        skipLink("main"),
        header({ name: site.name, icon: site.icon, nav: siteNav, current: page.path }),
        $.main({ attribs: { id: "main" }, content: page.main() }),
        footer({
          name: site.name, icon: site.icon, tagline: footerTagline, contact: footerContact, groups: footerGroups,
          notices: footerNotices, credit: footerCredit, updated: page.updated,
        }),
      ]),
    ],
  });
}
