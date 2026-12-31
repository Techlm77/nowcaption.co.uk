# Working on the site

How to build, change and publish nowcaption.co.uk. For what the site is, see the
[README](../README.md); for the build, the pages and the source tree, see
[How the site is put together](structure.md).

- [Build and preview](#build-and-preview)
- [The numbers and the languages' status](#the-numbers-and-the-languages-status)
- [How to...](#how-to) change words, sections, pages, FAQs, charts and the look
- [Deploy](#deploy)

<a id="how-its-built"></a>

## Build and preview

You need Node 20 or newer, nothing else.

```sh
npm ci --ignore-scripts
npm run data      # refresh the numbers and reviews in data/site-data.json (optional)
npm run build     # type-check, then build everything into dist/
npm run preview   # http://127.0.0.1:8795/
```

[The build](structure.md#the-build) writes each page out as finished HTML. It stops with a message if a
[link between the pages](structure.md#links-between-the-pages), or an address in
`src/content/oldLinks.ts`, doesn't land on anything.

## The numbers and the languages' status

The numbers are fetched when the site is built, not when someone visits. Browsers only ever load files
from nowcaption.co.uk.

`scripts/fetch-data.mjs` gets them, and saves them in `data/site-data.json`:

| From | What |
| --- | --- |
| GitHub | the latest release, stars and forks, and the language requests (issues labelled "language request") |
| techlm77.co.uk | the ratings and reviews, and the languages' training status |

If a fetch fails, the saved copy is used. With no training status saved at all, the Languages section
is left out.

Each language in the training status is `ready`, `training`, `next` or `waiting` (shown as "On
hold"), and one still training or up next may have an `estimate` date (YYYY-MM-DD), shown as
`Expected early/mid/late <month>`. An estimate that isn't a real date, or is more than 200 days
out, is dropped without failing the rest.

To preview other language data, point `NC_TRAINING_FILE` at a training status file and
`NC_REQUESTS_FILE` at a JSON list of issues (as GitHub's issues API returns them), then build:
`NC_TRAINING_FILE=status.json NC_REQUESTS_FILE=issues.json npm run data && npm run build`. Both
write into `data/site-data.json`, so run `npm run data` without them afterwards.

## How to...

### Change some words

Find the section in `src/content/sections/` (or `site.ts` for the footer) and edit the text. Rich text is a list of pieces:

```ts
["Install it with ", { code: "flatpak install" }, ", or see ", { label: "the FAQ", href: "#faq" }, "."]
```

Bold is `{ strong: "..." }`, small print `{ small: "..." }`.

### Add a section

1. Copy a file in `src/content/sections/`.
2. Give it an `id` (unique on its page), a `nav` name (for the page's "On this page" links) and a
   `title`.
3. Fill in its `blocks`. The ones you can use are listed in `src/content/types.ts`: paragraphs,
   headings, lists, notes, commands, tables, bar charts, key numbers, screenshots, cards and
   timelines.
4. Add it to `sections` in the page's content file (for example `src/content/features.ts`).

### Move a section to another page

Move it between the pages' `sections`. The build points links to it from other pages at its new page.

If it was on the home page before 28 December 2026, also change its ids' page in
`src/content/oldLinks.ts` (the build says so if you forget).

### Add a page

1. Add a content file in `src/content/` (copy `help.ts`).
2. Add a page in `src/pages/` (copy `help.ts` there, with its address).
3. Add it to `pages` in `src/render.ts`, and to `siteNav` in `src/content/site.ts` if it belongs in
   the bar.
4. Add it to the page list in `.github/workflows/pages.yml`'s check.

The sitemap follows by itself.

### Add a FAQ

Add one entry to `questions` in `src/content/sections/faq.ts`. It goes into the Help page and into
its FAQ data for search engines (add `schema: false` to leave it out of the data).

### Add a chart

Use a `{ chart: { ... } }` block:

- `bars` for one bar per row, or `series` and `rows` to compare two versions
- `max` is the value a full-length bar stands for
- `ours: true` marks NowCaption's bars

### Change the look

Colours, fonts and sizes are in `src/styles/theme.css` (`--text-width` is how wide
paragraphs get). Each part's own styling is next to it, for example `src/components/table/table.css`.

## Deploy

Push to `main`: `.github/workflows/pages.yml` builds and publishes the site with GitHub Pages. It also
rebuilds the site every hour, so new releases, GitHub numbers, reviews, the languages' status and
requests for them show up. `public/CNAME` points GitHub Pages at nowcaption.co.uk.
