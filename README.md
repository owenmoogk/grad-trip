# Grad Trip, May 2027

Trip site for one trip: China, then Indonesia, May 6 to 28, 2027, for five people.

| Tab | What it has | Link |
| --- | --- | --- |
| Calendar | The whole trip at a glance | `/` |
| Map | The route, and what we do at each stop | `/?view=map` |
| Schedule | Every day, with times, prices, pictures and plan Bs | `/?view=schedule` |
| Cost | The budget, and ways to spend less | `/?view=cost` |
| Options | Swaps we could still make | `/?view=options` |
| Meals | Where we eat, kosher places and ingredients to watch | `/?view=meals` |
| Weather | What to expect at each stop | `/?view=weather` |
| Logistics | Visas, apps, payments, scams, safety and packing | `/?view=logistics` |

To link to one day, count from 0 for May 6: `/?view=schedule#day-3` opens May 9.

## Editing

The plan lives in this repository. Dates, prices and bookings are in three files:

- `src/data/schedule.ts` has every day, time, price, room, link, picture and plan B.
- `src/data/bookings.ts` has the backup rooms.
- `src/data/trip.ts` has the text for the other tabs, including the swaps.

`src/data/logistics.ts` has the visa, app, money and safety information. Check the entry rules
again in April.

`src/data/buildTrip.ts` adds up the prices in the schedule to get the budget and the running cost. The few costs
that are not schedule rows (food, city transit, insurance, phone data, bags and the buffer) are at the top of that file.

Prices are in CAD per person. Nothing is booked yet.

An earlier version comparing three trips is saved under the git tag `savestate-three-trips`.

## Photos

Openly licensed photos from Wikimedia Commons. Each one names its author when opened, the schedule ends with a list
of credits, and [CREDITS.md](CREDITS.md) lists them all. To swap one, replace `public/images/thumbs/<id>.webp` (420 px
wide) and `public/images/photos/<id>.webp` (up to 1760 px), then update its entry in `src/data/photoCredits.ts` and
`CREDITS.md`.

## Running it

```
npm install
npm run dev
```
