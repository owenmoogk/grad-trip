import React from 'react';
import { PageHead } from '../components/PageHead';
import { CAP, formatCAD } from '../data/format';
import { trip } from '../data/trip';

export const CostTab: React.FC = () => (
  <>
    <PageHead title="What it costs each of us">
      Per person in Canadian dollars. Priced on Dec 26, 2026, and nothing is booked yet. Open a row to see what is in it.
    </PageHead>

    <div className="cost-total tabular">
      <strong>{formatCAD(trip.total)}</strong>
      <span>
        {formatCAD(CAP - trip.total)} under our {formatCAD(CAP)} limit
      </span>
    </div>

    <div className="cost-bar" aria-hidden="true">
      {trip.budgetRows.map((r) => (
        <i key={r.kind} style={{ width: `${(r.amount / CAP) * 100}%`, backgroundColor: r.color }} />
      ))}
    </div>

    <div className="cost-rows">
      {trip.budgetRows.map((r) => (
        <details key={r.kind}>
          <summary>
            <i style={{ backgroundColor: r.color }} />
            <span>{r.label}</span>
            <strong className="tabular">{formatCAD(r.amount)}</strong>
          </summary>
          <ul>
            {r.items.map((item, i) => (
              <li key={i}>
                <span>{item.label}</span>
                <span>{item.when}</span>
                <span className="tabular">{formatCAD(item.amount)}</span>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </div>
  </>
);
