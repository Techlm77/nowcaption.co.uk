// Build time: every page as finished HTML, so visitors and search engines get all of it without
// running a script. scripts/build.mjs runs this in Node, with linkedom standing in for the browser's
// DOM, and writes each page to dist/. In the browser, src/index.ts then adds the behaviours.
import "./styles/theme.css";
import "./styles/base.css";
import { layout, type Assets, type Page } from "./pages/layout";
import { home } from "./pages/home";
import { history } from "./pages/history";
import { privacy } from "./pages/privacy";
import { notice } from "./pages/notice";
import { languagesPage } from "./pages/languages";

export { site } from "./content/site";
export const pages: Page[] = [home, history, languagesPage, privacy, notice];

export const render = (page: Page, assets: Assets) => `<!DOCTYPE html>\n${layout(page, assets).element.outerHTML}\n`;
