// A plain button: a caption, what it does, and optional classes or an accessible label.
import { $, type DOMContent, type ElementClassDescriptor } from "@xtia/jel";
import "./button.css";

type ButtonOptions = { classes?: ElementClassDescriptor; label?: string };

export function button(content: DOMContent, onClick: (e: MouseEvent) => void, options: ButtonOptions = {}) {
  return $.button({
    classes: options.classes,
    attribs: { type: "button", ...(options.label ? { "aria-label": options.label, title: options.label } : {}) },
    content,
    on: { click: onClick },
  });
}
