// Screenshot viewer: select a screenshot to see it larger, step through the others with the
// arrow keys or buttons, and close with Esc, the Close button or a click outside the picture.
import { $ } from "@xtia/jel";
import { button } from "../components/button";
import { link } from "../components/link";
import { glyph } from "../components/glyph";
import { tween } from "../services/motion";

type Shot = { image: HTMLImageElement; caption: string };

export function screenshotViewer() {
  const figures = [...document.querySelectorAll<HTMLElement>("main .figure")];
  const shots: Shot[] = [];

  const img = $.img({ attribs: { alt: "" } });
  const caption = $.p({ classes: "viewer-caption", attribs: { id: "viewer-caption" } });
  const full = link("Open the image on its own", "#", { classes: "btn" });
  let index = 0;

  const show = (i: number) => {
    index = (i + shots.length) % shots.length;
    const shot = shots[index];
    const src = shot.image.currentSrc || shot.image.src; // the narrow picture on phones
    img.element.src = src;
    img.element.alt = shot.image.alt;
    caption.element.textContent = shot.caption;
    full.element.href = src;
    tween(220, (p) => { img.element.style.opacity = String(0.25 + 0.75 * p); });
  };

  const close = () => dialog.element.close();
  const controls: HTMLElement[] = [];
  const many = figures.length > 1;
  if (many) {
    controls.push(button(glyph("back"), () => show(index - 1), { classes: "btn", label: "Previous screenshot" }).element);
    controls.push(button(glyph("next"), () => show(index + 1), { classes: "btn", label: "Next screenshot" }).element);
  }
  const closer = button([glyph("close"), "Close"], close, { classes: "btn" }).element;
  controls.push(closer);

  const dialog = $.dialog({
    classes: "viewer",
    attribs: { "aria-label": "Screenshot", "aria-describedby": "viewer-caption" },
    content: [
      $.div({ classes: "viewer-controls", content: controls }),
      $.div({ classes: "viewer-body", content: [img, caption, full] }),
    ],
  });
  dialog.events.click.apply((e) => {
    const t = e.target as Element;
    if (t === dialog.element || t.classList.contains("viewer-body")) close();
  });
  dialog.events.keydown.apply((e) => {
    if (!many) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
  });
  document.body.append(dialog.element);

  for (const figure of figures) {
    const picture = figure.querySelector("picture") ?? figure.querySelector("img");
    const image = figure.querySelector("img");
    if (!picture || !image) continue;
    const i = shots.length;
    shots.push({
      image,
      caption: figure.querySelector("figcaption")?.textContent?.trim() ?? "",
    });
    const opener = button([$.span({ classes: "sr-only", content: "View larger: " })], () => {
      show(i);
      dialog.element.showModal();
      closer.focus(); // start on Close, so Enter or Space shuts it again
      tween(200, (p) => { dialog.element.style.opacity = String(p); });
    }, { classes: "zoom" });
    picture.before(opener.element);
    opener.element.append(picture);
  }
}
