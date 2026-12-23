import type { AudioMood } from '../audio/SoundEngine';

export type Tier = 'comfortable' | 'goBig';
export type CrewMode = '4p' | '5p_triple' | '5p_3rooms';
export type TripPath = 'china' | 'indo_china' | 'se_asia';
export type Country = 'china' | 'indonesia' | 'vietnam' | 'thailand';
export type LegMode = 'rail' | 'flight' | 'road' | 'boat';
export type CardLang = 'zh' | 'id' | 'vi' | 'th';

/** [Comfortable, Smart Go Big], CAD per person */
export type Pair = [number, number];

/** What kind of day it is. Drives the chips and the per-trip tallies. */
export type ActivityTag = 'big_hike' | 'hike' | 'beach' | 'hands_on' | 'thrill' | 'sight';

export type SlideKind =
  | 'cover'
  | 'pitch'
  | 'timing'
  | 'route'
  | 'flights'
  | 'city_do'
  | 'city_stay'
  | 'kosher'
  | 'budget'
  | 'weather'
  | 'clock'
  | 'digital_kit'
  | 'safety'
  | 'tradeoffs';

export type CostKind =
  | 'flight'
  | 'transit'
  | 'lodging'
  | 'food'
  | 'activity'
  | 'shared'
  | 'pretrip'
  | 'buffer';

export interface CostSlice {
  comfortable: number;
  goBig: number;
  kind: CostKind;
}

export interface Highlight {
  day: string;
  tag: ActivityTag;
  title: string;
  cue: string;
  /** Photo id, see photoCredits.ts */
  photo: string;
  caption: string;
  /** Plan B for weather-exposed days */
  rainPlan?: { title: string; cue: string; photo: string };
}

export interface Eat {
  dish: string;
  where: string;
  /** Set when the dish is pork, shellfish or otherwise not kosher-friendly */
  swap?: string;
}

export interface StayOption {
  name: string;
  /** CAD per person per night with 4 people */
  rate: number;
  cue: string;
}

export interface Stop {
  key: string;
  /** Same place in two trips shares this id, so switching trips keeps your position */
  place: string;
  name: string;
  local: string;
  lang: string;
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
  hero: number;
  collageLabel: string;
  arrive: { how: string; duration: string; mode: LegMode; note?: string };
  highlights: Highlight[];
  activityNote: string;
  stay: { area: string; comfortable: StayOption; goBig: StayOption };
  eats: Eat[];
  kosher?: string;
  weather: { label: string; low: number; high: number; rain: number; days: number; note: string };
  costs: { hop: Pair; hopKind?: 'flight' | 'transit'; activities: Pair; local: Pair; food: Pair };
  departure?: string;
}

export interface SlideDefinition {
  id: string;
  kind: SlideKind;
  theme: 'dark';
  navLabel: string;
  chapter: string;
  dayLabel: string;
  audio: AudioMood;
  cityKey?: string;
  isCompanion?: boolean;
  costs: CostSlice[];
}

export interface CalDay {
  key: string;
  label: string;
  monthTag?: string;
  kind: 'normal' | 'holiday' | 'flight' | 'recovery' | Country;
  badge?: string;
  tooltip: string;
}

export interface TripPhoto {
  id: string;
  cityKey: string;
  cityName: string;
  slideId: string;
  activityIdx: number;
  day: string;
  title: string;
  photo: string;
  caption: string;
}

export interface BudgetRow {
  label: string;
  comf: number;
  big: number;
  color: string;
  kind: CostKind;
}

/** Everything hand-written about a trip. buildDeck() derives the rest. */
export interface TripSpec {
  path: TripPath;
  brandTitle: string;
  shortLabel: string;
  switchLabel: string;
  docTitle: string;
  coverH1: string;
  coverLead: string;
  coverPhoto: string;
  coverAlt: string;
  pitchH1: string;
  pitchSubtitle: string;
  pillars: { title: string; cue: string }[];
  timingH1: string;
  timingSubtitle: string;
  timingReasons: { figure: string; figureTone: 'jade' | 'accent' | 'plain'; title: string; cue: string }[];
  /** May 7 to May 28, in order */
  tripDays: { kind: 'flight' | Country; badge?: string; text: string }[];
  holidays: Record<string, string>;
  routeH1: string;
  routeSubtitle: string;
  stops: Stop[];
  longHaul: Pair;
  pretrip: Pair;
  buffer: Pair;
  flightsH1: string;
  flightsSubtitle: string;
  flightCards: {
    airline: string;
    role: string;
    tier: Tier;
    price: number;
    lines: { label: string; text: string }[];
  }[];
  flightsFootnote: string;
  flightDetails: { title: string; lines: string[]; main?: boolean }[];
  flightProofImage?: string;
  flightSearchUrl: string;
  flightLegend: { swatch: 'out' | 'bridge' | 'ret'; text: string }[];
  dietaryCards: CardLang[];
  kosherH1: string;
  kosherSubtitle: string;
  kosherPitfalls: { term: string; local: string; fix: string }[];
  kosherAnchors: { city: string; spot: string }[];
  kosherBlurb: string;
  cutLevers: { id: string; label: string; save: number }[];
  weatherH1: string;
  weatherSubtitle: string;
  holidayBand: { title: string; sub: string; active?: boolean }[];
  clockH1: string;
  clockSubtitle: string;
  bookingTimeline: { window: string; what: string; critical?: boolean }[];
  dateChecks: { site: string; rule: string; date: string }[];
  kitH1: string;
  kitSubtitle: string;
  kitItems: { figure: string; title: string; cue: string }[];
  safetyH1: string;
  safetySubtitle: string;
  safetyRules: { bold: string; text: string }[];
  scams: { name: string; cue: string }[];
  tradeoffsH1: string;
  tradeoffsSubtitle: string;
  tradeoffs: { title: string; cue: string }[];
  wildcards: { id: string; shortName: string; title: string; delta: string; addValue: number; desc: string }[];
}

export interface RouteStop extends Stop {
  index: number;
  stopNumber: number;
  slideId: string;
}

export interface Deck extends TripSpec {
  routeStops: RouteStop[];
  stopByKey: Record<string, RouteStop>;
  slides: SlideDefinition[];
  photos: TripPhoto[];
  calendarDays: CalDay[];
  budgetRows: BudgetRow[];
  totals: { comfortable: number; goBig: number };
  tally: { hikes: number; bigHikes: number; beach: number; handsOn: number; thrill: number };
  coverMeta: string;
}
