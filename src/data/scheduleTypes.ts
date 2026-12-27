export type RowKind = 'flight' | 'train' | 'travel' | 'activity' | 'food' | 'rest';

/** How far along the booking is. */
export type RowStatus = 'book' | 'confirm' | 'walkin' | 'tbd';

export interface ScheduleRow {
  start?: string;
  end?: string;
  kind: RowKind;
  status: RowStatus;
  /** CAD per person. Left out for meals, free things and anything covered by another row */
  cost?: number;
  /** Price per person where it is paid in local money */
  local?: string;
  /** Set when a row belongs to the next stop, such as the train that takes us there */
  stop?: string;
  what: string;
  /** We decide on the day. The price still counts in the total */
  optional?: boolean;
  where: string;
  note?: string;
  /** What to eat. Kosher means vegetarian, or fish with fins and scales */
  order?: { regular: string; kosher: string };
  /** Booking page or guide */
  link?: string;
  /** Google Maps search for the place */
  map?: string;
  /** Photo id, see photoCredits.ts */
  photo?: string;
  planB?: { when: string; plan: string; photo?: string };
}

export interface ScheduleNight {
  place: string;
  area?: string;
  status?: RowStatus;
  cost?: number;
  beds?: string;
  stop?: string;
}

export interface ScheduleDay {
  title: string;
  /** Stop key from trip.ts, or null on the way out and the day we land at home */
  stop: string | null;
  night?: ScheduleNight;
  rows: ScheduleRow[];
}
