// Live numbers: the key figures count up when they come into view. "A → B" figures count from A
// to B. Screen readers get the final text straight away; the counting is only drawn.
import { $ } from "@xtia/jel";
import { onceVisible, reduceMotion, tween } from "../services/motion";

const NUMBER = /\d[\d,]*(?:\.\d+)?/g;

export function countUps() {
  if (reduceMotion) return;
  for (const value of document.querySelectorAll<HTMLElement>(".stat .value")) {
    const text = value.textContent ?? "";
    const found = [...text.matchAll(NUMBER)];
    if (!found.length) continue;
    const target = found.at(-1)!;
    const to = parseFloat(target[0].replace(/,/g, ""));
    const from = text.includes("→") && found.length > 1 ? parseFloat(found[0][0].replace(/,/g, "")) : 0;
    const decimals = target[0].split(".")[1]?.length ?? 0;
    const grouped = target[0].includes(",");
    const before = text.slice(0, target.index), after = text.slice(target.index! + target[0].length);
    const format = (n: number) => n.toLocaleString("en-GB", { minimumFractionDigits: decimals, maximumFractionDigits: decimals, useGrouping: grouped });

    value.before($.span({ classes: "sr-only", content: text }).element);
    value.setAttribute("aria-hidden", "true");
    value.textContent = before + format(from) + after;
    onceVisible([value], () => tween(1100, (p) => {
      value.textContent = p >= 1 ? text : before + format(from + (to - from) * p) + after;
    }, 150), "0px 0px -10% 0px");
  }
}
