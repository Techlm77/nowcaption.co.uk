// Old links keep working. Until 28 December 2026 the home page held nearly everything, so links
// such as nowcaption.co.uk/#models or /#languages are out there (in the app, READMEs, model cards).
// The home page sends each of its old ids on to where that part is now, and /history/ (now part of
// About) sends its visitors on too; src/oldLinks.ts does it, before the page is drawn. The build
// rewrites links between the pages the same way, and fails if a target below isn't on its page.
// No imports: this goes into the small script on its own.

const on = (page: string, ids: string[]) => Object.fromEntries(ids.map((id) => [id, `${page}#${id}`]));

/** every id the home page had (apart from #what, still there), and the address it lands on now */
export const oldHomeLinks: Record<string, string> = {
  ...on("/download/", ["install", "install-title", "install-flatpak", "install-appimage", "platforms"]),
  ...on("/features/", [
    "screenshots", "use", "gamers", "gamers-title", "cost-caption", "gpu", "cloud", "obs", "obs-title",
  ]),
  "languages": "/languages/#languages",
  "languages-title": "/languages/#languages",
  ...on("/how-it-works/", [
    "how",
    "models", "models-title", "language-models-caption", "models-terms", "models-pi5", "language-models-pi5-caption",
    "benchmarks", "benchmarks-title", "terms", "v4", "v4-caption", "v3-vs-v2", "main-caption", "sets-caption",
    "v4-acc-title", "v4-acc-svg-title", "v4-acc-svg-desc", "v4-lat-title", "v4-lat-svg-title", "v4-lat-svg-desc",
    "v4-cpu-title", "v4-cpu-svg-title", "v4-cpu-svg-desc", "v4-mem-title", "v4-mem-svg-title", "v4-mem-svg-desc",
    "accents", "accent-caption", "pauses", "e2e-caption", "resources", "targets", "targets-caption", "setup",
    "compare", "compare-title", "chart-title", "chart-svg-title", "chart-svg-desc", "engines-caption",
    "vosk", "whisper", "others", "verdict",
    "training", "training-title", "int8", "formats-caption", "reproduce",
  ]),
  ...on("/about/", ["story", "story-title", "reviews", "reviews-title", "future", "future-title"]),
  ...on("/help/", [
    "help", "pros-cons", "pros-cons-title", "faq", "faq-title",
    "faq-best", "faq-gamers", "faq-lightweight", "faq-offline", "faq-gpu", "faq-accuracy", "faq-requirements",
    "faq-vosk-whisper", "faq-vr", "faq-languages", "faq-free", "faq-official",
  ]),
};

/** pages that moved, and where they are now (a link to one of their ids keeps its id) */
export const movedPages: Record<string, string> = {
  "/history/": "/about/#milestones",
};
