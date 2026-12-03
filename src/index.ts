// The browser side. The build already wrote each page as HTML (src/render.ts), so this only adds
// what needs a script: the section you're reading marked in the bar, Copy buttons, the screenshot
// viewer, numbers counting up, bars growing and blocks fading in as you scroll.
import { enhanceBarCharts } from "./components/barChart";
import { enhanceCodeBlocks } from "./components/codeBlock";
import { enhanceScreenshots } from "./components/screenshot";
import { enhanceSections } from "./components/section";
import { enhanceSectionNav } from "./components/sectionNav";
import { enhanceStats } from "./components/stats";

enhanceSectionNav();
enhanceScreenshots();
enhanceCodeBlocks();
enhanceStats();
enhanceSections();
enhanceBarCharts();
