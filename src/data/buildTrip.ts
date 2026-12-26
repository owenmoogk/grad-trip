import { dayLabel } from './format';
import { SCHEDULE } from './schedule';
import type { BudgetRow, CalDay, CostKind, RouteStop, Stay, Trip, TripSpec } from './types';

/** Daily and one-off costs that are not schedule rows. CAD per person, same as the Budget tab. */
const DAYS_ON_GROUND = 21;
const FOOD_PER_DAY = 45;
const TRANSIT_PER_DAY = 6;
const EXTRAS = [
  { label: 'Travel insurance', amount: 90 },
  { label: 'Phone data', amount: 35 },
  { label: 'Checked bags on low-cost flights', amount: 60 },
];
const BUFFER_RATE = 0.1;

export const COUNTRY_NAME = {
  china: 'China',
  indonesia: 'Indonesia',
} as const;

/** Keep in step with the .c-* classes in index.css */
export const COUNTRY_COLOR = {
  china: '#7FB2E5',
  indonesia: '#5ED4C6',
} as const;

const add = (nums: number[]) => nums.reduce((t, n) => t + n, 0);

const NIGHTS = SCHEDULE.flatMap((d, day) =>
  d.night?.cost === undefined ? [] : [{ place: d.night.place, area: d.night.area, cost: d.night.cost, stop: d.night.stop ?? d.stop, day }],
);

/** "May 7-10", from the first night to the morning we check out. */
const stayDates = (first: number, nights: number) => `${dayLabel(first)}-${6 + first + nights}`;

function buildRooms(spec: TripSpec): Stay[] {
  return spec.stops.flatMap((s) => {
    const count = NIGHTS.filter((n) => n.stop === s.key).length;
    if (count !== s.nights) throw new Error(`${s.key}: ${s.nights} nights in trip.ts, ${count} in schedule.ts`);
    return s.stay.places.map((p) => {
      const here = NIGHTS.filter((n) => n.stop === s.key && n.place === p.name);
      if (!here.length) throw new Error(`No nights at "${p.name}" in schedule.ts`);
      return {
        ...p,
        stop: here[0].area ?? s.name,
        dates: stayDates(here[0].day, here.length),
        nights: here.length,
        perNight: add(here.map((n) => n.cost)) / here.length,
      };
    });
  });
}

function buildBudget(rooms: Stay[]): BudgetRow[] {
  const fromRows = (kind: CostKind) =>
    SCHEDULE.flatMap((d, day) =>
      d.rows.flatMap((r) => (r.kind === kind && r.cost ? [{ label: r.what, when: dayLabel(day), amount: r.cost }] : [])),
    );
  const row = (kind: CostKind, label: string, color: string, items: BudgetRow['items']): BudgetRow => ({
    kind,
    label,
    color,
    items,
    amount: add(items.map((i) => i.amount)),
  });

  const rows = [
    row('flight', 'Flights', '#3B8EA5', fromRows('flight')),
    row('activity', 'Activities', '#5ED4C6', fromRows('activity')),
    row('food', 'Food', '#E5B354', [{ label: `CA$${FOOD_PER_DAY} a day for ${DAYS_ON_GROUND} days`, amount: FOOD_PER_DAY * DAYS_ON_GROUND }]),
    row(
      'lodging',
      `Rooms, ${NIGHTS.length} nights`,
      '#E85A47',
      rooms.map((r) => ({ label: r.name, when: r.dates, amount: r.perNight * r.nights })),
    ),
    row('travel', 'Cars, boats, visa and Bali levy', '#8CA3B0', fromRows('travel')),
    row('train', 'Trains', '#F08A4B', fromRows('train')),
    row('extras', 'Insurance, phone data, checked bags', '#7B92BA', EXTRAS),
    row('transit', 'City transit', '#B79CED', [
      { label: `CA$${TRANSIT_PER_DAY} a day for ${DAYS_ON_GROUND} days`, amount: TRANSIT_PER_DAY * DAYS_ON_GROUND },
    ]),
  ];
  const subtotal = add(rows.map((r) => r.amount));
  return [
    ...rows,
    row('buffer', 'Buffer, 10%', '#A8B6C0', [{ label: 'For price changes and anything missed', amount: subtotal * BUFFER_RATE }]),
  ];
}

/** Five Monday-first weeks: Apr 26 to May 30, 2027. */
function buildCalendar(spec: TripSpec): CalDay[] {
  const start = Date.UTC(2027, 3, 26);
  return Array.from({ length: 35 }, (_, i): CalDay => {
    const d = new Date(start + i * 86_400_000);
    const month = d.toLocaleString('en-US', { month: 'short', timeZone: 'UTC' });
    const date = d.getUTCDate();
    const key = `${month} ${date}`;
    const cell = { key, label: String(date), monthTag: date === 1 || i === 0 ? month : undefined };

    const day = month === 'May' ? date - 6 : -1;
    const tripDay = spec.tripDays[day];
    if (tripDay) return { ...cell, ...tripDay, day };
    if (key === 'May 29' || key === 'May 30') return { ...cell, kind: 'recovery', badge: 'Rest', text: 'Weekend at home' };
    const holiday = spec.holidays[key];
    if (holiday) return { ...cell, kind: 'holiday', text: holiday };
    return { ...cell, kind: 'normal' };
  });
}

export function buildTrip(spec: TripSpec): Trip {
  const routeStops = spec.stops.map(
    (s, index): RouteStop => ({
      ...s,
      index,
      stopNumber: index + 1,
      firstDay: SCHEDULE.findIndex((d) => d.stop === s.key),
    }),
  );
  const rooms = buildRooms(spec);
  const budgetRows = buildBudget(rooms);
  return {
    ...spec,
    routeStops,
    stopByKey: Object.fromEntries(routeStops.map((s) => [s.key, s])),
    rooms,
    calendarDays: buildCalendar(spec),
    budgetRows,
    total: Math.round(add(budgetRows.map((r) => r.amount))),
  };
}
