// /history/ moved to the About page (content/about.ts). Its old address only sends visitors on,
// keeping any #id (/history/#releases goes to /about/#releases); without a script, a link and a
// refresh do it.
import { hero } from "../components/section";
import * as content from "../content/history";
import { movedPages } from "../content/oldLinks";
import type { Page } from "./layout";

const to = movedPages["/history/"];

export const historyMoved: Page = {
  path: "/history/",
  movedTo: to,
  title: content.title,
  description: content.description,
  updated: content.updated,
  main: () => hero({
    title: content.hero.title,
    blocks: [{ p: ["NowCaption’s history is now on the ", { label: "About page", href: to }, "."], style: "lead" }],
  }),
};
