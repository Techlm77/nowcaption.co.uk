// A link; ones that leave the site open in a new tab and get a small arrow (unless arrow: false).
import { $, type DOMContent, type ElementClassDescriptor } from "@xtia/jel";
import { glyph } from "./glyph";

type LinkOptions = { classes?: ElementClassDescriptor; arrow?: boolean; label?: string };

export function link(content: DOMContent, href: string, options: LinkOptions = {}) {
  const external = /^https?:/.test(href) && !href.startsWith(location.origin);
  return $.a({
    classes: options.classes,
    href,
    content: external && options.arrow !== false ? [content, glyph("out", "glyph-out")] : content,
    attribs: {
      ...(external ? { target: "_blank", rel: "noopener" } : {}),
      ...(options.label ? { "aria-label": options.label, title: options.label } : {}),
    },
  });
}
