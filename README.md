# nowcaption.co.uk

The official website of [NowCaption™](https://github.com/Techlm77/NowCaption): free, offline live
captions for Linux, by Techlm77.

**Visit it at [nowcaption.co.uk](https://nowcaption.co.uk/).**

- **Download NowCaption, read its code or report a problem:**
  [github.com/Techlm77/NowCaption](https://github.com/Techlm77/NowCaption)
- **See which languages are coming, and ask for yours first:**
  [nowcaption.co.uk/#languages](https://nowcaption.co.uk/#languages)

This repository holds the website itself. It rebuilds every hour, so the latest release, GitHub
numbers, reviews and language progress stay up to date. Visitors' browsers only load files from
nowcaption.co.uk, with no cookies, analytics, adverts or trackers (see the
[privacy note](https://nowcaption.co.uk/privacy/)).

## Building it yourself

```sh
npm ci --ignore-scripts
npm run build     # builds the site into dist/
npm run preview   # http://127.0.0.1:8795/
```

Node 20 or newer. How the site is put together, and how to change it, is in
[docs/maintaining.md](docs/maintaining.md).

## Thanks

The look and the components come from [techlm77.co.uk](https://techlm77.co.uk/). Both sites are
built with Aleta Lovelace's libraries [Jel](https://github.com/tiadrop/jel-ts) and
[Timeline](https://github.com/tiadrop/timeline), used with her permission and under the MIT licence.
Their notices are kept in the built site at `/assets/licenses.txt`.

## Licence

The website's code is MIT licensed (see `LICENSE`). NowCaption™ is a trademark of Techlm77.
