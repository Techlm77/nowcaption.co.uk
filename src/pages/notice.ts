// The official-sources notice.
import { hero, section } from "../components/section";
import * as content from "../content/notice";
import type { Page } from "./layout";

export const notice: Page = {
  path: "/notice/",
  title: content.title,
  description: content.description,
  nav: [{ label: "NowCaption", href: "/" }, { label: "History", href: "/history/" }],
  main: () => [hero(content.hero), content.sections.map(section)],
  updated: content.updated,
};
