import React from 'react';
import type { TabProps } from '../Root';
import { PageHead } from '../components/PageHead';
import { formatDay } from '../data/format';
import { SCHEDULE } from '../data/schedule';
import { trip } from '../data/trip';

/** Planned meals, including the dumpling class, which is dinner that night. */
const MEALS = SCHEDULE.map((d, day) => ({
  day,
  rows: d.rows.filter((r) => r.kind === 'food' || /lunch|dinner|breakfast/i.test(r.what)),
})).filter((d) => d.rows.length);

export const MealsTab: React.FC<TabProps> = ({ onOpenDay }) => (
  <>
    <PageHead title={trip.foodH1}>{trip.foodSubtitle}</PageHead>

    <div className="cols-2">
      <section>
        <h2>Kosher and pork-free places</h2>
        <ul className="lines">
          {trip.kosherAnchors.map((a) => (
            <li key={a.city}>
              <strong>{a.city}</strong>
              <p>{a.spot}</p>
            </li>
          ))}
        </ul>
        <p className="aside-note">{trip.foodBlurb}</p>
      </section>
      <section>
        <h2>Five ingredients to watch</h2>
        <ul className="lines">
          {trip.kosherPitfalls.map((p) => (
            <li key={p.term}>
              <strong>
                {p.term} <span className="local">{p.local}</span>
              </strong>
              <p>{p.fix}</p>
            </li>
          ))}
        </ul>
      </section>
    </div>

    <section className="block">
      <h2>What to eat at each stop</h2>
      <div className="eat-stops">
        {trip.routeStops.map((s) => (
          <div key={s.key} className={`c-${s.country}`}>
            <h3>
              {s.name} <span>{s.dates}</span>
            </h3>
            <ul className="lines">
              {s.eats.map((e) => (
                <li key={e.dish}>
                  <strong>{e.dish}</strong>
                  <p>{e.where}</p>
                  {e.swap && <p className="kosher">Kosher note: {e.swap}</p>}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section className="block">
      <h2>Meals in the schedule</h2>
      <ul className="meal-days">
        {MEALS.map(({ day, rows }) => (
          <li key={day}>
            <button type="button" className="text-btn" onClick={() => onOpenDay(day)}>
              {formatDay(day, { weekday: 'short', month: 'short', day: 'numeric' })}
            </button>
            <ul>
              {rows.map((r) => (
                <li key={r.what}>
                  <span className="tabular">{r.start}</span>
                  <span>
                    {r.what} <em>{r.where}</em>
                  </span>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </section>
  </>
);
