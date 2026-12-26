import React from 'react';
import type { TabProps } from '../Root';
import { PageHead } from '../components/PageHead';
import { COUNTRY_NAME } from '../data/buildTrip';
import { trip } from '../data/trip';
import type { Country } from '../data/types';

const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

const nightsIn = (c: Country) => trip.stops.filter((s) => s.country === c).reduce((n, s) => n + s.nights, 0);

export const CalendarTab: React.FC<TabProps> = ({ onOpenDay }) => (
  <>
    <PageHead title={trip.timingH1}>{trip.timingSubtitle} Pick a day to see its schedule.</PageHead>

    <ul className="cal-legend">
      {(['china', 'indonesia'] as const).map((c) => (
        <li key={c}>
          <i className={`k-${c}`} /> {COUNTRY_NAME[c]}, {nightsIn(c)} nights
        </li>
      ))}
      <li>
        <i className="k-flight" /> Long flights
      </li>
      <li>
        <i className="k-holiday" /> Holiday we miss
      </li>
    </ul>

    <div className="cal">
      {WEEKDAYS.map((d) => (
        <span key={d} className="cal-weekday">
          {d}
        </span>
      ))}
      {trip.calendarDays.map((c) => {
        const inside = (
          <>
            <span className="cal-num tabular">{c.monthTag ? `${c.monthTag} ${c.label}` : c.label}</span>
            {c.badge && <span className="cal-badge">{c.badge}</span>}
            {c.text && <span className="cal-text">{c.text}</span>}
          </>
        );
        const { day } = c;
        return day === undefined ? (
          <div key={c.key} className={`cal-cell k-${c.kind}`}>
            {inside}
          </div>
        ) : (
          <button
            key={c.key}
            type="button"
            className={`cal-cell k-${c.kind}`}
            aria-label={`${c.key}: ${c.text}`}
            onClick={() => onOpenDay(day)}
          >
            {inside}
          </button>
        );
      })}
    </div>

    <section className="cols-3">
      {trip.timingReasons.map((r) => (
        <div key={r.title}>
          <span className={`figure ${r.figureTone}`}>{r.figure}</span>
          <h2>{r.title}</h2>
          <p>{r.cue}</p>
        </div>
      ))}
    </section>
  </>
);
