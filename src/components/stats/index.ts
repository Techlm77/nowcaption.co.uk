// Key numbers in cards. In the browser each counts up when it comes into view ("A → B" counts from
// A to B). Screen readers get the final text straight away; the counting is only drawn.
import { $ } from "@xtia/jel";
import type { Stat } from "../../content/types";
import { rich } from "../richText";
import { onceVisible, reduceMotion, tween } from "../../services/motion";
import "./stats.css";

type StatsOptions = { label: string; live?: boolean };

export function stats(list: Stat[], { label, live = false }: StatsOptions) {
  return $.ul({
    classes: ["stats", { "live-numbers": live }],
    attribs: { "aria-label": label },
    content: list.map((s) => $("li.stat", [$("span.value", s.value), $("span.label", rich(s.label))])),
  });
}

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;
const parse = (s: string) => parseFloat(s.replace(/,/g, ""));

export function enhanceStats() {
  if (reduceMotion()) return;
  for (const value of document.querySelectorAll<HTMLElement>(".stat .value")) countUp(value);
}

function countUp(value: HTMLElement) {
  const text = value.textContent ?? "";
  const found = [...text.matchAll(NUMBER)];
  if (!found.length) return;
  const target = found[found.length - 1];
  const to = parse(target[0]);
  const from = text.includes("→") && found.length > 1 ? parse(found[0][0]) : 0;
  const before = text.slice(0, target.index), after = text.slice((target.index ?? 0) + target[0].length);
  const decimals = target[0].split(".")[1]?.length ?? 0;
  const format = (n: number) => n.toLocaleString("en-GB", {
    minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: target[0].includes(","),
  });

  value.before($.span({ classes: "sr-only", content: text }).element);
  value.setAttribute("aria-hidden", "true");
  value.textContent = before + format(from) + after;
  onceVisible([value], () => tween(1100, (p) => {
    value.textContent = p >= 1 ? text : before + format(from + (to - from) * p) + after;
  }, 150), "0px 0px -10% 0px");
}
