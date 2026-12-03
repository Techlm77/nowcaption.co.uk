# nowcaption.co.uk

The website of [NowCaption™](https://github.com/Techlm77/NowCaption), free, offline live captions
for Linux. It is published from this repository with GitHub Pages.

## How it works

- **Every word is plain HTML**, in `src/pages/` (the home page, `/history/` and `/privacy/`), so the
  pages read well without scripts and search engines see everything.
- **The script only adds the moving parts** (`src/main.ts`): the section bar follows where you are,
  blocks fade in as you reach them, the key numbers count up, screenshots open larger, and command
  boxes get a Copy button. All of it respects *reduce motion*.
- **The numbers and reviews are fetched when the site is built**, not when someone visits:
  `scripts/fetch-data.mjs` gets the latest release, stars and forks from GitHub and the ratings from
  techlm77.co.uk, and saves them in `data/site-data.json`. If a fetch fails, the saved copy is used.
  Visitors' browsers only ever load files from nowcaption.co.uk.
- Releases newer than 1.2.4 are added to the history page automatically.

## Build and preview

```sh
npm ci --ignore-scripts
npm run data       # refresh data/site-data.json (optional)
npm run build      # type-check, then build into dist/
npm run preview    # http://127.0.0.1:8795/
```

Node 20 or newer, with no other tools. The link preview picture is made from
`scripts/social-card.html` (the command is at the top of that file).

## Publishing

`.github/workflows/pages.yml` builds and publishes on every push to `main`, once a day and by hand.
`public/CNAME` points GitHub Pages at nowcaption.co.uk.

## Thanks

The look and the components come from [techlm77.co.uk](https://techlm77.co.uk/). Both sites are
built with Aleta Lovelace's libraries [Jel](https://github.com/tiadrop/jel-ts) and
[Timeline](https://github.com/tiadrop/timeline), used with her permission and under the MIT licence.
Their notices are kept in the built site at `/assets/licenses.txt`.

## Licence

The website's code is MIT licensed (see `LICENSE`). NowCaption™ is a trademark of Techlm77.
