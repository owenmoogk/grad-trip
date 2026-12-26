import React from 'react';
import { PageHead } from '../components/PageHead';
import {
  EMERGENCY_NOTE,
  ENTRY,
  EVERYDAY,
  EVERYDAY_PLACES,
  HEALTH,
  MONEY,
  NOT_ALLOWED,
  PACKING,
  PASSPORT_NOTE,
  SCAMS,
  SETUP,
  TIPS,
} from '../data/logistics';

const SECTIONS = [
  ['visas', 'Visas and entry'],
  ['everyday', 'Maps, paying and rides'],
  ['setup', 'Before we fly'],
  ['money', 'Money and phone tips'],
  ['scams', 'Scams'],
  ['health', 'Health and safety'],
  ['packing', 'Packing'],
] as const;

const Lines: React.FC<{ title: string; items: { title: string; text: string; where?: string }[] }> = ({ title, items }) => (
  <section>
    <h2>{title}</h2>
    <ul className="lines">
      {items.map((i) => (
        <li key={i.title}>
          <strong>{i.title}</strong>
          {i.where && <span className="line-where">{i.where}</span>}
          <p>{i.text}</p>
        </li>
      ))}
    </ul>
  </section>
);

export const LogisticsTab: React.FC = () => (
  <>
    <PageHead title="Visas, apps and staying out of trouble">
      What to sort out before we fly, and how things work once we land. Travel and hotels are in the schedule.
    </PageHead>

    <nav className="jump" aria-label="On this page">
      {SECTIONS.map(([id, label]) => (
        <a key={id} href={`#${id}`}>
          {label}
        </a>
      ))}
    </nav>

    <section id="visas">
      <h2>Visas and entry</h2>
      <p className="section-note">{PASSPORT_NOTE}</p>
      <div className="cols-3 entry">
        {ENTRY.map((e) => (
          <div key={e.place} className={`c-${e.country}`}>
            <h3>
              {e.place} <span>{e.when}</span>
            </h3>
            <p className={`entry-visa ${e.tone}`}>{e.visa}</p>
            <ul className="lines">
              {e.steps.map((s) => (
                <li key={s.title}>
                  <strong>{s.title}</strong>
                  <p>
                    {s.text}{' '}
                    {s.link && (
                      <a href={s.link.url} target="_blank" rel="noreferrer">
                        {s.link.label}
                      </a>
                    )}
                  </p>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>

    <section className="block" id="everyday">
      <h2>How things work in each place</h2>
      <table className="compare">
        <thead>
          <tr>
            <td />
            {EVERYDAY_PLACES.map((p) => (
              <th key={p} scope="col">
                {p}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {EVERYDAY.map((row) => (
            <tr key={row.topic}>
              <th scope="row">{row.topic}</th>
              {row.cells.map((c, i) => (
                <td key={EVERYDAY_PLACES[i]} data-place={EVERYDAY_PLACES[i]}>
                  <strong>{c.main}</strong>
                  <p>{c.text}</p>
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <p className="aside-note">{EMERGENCY_NOTE}</p>
    </section>

    <section className="block" id="setup">
      <h2>Before we fly</h2>
      <ul className="lines keyed">
        {SETUP.map((s) => (
          <li key={s.what}>
            <strong>{s.when}</strong>
            <p>
              <b>{s.what}.</b> {s.text}
            </p>
          </li>
        ))}
      </ul>
    </section>

    <div className="cols-2 block" id="money">
      <Lines title="Money" items={MONEY} />
      <Lines title="Phone tips" items={TIPS} />
    </div>

    <div className="cols-2 block">
      <div id="scams">
        <Lines title="Common scams" items={SCAMS} />
      </div>
      <div id="health">
        <Lines title="Health and safety" items={HEALTH} />
      </div>
    </div>

    <div className="cols-2 block" id="packing">
      <Lines title="Worth packing" items={PACKING} />
      <Lines title="Leave at home or check first" items={NOT_ALLOWED} />
    </div>
  </>
);
