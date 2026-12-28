# Working on the site

Notes for changing and building nowcaption.co.uk. For what the site is, see the
[README](../README.md).

## How it's built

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
browser script (`src/index.ts`) then only adds what needs one: the page you're on kept in sight in
the bar on phones, Copy buttons, the screenshot viewer, numbers counting up, bars growing and blocks
fading in. All of it respects *reduce motion*.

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

## The pages

| Address | What's on it | Content file |
| --- | --- | --- |
| `/` | what NowCaption is, its three main advantages, a line about each page | `content/home.ts` |
| `/download/` | the Flatpak and the AppImage, where it runs | `content/download.ts` |
| `/features/` | what it looks like, using it, for gamers, NowCaption for OBS | `content/features.ts` |
| `/languages/` | how many languages and how far along each is, the four checks, the plan | `content/languagesPage.ts` |
| `/how-it-works/` | from sound to captions, every model measured (and on a Pi 5), benchmarks, compared, training | `content/howItWorks.ts` |
| `/about/` | the story, what people say, what comes next, milestones and every release | `content/about.ts` |
| `/help/` | the FAQ, if something isn't working, advantages and limitations | `content/help.ts` |
| `/privacy/`, `/notice/` | the privacy note, official sources | `content/privacy.ts`, `content/notice.ts` |

Every page has the same bar at the top (`siteNav` in `content/site.ts`) and the same footer. A
page's hero ends with "On this page" links to its sections that have a `nav` name.

**Old links keep working.** Until 28 December 2026 nearly everything was on the home page, and links
like `nowcaption.co.uk/#models` or `/#languages` are out there (the app links to `/#languages`).
`content/oldLinks.ts` lists every id the home page had and where it is now; a tiny script
(`src/oldLinks.ts`, loaded in the home page's `<head>`) sends such a link on before the page is
drawn. `/history/` became part of About: its old address is a page that does the same (keeping any
`#id`), with a plain refresh for browsers without scripts, and it's left out of the sitemap.

Links between the pages are worked out at build time (`renderAll()` in `src/render.ts`): a link to
`#benchmarks` in content that ends up on another page becomes `/how-it-works/#benchmarks`, and
`/history/` becomes `/about/#milestones`. The build stops with a message if a link to one of the
pages, or an address in `content/oldLinks.ts`, doesn't land on anything.

## Where things are

```
src/
  render.ts           build time: the pages, written out as HTML, links between them checked (run by scripts/build.mjs)
  index.ts            in the browser: the behaviours, added to the HTML that's already there
  oldLinks.ts         in the browser: sends old links on (see "Old links keep working")
  pages/              puts each page together
    layout.ts         what every page shares: head, skip link, top bar, footer; page() makes a page from a content file
    home.ts           the home page, and what search engines are told about the app
    help.ts           the Help page, and its FAQ as data for search engines
    history.ts        /history/, which sends its visitors on to About
    download.ts features.ts languages.ts howItWorks.ts about.ts privacy.ts notice.ts
  content/            what the site says (typed, no HTML)
    site.ts           name, address, the pages in the top bar, the footer's links and notices (trade mark, official sources, other names)
    home.ts           the home page's title and description, its sections, and the facts for its app data
    download.ts features.ts languagesPage.ts howItWorks.ts about.ts help.ts privacy.ts notice.ts
                      each page's title, description, hero and sections, in order
    sections/         the longer sections, one file each: hero (the home page's), what (with how, screenshots),
                      install (with use, help), reviews, gamers, obs, compared, benchmarks, training, models,
                      prosCons, story, languages (the languages page's status parts), future, faq
    history.ts        the history: milestones and releases (newer releases come from GitHub), shown on About
    oldLinks.ts       where the home page's old ids, and /history/, are now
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

**Add a section.** Copy a file in `src/content/sections/`, give it an `id`, a `nav` name (for the
page's "On this page" links) and a `title`, fill in its `blocks`, and add it to `sections` in the
page's content file (eg `src/content/features.ts`). Ids must be unique on their page. The blocks you
can use are listed in `src/content/types.ts`: paragraphs, headings, lists, notes, commands, tables,
bar charts, key numbers, screenshots, cards and timelines.

**Move a section to another page.** Move it between the pages' `sections`. Links to it from other
pages are pointed at its new page by the build. If it was on the home page before 28 December 2026,
also change its ids' page in `src/content/oldLinks.ts` (the build says so if you forget).

**Add a page.** A content file in `src/content/` (copy `help.ts`), a page in `src/pages/` (copy
`help.ts` there, with its address), add it to `pages` in `src/render.ts`, to `siteNav` in
`src/content/site.ts` if it belongs in the bar, and to the page list in
`.github/workflows/pages.yml`'s check. The sitemap follows by itself.

**Add a FAQ.** One entry in `questions` in `src/content/sections/faq.ts`. It goes into the Help page
and into its FAQ data for search engines (add `schema: false` to leave it out of the data).

**Add a chart.** A `{ chart: { ... } }` block: `bars` for one bar per row, or `series` and `rows` to
compare two versions. `max` is the value a full-length bar stands for. Mark NowCaption's bars with
`ours: true`.

**Change the look.** Colours, fonts and sizes are in `src/styles/theme.css` (`--text-width` is how
wide paragraphs get). Each part's own styling is next to it, eg `src/components/table/table.css`.

**Deploy.** Push to `main`: `.github/workflows/pages.yml` builds and publishes the site with GitHub
Pages, and also rebuilds it every hour so new releases, GitHub numbers, reviews, the languages' status
and requests for them show up.
`public/CNAME` points GitHub Pages at nowcaption.co.uk.
