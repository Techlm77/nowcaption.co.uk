// A table in its own box, which scrolls sideways on small screens. The first cell of each row is
// its heading; number columns line up on the right; highlighted rows are NowCaption's.
import { $ } from "@xtia/jel";
import type { Rich, Row, Table } from "../../content/types";
import { rich } from "../richText";
import "./table.css";

export function table({ id, caption, note, columns, rows }: Table) {
  const captionId = `${id}-caption`;
  const num = columns.map((c) => typeof c !== "string");
  const head = columns.map((c) => $.th({
    classes: { num: typeof c !== "string" },
    attribs: { scope: "col" },
    content: typeof c === "string" ? c : c.label,
  }));
  return $.div({
    classes: "table-wrap",
    attribs: { role: "region", "aria-labelledby": captionId, tabindex: 0 },
    content: $.table([
      $.caption({ attribs: { id: captionId }, content: [caption, note ? [" ", $("span.small", rich(note))] : null] }),
      $.thead($.tr(head)),
      $.tbody(rows.map((r) => row(r, num))),
    ]),
  });
}

function row(r: Row, num: boolean[]) {
  const highlight = !Array.isArray(r);
  const cells = highlight ? r.highlight : r;
  return $.tr({ classes: { highlight }, content: cells.map((c, i) => cell(c, i, num[i])) });
}

function cell(content: Rich, column: number, num: boolean) {
  if (column === 0) return $.th({ attribs: { scope: "row" }, content: rich(content) });
  return $.td({ classes: { num }, content: rich(content) });
}
