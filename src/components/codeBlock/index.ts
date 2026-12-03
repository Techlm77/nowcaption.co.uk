// Commands to type, in a box. In the browser each box gets a Copy button.
import { $ } from "@xtia/jel";
import { button } from "../button";
import "./codeBlock.css";

export const codeBlock = (text: string) => $("div.code-block", $.pre($.code(text)));

export function enhanceCodeBlocks() {
  const status = $.p({ classes: "sr-only", attribs: { role: "status" } });
  document.body.append(status.element);
  for (const block of document.querySelectorAll<HTMLElement>(".code-block")) {
    const pre = block.querySelector("pre");
    if (pre) block.append(copyButton(pre, (message) => { status.element.textContent = message; }).element);
  }
}

function copyButton(pre: HTMLPreElement, announce: (message: string) => void) {
  const text = (pre.textContent ?? "").trim();
  const copy = button("Copy", async () => {
    try {
      await navigator.clipboard.writeText(text);
    } catch {
      getSelection()?.selectAllChildren(pre); // no clipboard access: select it for Ctrl+C instead
      return;
    }
    copy.element.textContent = "Copied";
    announce("Copied to the clipboard");
    setTimeout(() => { copy.element.textContent = "Copy"; announce(""); }, 2000);
  }, { classes: ["btn", "copy"], label: "Copy to the clipboard" });
  return copy;
}
