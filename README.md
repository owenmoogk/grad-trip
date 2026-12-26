# Grad Trip, May 2027

Slide deck comparing three versions of the same three-week trip (May 7 to 28, 2027):

| Trip | Link |
| --- | --- |
| Indonesia + China | `/` |
| China only | `/?path=china` |
| Vietnam + Thailand + Indonesia | `/?path=se_asia` |

Press `R` to switch trips while staying on the same slide, `H` for the other shortcuts.

## Editing

Each trip is one file in `src/data/trips/`. Stops, activities, food, prices and dates live there.
Slides, running cost, budget, calendar, route list and tallies are worked out from it by
`src/data/buildDeck.ts`, so there are no totals to update by hand.

Prices are planning estimates in CAD per person, for a group of five.

## Photos

Openly licensed photos from Wikimedia Commons. The app credits the photographer under each photo, and
[CREDITS.md](CREDITS.md) lists them all. To swap one, replace `public/images/photos/<id>.webp` and
`public/images/thumbs/<id>.webp`, then update its entry in `src/data/photoCredits.ts` and `CREDITS.md`.

## Running it

```
npm install
npm run dev
```
