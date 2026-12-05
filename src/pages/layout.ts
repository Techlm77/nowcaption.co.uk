// What every page shares: the head, the skip link, the bar at the top, and the footer. A page
// gives its title, description, sections for the bar and its content (see home.ts).
import { $, type DOMContent } from "@xtia/jel";
import type { Link, Rich } from "../content/types";
import { footerCredit, footerGroups, footerNotices, footerTagline, site } from "../content/site";
import { footer } from "../components/footer";
import { head } from "../components/head";
import { header } from "../components/header";
import { skipLink } from "../components/skipLink";

export type Page = {
  path: string;
  title: string;
  description: string;
  nav: Link[];
  main: () => DOMContent;
  updated: Rich;
  structuredData?: object[];
};

/** the built CSS and script, named by their content (so browsers never keep an old copy) */
export type Assets = { css: string; js: string };

export function layout(page: Page, assets: Assets) {
  return $.html({
    attribs: { lang: "en-GB" },
    content: [
      head({
        title: page.title, description: page.description, url: `${site.url}${page.path}`,
        siteName: site.name, author: site.author, icon: site.icon, themeColour: site.themeColour, card: site.socialCard,
        css: `/assets/${assets.css}`, js: `/assets/${assets.js}`,
        structuredData: page.structuredData ?? [],
      }),
      $.body([
        skipLink("main"),
        header({ name: site.name, icon: site.icon, nav: page.nav }),
        $.main({ attribs: { id: "main" }, content: page.main() }),
        footer({
          name: site.name, icon: site.icon, tagline: footerTagline, groups: footerGroups,
          notices: footerNotices, credit: footerCredit, updated: page.updated,
        }),
      ]),
    ],
  });
}
