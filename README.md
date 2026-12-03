# nowcaption.co.uk

The website of [NowCaption™](https://github.com/Techlm77/NowCaption), free, offline live captions
for Linux, built with Aleta's libraries [Jel](https://www.npmjs.com/package/@xtia/jel) and
[Timeline](https://www.npmjs.com/package/@xtia/timeline), in the look of
[techlm77.co.uk](https://techlm77.co.uk/). It is published from this repository with GitHub Pages.

## Build

```sh
npm ci --ignore-scripts
npm run data      # refresh the numbers and reviews in data/site-data.json (optional)
npm run build     # type-check, then build everything into dist/
npm run preview   # http://127.0.0.1:8795/
```

Node 20 or newer, nothing else. The pages are built from TypeScript with Jel, like techlm77.co.uk,
but **at build time**: `scripts/build.mjs` runs the page code in Node, with
[linkedom](https://www.npmjs.com/package/linkedom) standing in for the browser, and writes each page
out as finished HTML. Visitors and search engines get every word without running a script. The
browser script (`src/index.ts`) then only adds what needs one: the section you're reading marked in
the bar, Copy buttons, the screenshot viewer, numbers counting up, bars growing and blocks fading in.
All of it respects *reduce motion*.

The numbers are fetched when the site is built, not when someone visits: `scripts/fetch-data.mjs`
gets the latest release, stars and forks from GitHub, the ratings and reviews and the languages'
training status from techlm77.co.uk, and the language requests (issues labelled "language request")
from GitHub, and saves them in `data/site-data.json` (if a fetch fails, the saved copy is used; with
no training status saved at all, the Languages section is left out). Browsers only ever load files
from nowcaption.co.uk.

Each language in the training status is `ready`, `training`, `next` or `waiting` (shown as "On
hold"), and one still training or up next may have an `estimate` date (YYYY-MM-DD), shown as
"Expected early/mid/late <month>". An estimate that isn't a real date, or is more than 200 days
out, is dropped without failing the rest.

To preview other language data, point `NC_TRAINING_FILE` at a training status file and
`NC_REQUESTS_FILE` at a JSON list of issues (as GitHub's issues API returns them), then build:
`NC_TRAINING_FILE=status.json NC_REQUESTS_FILE=issues.json npm run data && npm run build`. Both
write into `data/site-data.json`, so run `npm run data` without them afterwards.

## Where things are

```
src/
  render.ts           build time: the pages, written out as HTML (run by scripts/build.mjs)
  index.ts            in the browser: the behaviours, added to the HTML that's already there
  pages/              puts each page together
    layout.ts         what every page shares: head, skip link, top bar, footer
    home.ts           the home page, and what search engines are told about the app and its FAQ
    history.ts        /history/
    privacy.ts        /privacy/
  content/            what the site says (typed, no HTML)
    site.ts           name, address, the footer's links and notices (trade mark, official sources, other names)
    home.ts           the home page's title and description, and the order of its sections
    sections/         one file per home-page section: hero, what, install, reviews, gamers, compared,
                      benchmarks, training, prosCons, story, languages, future, faq
    history.ts        the history page: milestones and releases (newer releases come from GitHub)
    privacy.ts        the privacy note
    types.ts          the shape all of it follows
  components/         one folder per part of a page, each with its own CSS
    header/ sectionNav/ section/ footer/ head/ skipLink/
    blocks/           draws a section's blocks, each with the component below that fits it
    richText/ note/ codeBlock/ actions/ stats/ screenshot/ viewer/ table/ barChart/
    cards/ timeline/ review/ faq/ languages/
    button/ link/ glyph/ svg/
  services/           the numbers (data.ts), dates (format.ts), animation (motion.ts)
  styles/
    theme.css         colours, fonts and sizes: a new look starts here
    base.css          page basics: text, headings, lists
scripts/
  build.mjs           the build (see above)
  fetch-data.mjs      gets the numbers, reviews, language status and language requests
  social-card.html    the picture shown when a link is shared (how to make it is at the top)
public/               copied as it is: CNAME, pictures
```

Each component is a function that takes its content and returns Jel elements, eg
`table({ caption, columns, rows })`. One with something to control returns
`createEntity(element, api)`, like the screenshot viewer's `open()` and `close()`. A component with
a behaviour also exports an `enhance...()` function, which `src/index.ts` runs in the browser to
attach it to the HTML the build wrote. A component imports its own CSS file, and the build puts
them all in one stylesheet.

## How to...

**Change some words.** Find the section in `src/content/sections/` (or `site.ts` for the footer) and
edit the text. Rich text is a list of pieces: `["Install it with ", { code: "flatpak install" }, ", or see ", { label: "the FAQ", href: "#faq" }, "."]`.
Bold is `{ strong: "..." }`, small print `{ small: "..." }`.

**Add a section.** Copy a file in `src/content/sections/`, give it an `id`, a `nav` name (for the bar
at the top) and a `title`, fill in its `blocks`, and add it to the list in `src/content/home.ts`.
The blocks you can use are listed in `src/content/types.ts`: paragraphs, headings, lists, notes,
commands, tables, bar charts, key numbers, screenshots, cards and timelines.

**Add a FAQ.** One entry in `questions` in `src/content/sections/faq.ts`. It goes into the page and
into the FAQ data for search engines (add `schema: false` to leave it out of the data).

**Add a chart.** A `{ chart: { ... } }` block: `bars` for one bar per row, or `series` and `rows` to
compare two versions. `max` is the value a full-length bar stands for. Mark NowCaption's bars with
`ours: true`.

**Change the look.** Colours, fonts and sizes are in `src/styles/theme.css` (`--text-width` is how
wide paragraphs get). Each part's own styling is next to it, eg `src/components/table/table.css`.

**Deploy.** Push to `main`: `.github/workflows/pages.yml` builds and publishes the site with GitHub
Pages, and also rebuilds it every hour so new releases, GitHub numbers, reviews, the languages' status
and requests for them show up.
`public/CNAME` points GitHub Pages at nowcaption.co.uk.

## Thanks

The look and the components come from [techlm77.co.uk](https://techlm77.co.uk/). Both sites are
built with Aleta Lovelace's libraries [Jel](https://github.com/tiadrop/jel-ts) and
[Timeline](https://github.com/tiadrop/timeline), used with her permission and under the MIT licence.
Their notices are kept in the built site at `/assets/licenses.txt`.

## Licence

The website's code is MIT licensed (see `LICENSE`). NowCaption™ is a trademark of Techlm77.
