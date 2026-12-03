// SVG elements (Jel makes HTML ones): a tag, its attributes, and what goes inside.
const NS = "http://www.w3.org/2000/svg";

export function svg(tag: string, attrs: Record<string, string | number>, content: (SVGElement | string)[] = []) {
  const el = document.createElementNS(NS, tag);
  for (const [name, value] of Object.entries(attrs)) el.setAttribute(name, String(value));
  el.append(...content);
  return el;
}
