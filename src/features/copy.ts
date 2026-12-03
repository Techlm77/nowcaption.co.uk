// A Copy button on each command box.
import { $ } from "@xtia/jel";
import { button } from "../components/button";

export function copyButtons() {
  const status = $.p({ classes: "sr-only", attribs: { role: "status" } });
  document.body.append(status.element);
  for (const pre of document.querySelectorAll<HTMLPreElement>("main pre")) {
    const text = (pre.textContent ?? "").trim();
    const copy = button("Copy", async () => {
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        getSelection()?.selectAllChildren(pre); // no clipboard access: select it for Ctrl+C instead
        return;
      }
      copy.element.textContent = "Copied";
      status.element.textContent = "Copied to the clipboard";
      setTimeout(() => { copy.element.textContent = "Copy"; status.element.textContent = ""; }, 2000);
    }, { classes: ["btn", "copy"], label: "Copy to the clipboard" });
    const block = $.div({ classes: "code-block" });
    pre.before(block.element);
    block.append(pre, copy);
  }
}
