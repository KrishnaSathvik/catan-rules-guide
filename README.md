# Catan Rules Guide

Clear Catan rules for the base game and its expansions, plus a board randomizer.

[catanrulesguide.com](https://catanrulesguide.com)

## Pages

| Address | What it covers |
| --- | --- |
| `/base` | Base game |
| `/seafarers` | Seafarers and its eight scenarios |
| `/cities-and-knights` | Cities & Knights |
| `/traders-and-barbarians` | Five scenarios, four variants and two-player rules |
| `/explorers-and-pirates` | Explorers & Pirates |
| `/5-6-players` | The bigger board and paired turns |
| `/randomizer` | Random boards for 3–4 players, 5–6 players and Seafarers |
| `/cheat-sheet` | Costs, turn steps, points and dice odds, on one page to print |

Rules follow the 2025 editions, with notes where older boxes differ.

## Working on it

The site is plain HTML in `public/`, built from `src/` with Node and no other packages.

```sh
npm run build   # writes public/
npm run dev     # builds, then serves it locally
```

- `src/pages/` holds the words for each page.
- `src/static/board.js` draws every tile, piece and board. The pages and the randomizer share it.
- `src/static/generate.js` makes random boards. The same link always gives the same board.
- `scripts/art.mjs` redraws the icons and share pictures.

Commit `public/` after building. The host serves it as it is.

## Credits

Fonts are Gabarito and Figtree, both under the SIL Open Font License. All drawings were made for this site.

This is an unofficial fan project. It is not affiliated with or endorsed by CATAN GmbH or CATAN Studio. CATAN is their trademark.
