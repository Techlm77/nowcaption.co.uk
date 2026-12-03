// Line icons, drawn as SVG. Add one to `shapes`.
import { svg } from "../svg";
import "./glyph.css";

type Part = [tag: "path", attrs: Record<string, string>];
const line = { fill: "none", stroke: "currentColor", "stroke-linecap": "round" };
const shapes: Record<string, [viewBox: string, parts: Part[]]> = {
  close: ["0 0 16 16", [["path", { ...line, d: "M4.5 4.5l7 7M11.5 4.5l-7 7", "stroke-width": "1.6" }]]],
  back: ["0 0 16 16", [["path", { ...line, d: "M10 3.5L5.5 8l4.5 4.5", "stroke-width": "1.8", "stroke-linejoin": "round" }]]],
  next: ["0 0 16 16", [["path", { ...line, d: "M6 3.5L10.5 8 6 12.5", "stroke-width": "1.8", "stroke-linejoin": "round" }]]],
};

export function glyph(name: keyof typeof shapes) {
  const [viewBox, parts] = shapes[name];
  return svg("svg", { viewBox, "aria-hidden": "true", class: "glyph" }, parts.map(([tag, attrs]) => svg(tag, attrs)));
}
