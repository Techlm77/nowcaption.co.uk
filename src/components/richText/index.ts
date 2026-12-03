// Rich text from the content (strings, links, bold, inline code and small print) as page content,
// or as plain words for places that only take text.
import { $, type DOMContent } from "@xtia/jel";
import type { Inline, Rich } from "../../content/types";
import { link } from "../link";
import "./richText.css";

export function rich(text: Rich): DOMContent {
  return Array.isArray(text) ? text.map(inline) : inline(text);
}

function inline(part: Inline): DOMContent {
  if (typeof part === "string") return part;
  if ("href" in part) return link(rich(part.label), part.href);
  if ("strong" in part) return $.strong(rich(part.strong));
  if ("code" in part) return $.code(part.code);
  return $("span.small", rich(part.small));
}

export function plainText(text: Rich): string {
  if (Array.isArray(text)) return text.map(plainText).join("");
  if (typeof text === "string") return text;
  if ("href" in text) return plainText(text.label);
  if ("strong" in text) return plainText(text.strong);
  if ("code" in text) return text.code;
  return plainText(text.small);
}
