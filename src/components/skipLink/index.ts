// "Skip to the content": the first thing a keyboard reaches, shown only when it has focus.
import { $ } from "@xtia/jel";
import "./skipLink.css";

export const skipLink = (target: string) => $.a({ classes: "skip-link", href: `#${target}`, content: "Skip to the content" });
