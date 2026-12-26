export type Country = 'china' | 'indonesia';
export type LegMode = 'rail' | 'flight' | 'road' | 'boat';

export type CostKind =
  | 'flight'
  | 'train'
  | 'lodging'
  | 'activity'
  | 'travel'
  | 'food'
  | 'transit'
  | 'extras'
  | 'buffer';

export interface Eat {
  dish: string;
  where: string;
  /** Set when the dish is pork, shellfish or otherwise not kosher-friendly */
  swap?: string;
}

/** Nights and price come from the schedule, matched by name. */
export interface StaySpec {
  name: string;
  beds: string;
  cue: string;
  /** Booking.com score, or left out */
  rating?: string;
  url?: string;
}

export interface Stay extends StaySpec {
  stop: string;
  /** "May 7-10" */
  dates: string;
  nights: number;
  perNight: number;
}

export interface Stop {
  key: string;
  name: string;
  local: string;
  country: Country;
  lon: number;
  lat: number;
  nights: number;
  dates: string;
  days: string;
  headline: string;
  tagline: string;
  photo: string;
  photoCaption: string;
  /** Short name for the small map */
  collageLabel: string;
  arrive: { how: string; duration: string; mode: LegMode; cost?: number; note?: string };
  highlights: { day: string; title: string }[];
  stay: { area: string; places: StaySpec[] };
  eats: Eat[];
  weather: { label: string; low: number; high: number; rain: number; days: number; note: string };
  departure?: string;
}

export interface CalDay {
  key: string;
  label: string;
  monthTag?: string;
  kind: 'normal' | 'holiday' | 'flight' | 'recovery' | Country;
  badge?: string;
  text?: string;
  /** Index into the schedule, for days we are travelling */
  day?: number;
}

export interface BudgetRow {
  label: string;
  amount: number;
  color: string;
  kind: CostKind;
  /** What the amount is made of */
  items: { label: string; when?: string; amount: number }[];
}

export interface SwapOption {
  title: string;
  instead: string;
  /** Change in the total, CAD per person */
  delta: number;
  deltaNote?: string;
  desc: string;
  pick: string;
  /** Index into the schedule */
  day: number;
  photo: string;
}

/** Everything hand-written about the trip. buildTrip() derives the rest. */
export interface TripSpec {
  brandTitle: string;
  docTitle: string;
  timingH1: string;
  timingSubtitle: string;
  timingReasons: { figure: string; figureTone: 'jade' | 'accent' | 'plain'; title: string; cue: string }[];
  /** May 6 to May 28, in order */
  tripDays: { kind: 'flight' | Country; badge?: string; text: string }[];
  holidays: Record<string, string>;
  routeH1: string;
  routeSubtitle: string;
  stops: Stop[];
  foodH1: string;
  foodSubtitle: string;
  kosherPitfalls: { term: string; local: string; fix: string }[];
  kosherAnchors: { city: string; spot: string }[];
  foodBlurb: string;
  cutLevers: { id: string; label: string; save: number }[];
  weatherH1: string;
  weatherSubtitle: string;
  holidayBand: { title: string; sub: string; active?: boolean }[];
  optionsH1: string;
  optionsSubtitle: string;
  tradeoffs: { title: string; cue: string }[];
  options: SwapOption[];
}

export interface RouteStop extends Stop {
  index: number;
  stopNumber: number;
  /** First day at this stop, as an index into the schedule */
  firstDay: number;
}

export interface Trip extends TripSpec {
  routeStops: RouteStop[];
  stopByKey: Record<string, RouteStop>;
  rooms: Stay[];
  calendarDays: CalDay[];
  budgetRows: BudgetRow[];
  total: number;
}
