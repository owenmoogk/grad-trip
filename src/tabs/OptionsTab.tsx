import React, { useState } from 'react';
import type { TabProps } from '../Root';
import { PageHead } from '../components/PageHead';
import { Thumb } from '../components/Thumb';
import { CAP, dayLabel, formatCAD } from '../data/format';
import { trip } from '../data/trip';

const change = (delta: number) =>
  delta === 0 ? 'About the same' : `About ${formatCAD(Math.abs(delta))} ${delta < 0 ? 'less' : 'more'}`;

const Savings: React.FC = () => {
  const [cuts, setCuts] = useState<string[]>([]);
  const saved = trip.cutLevers.filter((c) => cuts.includes(c.id)).reduce((sum, c) => sum + c.save, 0);
  const total = trip.total - saved;

  return (
    <section className="block savings">
      <h2>Ways to spend less</h2>
      <p>Tick one to see the new total.</p>
      {trip.cutLevers.map((c) => (
        <label key={c.id} className="cut">
          <input
            type="checkbox"
            checked={cuts.includes(c.id)}
            onChange={() => setCuts((p) => (p.includes(c.id) ? p.filter((x) => x !== c.id) : [...p, c.id]))}
          />
          <span>{c.label}</span>
          <strong className="tabular">-{formatCAD(c.save)}</strong>
        </label>
      ))}
      <p className="savings-total tabular" aria-live="polite">
        <strong>{formatCAD(total)}</strong> each, {formatCAD(CAP - total)} under our {formatCAD(CAP)} limit
      </p>
    </section>
  );
};

export const OptionsTab: React.FC<TabProps> = ({ onOpenDay }) => (
  <>
    <PageHead title={trip.optionsH1}>{trip.optionsSubtitle}</PageHead>

    <ul className="options">
      {trip.options.map((o) => (
        <li key={o.title}>
          <Thumb id={o.photo} label={o.title} />
          <div className="option-what">
            <h2>{o.title}</h2>
            <p className="option-instead">Instead of: {o.instead}</p>
            <p>{o.desc}</p>
            <button type="button" className="text-btn" onClick={() => onOpenDay(o.day)}>
              See {dayLabel(o.day)} in the schedule
            </button>
          </div>
          <dl>
            <div>
              <dt>Cost</dt>
              <dd className={o.delta < 0 ? 'less' : o.delta > 0 ? 'more' : ''}>
                {change(o.delta)}
                {o.deltaNote && <span>{o.deltaNote}</span>}
              </dd>
            </div>
            {o.delta !== 0 && (
              <div>
                <dt>New total</dt>
                <dd className="tabular">{formatCAD(trip.total + o.delta)}</dd>
              </div>
            )}
            <div>
              <dt>Our pick</dt>
              <dd>{o.pick}</dd>
            </div>
          </dl>
        </li>
      ))}
    </ul>

    <Savings />

    <section className="block">
      <h2>What the current plan gives up</h2>
      <ul className="lines two-up">
        {trip.tradeoffs.map((t) => (
          <li key={t.title}>
            <strong>{t.title}</strong>
            <p>{t.cue}</p>
          </li>
        ))}
      </ul>
    </section>
  </>
);
