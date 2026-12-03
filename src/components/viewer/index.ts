// The screenshot viewer: one screenshot at a time, larger. Step through them with the arrow keys or
// buttons; close with Esc, the Close button or a click outside the picture.
import { $, createEntity } from "@xtia/jel";
import { button } from "../button";
import { glyph } from "../glyph";
import { link } from "../link";
import { tween } from "../../services/motion";
import "./viewer.css";

type Shot = { image: HTMLImageElement; caption: string };

export function viewer(shots: Shot[]) {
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

  const many = shots.length > 1;
  const closer = button([glyph("close"), "Close"], () => close(), { classes: "btn" });
  const controls = [
    many ? button(glyph("back"), () => show(index - 1), { classes: "btn", label: "Previous screenshot" }) : null,
    many ? button(glyph("next"), () => show(index + 1), { classes: "btn", label: "Next screenshot" }) : null,
    closer,
  ];

  const dialog = $.dialog({
    classes: "viewer",
    attribs: { "aria-label": "Screenshot", "aria-describedby": "viewer-caption" },
    content: [$("div.viewer-controls", controls), $("div.viewer-body", [img, caption, full])],
  });
  dialog.events.click.apply((e) => {
    const target = e.target as Element;
    if (target === dialog.element || target.classList.contains("viewer-body")) close();
  });
  dialog.events.keydown.apply((e) => {
    if (!many) return;
    if (e.key === "ArrowLeft") { e.preventDefault(); show(index - 1); }
    if (e.key === "ArrowRight") { e.preventDefault(); show(index + 1); }
  });
  document.body.append(dialog.element);

  const open = (i: number) => {
    show(i);
    dialog.element.showModal();
    closer.element.focus(); // start on Close, so Enter or Space shuts it again
    tween(200, (p) => { dialog.element.style.opacity = String(p); });
  };
  const close = () => dialog.element.close();

  return createEntity(dialog, { open, close });
}
