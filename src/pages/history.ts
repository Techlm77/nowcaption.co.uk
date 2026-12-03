// The history page: milestones, then every release.
import { hero, section } from "../components/section";
import { sectionLinks } from "../components/sectionNav";
import * as content from "../content/history";
import type { Page } from "./layout";

export const history: Page = {
  path: "/history/",
  title: content.title,
  description: content.description,
  nav: [{ label: "NowCaption", href: "/" }, ...sectionLinks(content.sections)],
  main: () => [hero(content.hero), content.sections.map(section)],
  updated: content.updated,
};
