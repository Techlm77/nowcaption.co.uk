// Gentle reveals: blocks below the fold fade and rise into place as you reach them, and chart
// bars grow to their values. Everything is plain HTML first, so with no script (or with reduced
// motion) the page is simply all there.
import { belowFold, onceVisible, reduceMotion, tween } from "../services/motion";

export function reveals() {
  if (reduceMotion) return;
  const blocks = [...document.querySelectorAll<HTMLElement>("main .section:not(.hero) > .inner > *")].filter(belowFold);
  for (const el of blocks) { el.style.opacity = "0"; el.style.transform = "translateY(18px)"; }
  const show = (el: HTMLElement) => tween(650, (p) => {
    el.style.opacity = String(p);
    el.style.transform = p < 1 ? `translateY(${(1 - p) * 18}px)` : "";
  });
  onceVisible(blocks, (el) => show(el as HTMLElement));
  // printing shows everything, even what hasn't been scrolled to
  addEventListener("beforeprint", () => blocks.forEach((el) => { el.style.opacity = ""; el.style.transform = ""; }));

  const charts = [...document.querySelectorAll<SVGSVGElement>(".chart svg")].filter(belowFold);
  for (const svg of charts) {
    const bars = [...svg.querySelectorAll<SVGRectElement>("rect.bar")];
    const widths = bars.map((b) => b.getAttribute("width") ?? "0");
    bars.forEach((b) => b.setAttribute("width", "0"));
    onceVisible([svg], () => bars.forEach((bar, i) => tween(800, (p) => {
      bar.setAttribute("width", String(Number(widths[i]) * p));
    }, 120 + i * 60)), "0px 0px -15% 0px");
  }
}
