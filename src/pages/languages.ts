// The languages page.
import { hero, section } from "../components/section";
import { sectionLinks } from "../components/sectionNav";
import * as content from "../content/languagesPage";
import type { Page } from "./layout";

export const languagesPage: Page = {
  path: "/languages/",
  title: content.title,
  description: content.description,
  nav: [{ label: "NowCaption", href: "/" }, ...sectionLinks(content.sections)],
  main: () => [hero(content.hero), content.sections.map(section)],
  updated: content.updated,
};
