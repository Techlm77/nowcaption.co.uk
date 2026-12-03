// The big link buttons under a page's title; `badge` adds a small count, like GitHub's stars.
import { $ } from "@xtia/jel";
import type { Action } from "../../content/types";
import { link } from "../link";
import "./actions.css";

// the spaces between the buttons keep their words apart when the page is read as text
export const actions = (list: Action[]) => $("div.actions", list.flatMap((a, i) => (i ? [" ", action(a)] : [action(a)])));

function action({ label, href, primary, badge }: Action) {
  const count = badge ? [" ", $.span({ classes: "count", attribs: { title: badge.title }, content: badge.text })] : null;
  return link([label, count], href, { classes: ["button", { secondary: !primary }] });
}
