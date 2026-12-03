// Line icons, drawn as SVG (Jel makes HTML elements, so these are built here). Add one to `shapes`.
type Part = [tag: "path" | "rect" | "circle", attrs: Record<string, string>];
const S = { fill: "none", stroke: "currentColor" };
const shapes: Record<string, [viewBox: string, parts: Part[]]> = {
  terminal: ["0 0 24 24", [["path", { ...S, d: "M5.5 8l4 4-4 4M12 16.5h6.5", "stroke-width": "2", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
  apps: ["0 0 24 24", [["path", { ...S, d: "M6 8.5h12l-1 10.5a1.5 1.5 0 0 1-1.5 1.4h-7A1.5 1.5 0 0 1 7 19zM9 8.5V7a3 3 0 0 1 6 0v1.5", "stroke-width": "1.9", "stroke-linejoin": "round" }]]],
  linuxplay: ["0 0 24 24", [["rect", { ...S, x: "2.5", y: "4", width: "19", height: "13", rx: "2.2", "stroke-width": "1.8" }], ["path", { d: "M8 21h8M12 17v4", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round" }], ["path", { d: "M10 8v5l4.2-2.5z", fill: "currentColor" }]]],
  wallpaper: ["0 0 24 24", [["rect", { ...S, x: "3", y: "4.5", width: "18", height: "15", rx: "2.2", "stroke-width": "1.8" }], ["path", { ...S, d: "M3.5 16.5l5-5 4 4 2.5-2.5 5.5 5.5", "stroke-width": "1.8", "stroke-linejoin": "round" }], ["circle", { cx: "16", cy: "9", r: "1.7", fill: "currentColor" }]]],
  lfs: ["0 0 24 24", [["path", { ...S, d: "M12 3l8 4.5-8 4.5-8-4.5zM4 12l8 4.5 8-4.5M4 16.5L12 21l8-4.5", "stroke-width": "1.8", "stroke-linejoin": "round" }]]],
  wave: ["0 0 24 24", [["path", { ...S, d: "M3 12h1.5M6.5 8v8M9.5 5v14M12.5 9v6M15.5 6.5v11M18.5 10v4M21 12h0", "stroke-width": "1.9", "stroke-linecap": "round" }]]],
  github: ["0 0 24 24", [["path", { fill: "currentColor", d: "M12 2.5a9.5 9.5 0 0 0-3 18.5c.5.1.7-.2.7-.5v-1.7c-2.7.6-3.2-1.2-3.2-1.2-.4-1.1-1-1.4-1-1.4-.9-.6.1-.6.1-.6 1 .1 1.5 1 1.5 1 .9 1.5 2.3 1.1 2.9.8.1-.6.3-1.1.6-1.3-2.1-.3-4.3-1.1-4.3-4.7 0-1 .4-1.9 1-2.6-.1-.3-.4-1.2.1-2.5 0 0 .8-.3 2.6 1a9 9 0 0 1 4.8 0c1.8-1.3 2.6-1 2.6-1 .5 1.3.2 2.2.1 2.5.6.7 1 1.6 1 2.6 0 3.6-2.2 4.4-4.3 4.7.3.3.6.9.6 1.8v2.6c0 .3.2.6.7.5A9.5 9.5 0 0 0 12 2.5z" }]]],
  coffee: ["0 0 24 24", [["path", { ...S, d: "M4 9h12v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5zM16 10.5h1.5a2.5 2.5 0 0 1 0 5H16M8 3.5c0 1 1 1.2 1 2.4M11.5 3.5c0 1 1 1.2 1 2.4", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
  min: ["0 0 16 16", [["path", { d: "M4 8.5h8", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round" }]]],
  max: ["0 0 16 16", [["rect", { ...S, x: "4", y: "4", width: "8", height: "8", rx: "1.5", "stroke-width": "1.5" }]]],
  restore: ["0 0 16 16", [["path", { ...S, d: "M6 4.5V4a1 1 0 0 1 1-1h5a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-.5", "stroke-width": "1.4" }], ["rect", { ...S, x: "3", y: "6", width: "7", height: "7", rx: "1.2", "stroke-width": "1.4" }]]],
  close: ["0 0 16 16", [["path", { d: "M4.5 4.5l7 7M11.5 4.5l-7 7", stroke: "currentColor", "stroke-width": "1.6", "stroke-linecap": "round" }]]],
  back: ["0 0 16 16", [["path", { ...S, d: "M10 3.5L5.5 8l4.5 4.5", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
  next: ["0 0 16 16", [["path", { ...S, d: "M6 3.5L10.5 8 6 12.5", "stroke-width": "1.8", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
  out: ["0 0 16 16", [["path", { ...S, d: "M6.5 3.5h-3v9h9v-3M9 3.5h3.5V7M12.5 3.5L7 9", "stroke-width": "1.5", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
  home: ["0 0 24 24", [["path", { ...S, d: "M4 11l8-6.5 8 6.5M6.5 9.5V19h11V9.5", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
  game: ["0 0 24 24", [["path", { ...S, d: "M7.5 8h9a4.5 4.5 0 0 1 4.3 5.8l-1 3.4a2.2 2.2 0 0 1-3.8.8L14 16h-4l-2 2a2.2 2.2 0 0 1-3.8-.8l-1-3.4A4.5 4.5 0 0 1 7.5 8z", "stroke-width": "1.8", "stroke-linejoin": "round" }], ["path", { d: "M8 11v3M6.5 12.5h3", stroke: "currentColor", "stroke-width": "1.8", "stroke-linecap": "round" }], ["circle", { cx: "15.5", cy: "11.5", r: "1.1", fill: "currentColor" }], ["circle", { cx: "17.3", cy: "13.6", r: "1.1", fill: "currentColor" }]]],
  upload: ["0 0 24 24", [["path", { ...S, d: "M12 15V4M7.5 8.5 12 4l4.5 4.5M4.5 14.5v3A2.5 2.5 0 0 0 7 20h10a2.5 2.5 0 0 0 2.5-2.5v-3", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
  download: ["0 0 24 24", [["path", { ...S, d: "M12 4v11M7.5 10.5 12 15l4.5-4.5M4.5 14.5v3A2.5 2.5 0 0 0 7 20h10a2.5 2.5 0 0 0 2.5-2.5v-3", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
  chat: ["0 0 24 24", [["path", { ...S, d: "M5.5 5h13A2.5 2.5 0 0 1 21 7.5v7a2.5 2.5 0 0 1-2.5 2.5H11l-4.5 3.5V17h-1A2.5 2.5 0 0 1 3 14.5v-7A2.5 2.5 0 0 1 5.5 5z", "stroke-width": "1.9", "stroke-linejoin": "round" }]]],
  film: ["0 0 24 24", [["rect", { ...S, x: "3.5", y: "6", width: "12", height: "12", rx: "2.2", "stroke-width": "1.9" }], ["path", { ...S, d: "m15.5 10.5 5-3v9l-5-3", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
  picture: ["0 0 24 24", [["rect", { ...S, x: "3.5", y: "4.5", width: "17", height: "15", rx: "2.2", "stroke-width": "1.9" }], ["circle", { ...S, cx: "9", cy: "10", r: "1.6", "stroke-width": "1.9" }], ["path", { ...S, d: "m4.5 18 5-5 3.5 3.5 2.5-2.5 4 4", "stroke-width": "1.9", "stroke-linecap": "round", "stroke-linejoin": "round" }]]],
};

const NS = "http://www.w3.org/2000/svg";
export function glyph(name: string, extraClass = ""): SVGSVGElement {
  const [viewBox, parts] = shapes[name];
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("viewBox", viewBox);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("class", `glyph ${extraClass}`.trim());
  for (const [tag, attrs] of parts) {
    const el = document.createElementNS(NS, tag);
    for (const [k, v] of Object.entries(attrs)) el.setAttribute(k, v);
    svg.append(el);
  }
  return svg;
}
