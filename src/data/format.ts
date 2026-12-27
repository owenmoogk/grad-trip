function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${path}`;
}

export const photoUrl = (id: string) => withBase(`images/photos/${id}.webp`);
export const thumbUrl = (id: string) => withBase(`images/thumbs/${id}.webp`);

export function formatCAD(n: number): string {
  return `CA$${Math.round(n).toLocaleString('en-CA')}`;
}

/** Day 0 is Thursday, May 6, 2027. */
export function formatDay(day: number, opts: Intl.DateTimeFormatOptions): string {
  return new Date(Date.UTC(2027, 4, 6 + day)).toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });
}

/** "May 8" */
export const dayLabel = (day: number) => formatDay(day, { month: 'short', day: 'numeric' });

/** The most each of us wants to spend, in CAD */
export const CAP = 7000;
