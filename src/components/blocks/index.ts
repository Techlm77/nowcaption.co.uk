// A section's blocks (see content/types.ts), each drawn by its own component.
import { $, type DOMContent } from "@xtia/jel";
import type { Block } from "../../content/types";
import { actions } from "../actions";
import { barChart } from "../barChart";
import { cards } from "../cards";
import { codeBlock } from "../codeBlock";
import { questions } from "../faq";
import { languages } from "../languages";
import { note } from "../note";
import { reviews } from "../review";
import { rich } from "../richText";
import { screenshot, screenshots } from "../screenshot";
import { stats } from "../stats";
import { table } from "../table";
import { timeline } from "../timeline";

export const blocks = (list: Block[]): DOMContent => list.map(block);

function block(b: Block): DOMContent {
  if ("p" in b) return $.p({ classes: b.style, content: rich(b.p) });
  if ("h2" in b) return $.h2({ attribs: { id: b.id }, content: b.h2 });
  if ("h3" in b) return $.h3({ attribs: { id: b.id }, content: b.h3 });
  if ("list" in b) return b.ordered ? $.ol(b.list.map((i) => $.li(rich(i)))) : $.ul(b.list.map((i) => $.li(rich(i))));
  if ("note" in b) return note(b.note);
  if ("codeBlock" in b) return codeBlock(b.codeBlock);
  if ("actions" in b) return actions(b.actions);
  if ("stats" in b) return stats(b.stats, b);
  if ("screenshot" in b) return screenshot(b.screenshot);
  if ("screenshots" in b) return screenshots(b.screenshots);
  if ("table" in b) return table(b.table);
  if ("chart" in b) return barChart(b.chart);
  if ("cards" in b) return cards(b.cards);
  if ("timeline" in b) return timeline(b.timeline);
  if ("reviews" in b) return reviews(b.reviews);
  if ("languages" in b) return languages(b.languages, b);
  return questions(b.questions);
}
