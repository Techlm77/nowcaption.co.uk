// A link. Links to other sites open in the same tab, like everything else on the site.
import { $, type DOMContent, type ElementClassDescriptor } from "@xtia/jel";

/** `current`: the link is to the page you're on */
type LinkOptions = { classes?: ElementClassDescriptor; label?: string; current?: boolean };

export function link(content: DOMContent, href: string, options: LinkOptions = {}) {
  return $.a({
    classes: options.classes,
    href,
    content,
    attribs: {
      ...(options.label ? { "aria-label": options.label, title: options.label } : {}),
      ...(options.current ? { "aria-current": "page" } : {}),
    },
  });
}
