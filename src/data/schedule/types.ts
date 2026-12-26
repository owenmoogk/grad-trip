export type RowKind = 'flight' | 'travel' | 'activity' | 'food' | 'rest';

/** How a row gets sorted out, like the "Stage" column in a planning sheet. */
export type RowStatus = 'book' | 'confirm' | 'walkin' | 'included' | 'free';

export interface ScheduleRow {
  start: string;
  end: string;
  kind: RowKind;
  what: string;
  where: string;
  status: RowStatus;
  /** CAD per person. Left out for meals, local taxis and anything covered by another row */
  cost?: number;
  note?: string;
}

export interface ScheduleDay {
  /** Stop key from the trip spec, or null on the way out */
  stop: string | null;
  night: string;
  rows: ScheduleRow[];
}

export const row = (
  start: string,
  end: string,
  kind: RowKind,
  what: string,
  where: string,
  status: RowStatus,
  cost?: number,
  note?: string,
): ScheduleRow => ({ start, end, kind, what, where, status, cost, note });
