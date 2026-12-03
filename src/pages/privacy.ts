// The privacy note for this website.
import { hero, section } from "../components/section";
import * as content from "../content/privacy";
import type { Page } from "./layout";

export const privacy: Page = {
  path: "/privacy/",
  title: content.title,
  description: content.description,
  nav: [{ label: "NowCaption", href: "/" }, { label: "History", href: "/history/" }],
  main: () => [hero(content.hero), content.sections.map(section)],
  updated: content.updated,
};
