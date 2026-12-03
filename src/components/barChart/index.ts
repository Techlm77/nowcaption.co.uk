// Bar charts as SVG, drawn from the numbers: one bar per row, or a pair per row to compare two
// versions (with a key). Bars are drawn against 0 to the chart's `max`, and their values are written
// beside them. In the browser, the bars grow to their values as the chart comes into view.
import { $ } from "@xtia/jel";
import type { BarChart, Chart, PairChart } from "../../content/types";
import { svg } from "../svg";
import { belowFold, onceVisible, reduceMotion, tween } from "../../services/motion";
import "./barChart.css";

const WIDTH = 640;
const number = (value: string) => parseFloat(value.replace(/,/g, ""));
const barWidth = (value: string, max: number, length: number) => (number(value) * length / max).toFixed(1);

export function barChart(chart: Chart) {
  const { id, title, note, label } = chart;
  const [height, marks] = "bars" in chart ? singleBars(chart) : pairedBars(chart);
  const picture = svg("svg", { viewBox: `0 0 ${WIDTH} ${height}`, role: "img", "aria-labelledby": `${id}-svg-title ${id}-svg-desc` }, [
    svg("title", { id: `${id}-svg-title` }, [label]),
    svg("desc", { id: `${id}-svg-desc` }, [describe(chart)]),
    ...marks,
  ]);
  return $.figure({
    classes: "chart",
    attribs: { "aria-labelledby": `${id}-title` },
    content: [$.figcaption({ attribs: { id: `${id}-title` }, content: [$.strong(title), $.br(), " ", $("span.small.muted", note)] }), picture],
  });
}

/** the chart in words, for screen readers */
function describe(chart: Chart) {
  if ("bars" in chart) return chart.bars.map((b) => `${b.name} ${b.value}`).join(", ") + ".";
  const [a, b] = chart.series;
  return chart.rows.map((r) => `${r.name}: ${a.name} ${r.values[0]}, ${b.name} ${r.values[1]}`).join("; ") + ".";
}

/** one bar per row: names on the left of the axis, bars up to 360 px long */
function singleBars({ bars, max }: BarChart): [number, SVGElement[]] {
  const height = 12 + 35 * bars.length;
  const marks: SVGElement[] = [svg("line", { class: "axis", x1: 200, y1: 4, x2: 200, y2: height - 8 })];
  bars.forEach((bar, i) => {
    const width = barWidth(bar.value, max, 360);
    const y = 31 + 35 * i;
    marks.push(
      svg("text", { class: "name", x: 192, y, "text-anchor": "end" }, [bar.name]),
      svg("rect", { class: bar.ours ? "bar ours" : "bar", x: 201, y: y - 15, width, height: 20, rx: 4 }),
      svg("text", { class: "val", x: Math.round(201 + Number(width) + 8), y }, [bar.value]),
    );
  });
  return [height, marks];
}

/** two bars per row (the two series), a key at the top, bars up to 300 px long */
function pairedBars({ series, rows, max }: PairChart): [number, SVGElement[]] {
  const height = 28 + 48 * rows.length + 12;
  const kind = (s: { ours?: boolean }) => (s.ours ? "bar ours" : "bar");
  const marks: SVGElement[] = [
    ...series.flatMap((s, i) => [
      svg("rect", { class: `${kind(s)} key`, x: 190 * i, y: 4, width: 14, height: 14, rx: 3 }),
      svg("text", { class: "name", x: 20 + 190 * i, y: 16 }, [s.label]),
    ]),
    svg("line", { class: "axis", x1: 220, y1: 28, x2: 220, y2: height - 2 }),
  ];
  rows.forEach((row, i) => {
    const y = 60 + 48 * i;
    const widths = row.values.map((v) => barWidth(v, max, 300));
    marks.push(
      svg("text", { class: "name", x: 212, y, "text-anchor": "end" }, [row.name]),
      ...series.map((s, j) => svg("rect", { class: kind(s), x: 221, y: y - 19 + 16 * j, width: widths[j], height: 14, rx: 4 }, [
        svg("title", {}, [`${row.name}, ${s.name}: ${row.values[j]}`]),
      ])),
      svg("text", { class: "val", x: Math.round(221 + Math.max(...widths.map(Number)) + 8), y }, [row.values.join(" → ")]),
    );
  });
  return [height, marks];
}

export function enhanceBarCharts() {
  if (reduceMotion()) return;
  for (const chart of [...document.querySelectorAll<SVGSVGElement>(".chart svg")].filter(belowFold)) {
    const bars = [...chart.querySelectorAll<SVGRectElement>("rect.bar:not(.key)")];
    const widths = bars.map((b) => Number(b.getAttribute("width") ?? 0));
    bars.forEach((b) => b.setAttribute("width", "0"));
    onceVisible([chart], () => bars.forEach((bar, i) => tween(800, (p) => {
      bar.setAttribute("width", String(widths[i] * p));
    }, 120 + i * 60)), "0px 0px -15% 0px");
  }
}
