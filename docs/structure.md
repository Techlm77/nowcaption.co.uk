# How the site is put together

How the build works, what is on each page and where things are in the source. To build the site or
make a change, see [Working on the site](maintaining.md).

## The build

The pages are built from TypeScript with Jel, like techlm77.co.uk, but **at build time**, so visitors
and search engines get every word without running a script:

1. `scripts/build.mjs` runs the page code in Node, with
   [linkedom](https://www.npmjs.com/package/linkedom) standing in for the browser, and writes each
   page out as finished HTML.
2. The browser script (`src/index.ts`) then only adds what needs one: the page you're on kept in
   sight in the bar on phones, Copy buttons, the screenshot viewer, numbers counting up, bars growing
   and blocks fading in. All of it respects *reduce motion*.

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

### Old links keep working

Until 28 December 2026 nearly everything was on the home page, and links like
`nowcaption.co.uk/#models` or `/#languages` are out there (the app links to `/#languages`).

- **The home page's old ids:** `content/oldLinks.ts` lists every id the home page had and where it is
  now. A tiny script (`src/oldLinks.ts`, loaded in the home page's `<head>`) sends such a link on
  before the page is drawn.
- **`/history/`** became part of About. Its old address is a page that does the same (keeping any
  `#id`), with a plain refresh for browsers without scripts, and it's left out of the sitemap.

### Links between the pages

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

## Components

Each component is a function that takes its content and returns Jel elements, for example
`table({ caption, columns, rows })`.

- **With something to control:** it returns `createEntity(element, api)`, like the screenshot viewer's
  `open()` and `close()`.
- **With a behaviour:** it also exports an `enhance...()` function, which `src/index.ts` runs in the
  browser to attach it to the HTML the build wrote.
- **Styling:** it imports its own CSS file, and the build puts them all in one stylesheet.
