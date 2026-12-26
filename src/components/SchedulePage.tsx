import React, { useEffect, useRef, useState } from 'react';
import { Mountain, Moon, Palmtree, Plane, Presentation, TrainFront, Utensils } from 'lucide-react';
import { formatCAD } from '../data/format';
import { SCHEDULES, type RowKind, type RowStatus, type ScheduleDay } from '../data/schedule';
import { readInitialPath, writePath } from '../data/tripPath';
import { DECKS, TRIP_ORDER } from '../data/trips';
import type { Deck, TripPath } from '../data/types';

const KIND: Record<RowKind, { label: string; Icon: typeof Plane }> = {
  flight: { label: 'Flight', Icon: Plane },
  travel: { label: 'Travel', Icon: TrainFront },
  activity: { label: 'Activity', Icon: Mountain },
  food: { label: 'Food', Icon: Utensils },
  rest: { label: 'Rest', Icon: Palmtree },
};

const STATUS: Record<RowStatus, string> = {
  book: 'Book ahead',
  confirm: 'Needs checking',
  walkin: 'Walk in',
  included: 'Included',
  free: 'Free time',
};

/** Day 0 is Friday, May 7, 2027. */
const dayDate = (i: number) => new Date(Date.UTC(2027, 4, 7 + i));
const fmt = (d: Date, opts: Intl.DateTimeFormatOptions) => d.toLocaleDateString('en-US', { ...opts, timeZone: 'UTC' });

const DayBlock: React.FC<{
  deck: Deck;
  day: ScheduleDay;
  index: number;
  onOpenDeck: (slideId: string) => void;
}> = ({ deck, day, index, onOpenDeck }) => {
  const stop = day.stop ? deck.stopByKey[day.stop] : undefined;
  const date = dayDate(index);
  const spend = day.rows.reduce((sum, r) => sum + (r.cost ?? 0), 0);

  return (
    <section
      className={`sched-day ${stop ? `c-${stop.country}` : ''}`}
      data-stop={day.stop ?? undefined}
      aria-labelledby={`sched-day-${index}`}
    >
      <header className="sched-day-head">
        <span className="sched-day-num">{index === 0 ? 'Departure' : `Day ${index}`}</span>
        <h2 id={`sched-day-${index}`}>
          {fmt(date, { weekday: 'long' })}
          <span>{fmt(date, { month: 'long', day: 'numeric' })}</span>
        </h2>
        {stop && (
          <button type="button" className="sched-stop-link" onClick={() => onOpenDeck(stop.slideId)}>
            {stop.name}
          </button>
        )}
        {spend > 0 && <span className="sched-day-cost tabular">{formatCAD(spend)} each</span>}
      </header>

      <div className="sched-rows">
        {day.rows.map((r, i) => {
          const { label, Icon } = KIND[r.kind];
          return (
            <div key={i} className={`sched-row k-${r.kind}`}>
              <div className="sched-time tabular">
                {r.start}
                {r.end && <span> to {r.end}</span>}
              </div>
              <div className="sched-what">
                <strong>
                  <Icon size={15} role="img" aria-label={label} />
                  {r.what}
                </strong>
                {r.note && <p>{r.note}</p>}
              </div>
              <div className="sched-where">{r.where}</div>
              <div className={`sched-status s-${r.status}`}>{STATUS[r.status]}</div>
              <div className="sched-cost tabular">{r.cost !== undefined && formatCAD(r.cost)}</div>
            </div>
          );
        })}
        <div className="sched-night">
          <Moon size={15} aria-hidden="true" />
          <span>Night</span>
          <strong>{day.night}</strong>
        </div>
      </div>
    </section>
  );
};

export const SchedulePage: React.FC<{
  startStop?: string;
  onOpenDeck: (slideId?: string) => void;
}> = ({ startStop, onOpenDeck }) => {
  const [path, setPath] = useState<TripPath>(readInitialPath);
  const scroller = useRef<HTMLDivElement>(null);
  const deck = DECKS[path];

  useEffect(() => {
    document.title = `Day by day · ${deck.docTitle}`;
    writePath(path);
  }, [path, deck.docTitle]);

  const jumpTo = (stop: string, behavior: ScrollBehavior = 'smooth') => {
    const calm = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    scroller.current
      ?.querySelector(`[data-stop="${stop}"]`)
      ?.scrollIntoView({ behavior: calm ? 'auto' : behavior, block: 'start' });
  };

  useEffect(() => {
    if (startStop) jumpTo(startStop, 'auto');
  }, [startStop]);

  return (
    <div className="deck-shell theme-dark sched-shell">
      <header className="top-bar">
        <div className="top-bar-left">
          <button type="button" className="brand-wordmark" onClick={() => onOpenDeck()}>
            {deck.brandTitle}
          </button>
          <div className="path-switcher" role="group" aria-label="Trip">
            {TRIP_ORDER.map((p) => (
              <button
                key={p}
                type="button"
                aria-pressed={p === path}
                className={`path-switch-opt ${p === path ? 'active' : ''}`}
                onClick={() => {
                  setPath(p);
                  scroller.current?.scrollTo({ top: 0 });
                }}
              >
                {DECKS[p].switchLabel}
              </button>
            ))}
          </div>
        </div>
        <nav className="top-bar-actions" aria-label="Pages">
          <button type="button" className="nav-action-btn sched-back" onClick={() => onOpenDeck()}>
            <Presentation size={15} />
            <span>Slides</span>
          </button>
        </nav>
      </header>

      <div className="sched-scroll" ref={scroller} tabIndex={-1}>
        <main className="sched-page">
          <h1>Day by day</h1>
          <p className="sched-lead">
            May 7 to 28, 2027. Nothing is booked yet, and most times are estimates. Prices are per person and leave out
            rooms, meals and local taxis, which are on the Budget slide.
          </p>

          <nav className="sched-jump" aria-label="Jump to a stop">
            {deck.routeStops.map((s) => (
              <button key={s.key} type="button" className={`c-${s.country}`} onClick={() => jumpTo(s.key)}>
                {s.name}
              </button>
            ))}
          </nav>

          {SCHEDULES[path].map((day, i) => (
            <DayBlock key={`${path}-${i}`} deck={deck} day={day} index={i} onOpenDeck={onOpenDeck} />
          ))}
        </main>
      </div>
    </div>
  );
};
