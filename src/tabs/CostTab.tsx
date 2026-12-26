import React, { useState } from 'react';
import { PageHead } from '../components/PageHead';
import { formatCAD } from '../data/format';
import { trip } from '../data/trip';

const CAP = 7000;

export const CostTab: React.FC = () => {
  const [cuts, setCuts] = useState<string[]>([]);
  const saved = trip.cutLevers.filter((c) => cuts.includes(c.id)).reduce((sum, c) => sum + c.save, 0);
  const total = trip.total - saved;

  return (
    <>
      <PageHead title="What it costs each of us">
        Per person in Canadian dollars. Priced on Dec 26, 2026, and nothing is booked yet. Open a row to see what is in it.
      </PageHead>

      <div className="cost-layout">
        <section>
          <div className="cost-total tabular">
            <strong>{formatCAD(total)}</strong>
            <span>
              {formatCAD(CAP - total)} under our {formatCAD(CAP)} limit
              {saved > 0 && `, after cutting ${formatCAD(saved)}`}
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
        </section>

        <aside>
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
        </aside>
      </div>
    </>
  );
};
