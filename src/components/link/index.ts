// A link. Links to other sites open in the same tab, like everything else on the site.
import { $, type DOMContent, type ElementClassDescriptor } from "@xtia/jel";

type LinkOptions = { classes?: ElementClassDescriptor; label?: string };

export function link(content: DOMContent, href: string, options: LinkOptions = {}) {
  return $.a({
    classes: options.classes,
    href,
    content,
    attribs: options.label ? { "aria-label": options.label, title: options.label } : {},
  });
}
