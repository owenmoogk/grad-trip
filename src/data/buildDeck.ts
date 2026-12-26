import { formatCAD } from './format';
import type {
  BudgetRow,
  CalDay,
  CostKind,
  CostSlice,
  Deck,
  Pair,
  RouteStop,
  SlideDefinition,
  TripSpec,
} from './types';

/** Trip specs are priced for pairs. Five of us share a double and a triple, and split vans five ways. */
const GROUP_OF_FIVE: Partial<Record<CostKind, number>> = { lodging: 0.92, shared: 0.86 };
const forFive = (kind: CostKind, n: number) => n * (GROUP_OF_FIVE[kind] ?? 1);

/** What each of us pays per night. */
export const groupRate = (rate: number) => forFive('lodging', rate);

const cost = (kind: CostKind, [comfortable, goBig]: Pair): CostSlice => ({
  kind,
  comfortable: Math.round(forFive(kind, comfortable)),
  goBig: Math.round(forFive(kind, goBig)),
});

const BUDGET_META: { kind: CostKind; label: string; color: string }[] = [
  { kind: 'flight', label: 'Flights (long-haul + between stops)', color: '#3B8EA5' },
  { kind: 'lodging', label: 'Places to sleep', color: '#E85A47' },
  { kind: 'activity', label: 'Hikes, classes, boats & thrills', color: '#5ED4C6' },
  { kind: 'food', label: 'Food & drinks', color: '#E5B354' },
  { kind: 'transit', label: 'Trains, buses & boats between stops', color: '#F08A4B' },
  { kind: 'shared', label: 'Local taxis & shared vans', color: '#8CA3B0' },
  { kind: 'pretrip', label: 'Visas, vaccines, insurance & eSIM', color: '#7B92BA' },
  { kind: 'buffer', label: 'Tips, laundry & buffer', color: '#A8B6C0' },
];

export const COUNTRY_NAME = {
  china: 'China',
  indonesia: 'Indonesia',
  vietnam: 'Vietnam',
  thailand: 'Thailand',
} as const;

/** Keep in step with the .c-* classes in index.css */
export const COUNTRY_COLOR = {
  china: '#7FB2E5',
  indonesia: '#5ED4C6',
  vietnam: '#F08A4B',
  thailand: '#B79CED',
} as const;

function buildSlides(spec: TripSpec, stops: RouteStop[], totals: Deck['totals']): SlideDefinition[] {
  const n = stops.length;
  const base = { theme: 'dark' as const, audio: 'map' as const, costs: [] as CostSlice[] };
  const nights = stops.reduce((s, c) => s + c.nights, 0);

  const cities = stops.flatMap((s): SlideDefinition[] => {
    const isLast = s.index === n - 1;
    return [
      {
        ...base,
        id: `${s.key}-do`,
        kind: 'city_do',
        navLabel: s.name,
        chapter: `Stop ${s.stopNumber} of ${n} · ${COUNTRY_NAME[s.country]}`,
        dayLabel: `${s.days} · ${s.dates}`,
        audio: s.highlights.some((h) => h.tag === 'beach') ? 'harbour' : 'hike',
        cityKey: s.key,
        costs: [
          cost(s.costs.hopKind ?? 'transit', s.costs.hop),
          cost('activity', s.costs.activities),
          cost('shared', s.costs.local),
        ],
      },
      {
        ...base,
        id: `${s.key}-stay`,
        kind: 'city_stay',
        navLabel: `${s.name}: stay & food`,
        chapter: `Stop ${s.stopNumber} of ${n} · Stay & food`,
        dayLabel: `${s.nights} ${s.nights === 1 ? 'night' : 'nights'} · ${s.stay.area}`,
        audio: 'food',
        cityKey: s.key,
        isCompanion: true,
        costs: [
          cost('lodging', [s.stay.comfortable.rate * s.nights, s.stay.goBig.rate * s.nights]),
          cost('food', s.costs.food),
          ...(isLast ? [cost('buffer', spec.buffer)] : []),
        ],
      },
    ];
  });

  return [
    { ...base, id: 'cover', kind: 'cover', navLabel: 'Cover', chapter: 'Grad trip', dayLabel: 'May 7-28, 2027' },
    { ...base, id: 'pitch', kind: 'pitch', navLabel: 'Why this one', chapter: 'Why this route', dayLabel: spec.shortLabel },
    { ...base, id: 'timing', kind: 'timing', navLabel: 'Dates', chapter: 'Dates', dayLabel: `May 7-28 · ${nights} nights` },
    { ...base, id: 'route', kind: 'route', navLabel: 'Route map', chapter: 'Full route', dayLabel: `${n} stops` },
    {
      ...base,
      id: 'flights',
      kind: 'flights',
      navLabel: 'Flights',
      chapter: 'Flights',
      dayLabel: 'Fri May 7 departure',
      audio: 'flight',
      costs: [cost('flight', spec.longHaul), cost('pretrip', spec.pretrip)],
    },
    ...cities,
    { ...base, id: 'kosher', kind: 'kosher', navLabel: 'Food & kosher', chapter: 'Food & kosher', dayLabel: 'What to watch for', audio: 'food' },
    {
      ...base,
      id: 'budget',
      kind: 'budget',
      navLabel: 'Budget',
      chapter: 'Budget',
      dayLabel: `${formatCAD(totals.comfortable)} vs ${formatCAD(totals.goBig)}`,
    },
    { ...base, id: 'weather', kind: 'weather', navLabel: 'May weather', chapter: 'May weather', dayLabel: `${n} stops` },
    { ...base, id: 'clock', kind: 'clock', navLabel: 'What to book when', chapter: 'Booking', dayLabel: 'Deadlines & date checks' },
    { ...base, id: 'digital-kit', kind: 'digital_kit', navLabel: 'Packing & apps', chapter: 'Packing & apps', dayLabel: 'Before we fly' },
    { ...base, id: 'safety', kind: 'safety', navLabel: 'Safety', chapter: 'Safety', dayLabel: 'Rules & scams' },
    { ...base, id: 'tradeoffs', kind: 'tradeoffs', navLabel: 'Trade-offs & swaps', chapter: 'Trade-offs', dayLabel: 'Vote on extras' },
  ];
}

/** Six Monday-first weeks: Apr 26 to Jun 6, 2027. */
function buildCalendar(spec: TripSpec): CalDay[] {
  const start = Date.UTC(2027, 3, 26);
  return Array.from({ length: 42 }, (_, i): CalDay => {
    const d = new Date(start + i * 86_400_000);
    const month = d.toLocaleString('en-CA', { month: 'short', timeZone: 'UTC' }).replace('.', '');
    const day = d.getUTCDate();
    const weekday = d.toLocaleString('en-CA', { weekday: 'short', timeZone: 'UTC' }).replace('.', '');
    const key = `${month} ${day}`;
    const cell = { key, label: String(day), monthTag: day === 1 ? month : undefined };
    const when = `${weekday} ${key}`;

    const tripDay = month === 'May' ? spec.tripDays[day - 7] : undefined;
    if (tripDay) return { ...cell, kind: tripDay.kind, badge: tripDay.badge, tooltip: `${when} · ${tripDay.text}` };
    if (key === 'May 29' || key === 'May 30') {
      return { ...cell, kind: 'recovery', badge: day === 29 ? 'Rest' : undefined, tooltip: `${when} · Weekend at home to sleep it off` };
    }
    const holiday = spec.holidays[key];
    if (holiday) return { ...cell, kind: 'holiday', tooltip: `${when} · ${holiday}` };
    return { ...cell, kind: 'normal', tooltip: when };
  });
}

export function buildDeck(spec: TripSpec): Deck {
  const routeStops: RouteStop[] = spec.stops.map((s, index) => ({
    ...s,
    index,
    stopNumber: index + 1,
    slideId: `${s.key}-do`,
  }));

  // The cost totals only depend on slide costs, so build once to sum and once to label.
  const draft = buildSlides(spec, routeStops, { comfortable: 0, goBig: 0 });
  const allCosts = draft.flatMap((s) => s.costs);
  const sum = (kind?: CostKind): Pair => {
    const rows = kind ? allCosts.filter((c) => c.kind === kind) : allCosts;
    return [rows.reduce((t, c) => t + c.comfortable, 0), rows.reduce((t, c) => t + c.goBig, 0)];
  };
  const [comfortable, goBig] = sum();
  const totals = { comfortable, goBig };

  const budgetRows: BudgetRow[] = BUDGET_META.map((m) => {
    const [comf, big] = sum(m.kind);
    return { ...m, comf, big };
  }).filter((r) => r.big > 0);

  const tags = spec.stops.flatMap((s) => s.highlights.map((h) => h.tag));
  const count = (...t: string[]) => tags.filter((x) => t.includes(x)).length;
  const nights = spec.stops.reduce((s, c) => s + c.nights, 0);

  return {
    ...spec,
    routeStops,
    stopByKey: Object.fromEntries(routeStops.map((s) => [s.key, s])),
    slides: buildSlides(spec, routeStops, totals),
    photos: routeStops.flatMap((s) =>
      s.highlights.map((h, activityIdx) => ({
        id: `${s.key}-${activityIdx}`,
        cityKey: s.key,
        cityName: s.name,
        slideId: s.slideId,
        activityIdx,
        day: h.day,
        title: h.title,
        photo: h.photo,
        caption: h.caption,
      })),
    ),
    calendarDays: buildCalendar(spec),
    budgetRows,
    totals,
    tally: {
      hikes: count('hike', 'big_hike'),
      bigHikes: count('big_hike'),
      beach: count('beach'),
      handsOn: count('hands_on'),
      thrill: count('thrill'),
    },
    coverMeta: `May 7-28, 2027 · ${nights} nights on the ground · ${routeStops.length} stops · ${formatCAD(comfortable)} to ${formatCAD(goBig)} each`,
  };
}
