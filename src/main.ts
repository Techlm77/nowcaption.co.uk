// nowcaption.co.uk: every word is in the HTML; this script only adds the moving parts.
// Built with Aleta's Jel (elements) and Timeline (animation), as on techlm77.co.uk.
import "./styles/theme.css";
import "./styles/base.css";
import "./styles/site.css";
import { sectionNav } from "./features/nav";
import { reveals } from "./features/reveal";
import { countUps } from "./features/numbers";
import { screenshotViewer } from "./features/viewer";
import { copyButtons } from "./features/copy";

sectionNav();
screenshotViewer();
copyButtons();
countUps();
reveals();
