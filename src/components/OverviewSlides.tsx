import React, { useEffect, useState } from 'react';
import { ArrowRight, ExternalLink } from 'lucide-react';
import { COUNTRY_NAME } from '../data/buildDeck';
import { formatCAD, photoUrl } from '../data/format';
import { DECKS, TRIP_ORDER } from '../data/trips';
import type { CalDay, Country, Deck, Tier, TripPath } from '../data/types';
import { FullRouteMap } from './CartographyMap';
import { PhotoCredit } from './PhotoCredit';
import { PolarFlightMap } from './PolarFlightMap';

/* ==================== COVER ==================== */
export const CoverSlide: React.FC<{
  deck: Deck;
  onSelectPath: (p: TripPath) => void;
  onBegin: () => void;
  onOpenSchedule: () => void;
}> = ({ deck, onSelectPath, onBegin, onOpenSchedule }) => (
  <article className="slide-canvas cover-slide theme-dark">
    <div className="cover-bg-wrap">
      <img
        key={deck.coverPhoto}
        src={photoUrl(deck.coverPhoto)}
        alt={deck.coverAlt}
        className="cover-bg-img cover-fade-in"
        fetchPriority="high"
        decoding="async"
      />
      <div className="cover-scrim" aria-hidden="true" />
    </div>

    <div className="cover-content">
      <div className="cover-path-picker stagger-1" role="tablist" aria-label="Choose trip route">
        {TRIP_ORDER.map((p) => {
          const d = DECKS[p];
          return (
            <button
              key={p}
              type="button"
              role="tab"
              aria-selected={p === deck.path}
              className={`cover-path-tab ${p === deck.path ? 'active' : ''}`}
              onClick={() => onSelectPath(p)}
            >
              <strong>{d.shortLabel}</strong>
              <span className="tabular">
                {d.stops.length} stops · {formatCAD(d.totals.comfortable)} to {formatCAD(d.totals.goBig)}
              </span>
            </button>
          );
        })}
      </div>

      <h1 className="cover-h1 stagger-2">{deck.coverH1}</h1>
      <p className="cover-lead stagger-3">{deck.coverLead}</p>
      <p className="cover-meta stagger-3">{deck.coverMeta}</p>
      <PhotoCredit id={deck.coverPhoto} />
      <div className="cover-cta-row stagger-4">
        <button type="button" className="primary-btn" onClick={onBegin}>
          See the route <ArrowRight size={17} />
        </button>
        <button type="button" className="cover-secondary-btn" onClick={onOpenSchedule}>
          Day-by-day schedule
        </button>
      </div>
    </div>
  </article>
);

/* ==================== WHY THIS ONE (PHOTO COLLAGE + 4 PILLARS) ==================== */
export const PitchSlide: React.FC<{
  deck: Deck;
  onOpenPhoto?: (cityKey: string, activityIdx: number) => void;
}> = ({ deck, onOpenPhoto }) => {
  const { hikes, bigHikes, beach, handsOn, thrill } = deck.tally;
  const tally = [
    { n: hikes, label: `hikes (${bigHikes} big)` },
    { n: beach, label: 'beach or rest days' },
    { n: handsOn, label: 'hands-on days' },
    { n: thrill, label: 'thrills' },
  ];

  return (
    <article className="slide-canvas pitch-collage-slide theme-dark">
      <div className={`pitch-collage-bg tiles-${deck.routeStops.length}`}>
        {deck.routeStops.map((stop, idx) => {
          const hero = stop.highlights[stop.hero] ?? stop.highlights[0];
          return (
            <button
              key={stop.key}
              type="button"
              className="collage-tile"
              style={{ animationDelay: `${idx * 45}ms` }}
              onClick={() => onOpenPhoto?.(stop.key, stop.hero)}
              aria-label={`View full photo: ${stop.collageLabel}`}
            >
              <img src={photoUrl(hero.photo)} alt={hero.caption} className="collage-tile-img" decoding="async" />
              <span className="collage-tile-name">{stop.collageLabel}</span>
            </button>
          );
        })}
        <div className="pitch-collage-scrim" aria-hidden="true" />
      </div>

      <div className="pitch-collage-card">
        <header className="slide-header compact-head stagger-1">
          <h1 className="slide-h1">{deck.pitchH1}</h1>
          <p className="slide-subtitle">{deck.pitchSubtitle}</p>
          <ul className="pitch-tally tabular">
            {tally.map((t) => (
              <li key={t.label}>
                <strong>{t.n}</strong> {t.label}
              </li>
            ))}
          </ul>
        </header>

        <div className="quad-grid pitch-quad stagger-2">
          {deck.pillars.map((p) => (
            <div key={p.title} className="quad-item">
              <h2>{p.title}</h2>
              <p>{p.cue}</p>
            </div>
          ))}
        </div>
      </div>
    </article>
  );
};

/* ==================== DATES ==================== */
const WEEKDAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export const TimingSlide: React.FC<{ deck: Deck }> = ({ deck }) => {
  const [activeDay, setActiveDay] = useState<CalDay>(deck.calendarDays[11]);

  useEffect(() => {
    setActiveDay(deck.calendarDays[11]);
  }, [deck.path, deck.calendarDays]);

  const nightsByCountry = new Map<Country, number>();
  deck.stops.forEach((s) => nightsByCountry.set(s.country, (nightsByCountry.get(s.country) ?? 0) + s.nights));

  return (
    <article className="slide-canvas editorial-pad centered-flow theme-dark">
      <header className="slide-header compact-head stagger-1">
        <h1 className="slide-h1">{deck.timingH1}</h1>
        <p className="slide-subtitle">{deck.timingSubtitle}</p>
      </header>

      <div className="timing-visual-grid">
        <section className="calendar-stage stagger-2" aria-label="May and June 2027 trip calendar">
          <div className="calendar-legend-row">
            {[...nightsByCountry].map(([country, nights]) => (
              <span key={country}>
                <i className={`cal-swatch country c-${country}`} /> {COUNTRY_NAME[country]} ({nights}n)
              </span>
            ))}
            <span>
              <i className="cal-swatch flight" /> Flights
            </span>
            <span>
              <i className="cal-swatch recovery" /> Rest
            </span>
            <span>
              <i className="cal-swatch holiday" /> Holidays avoided
            </span>
          </div>

          <div className="cal-weekdays">
            {WEEKDAYS.map((d) => (
              <span key={d}>{d}</span>
            ))}
          </div>

          <div className="cal-grid">
            {deck.calendarDays.map((cell) => {
              const isSelected = activeDay.key === cell.key;
              return (
                <button
                  key={cell.key}
                  type="button"
                  className={`cal-cell kind-${cell.kind} ${cell.kind in COUNTRY_NAME ? `country c-${cell.kind}` : ''} ${isSelected ? 'selected' : ''}`}
                  onMouseEnter={() => setActiveDay(cell)}
                  onFocus={() => setActiveDay(cell)}
                  onClick={() => setActiveDay(cell)}
                >
                  <span className="cal-num tabular">
                    {cell.monthTag ? `${cell.monthTag} ${cell.label}` : cell.label}
                  </span>
                  {cell.badge && <span className="cal-badge">{cell.badge}</span>}
                </button>
              );
            })}
          </div>

          <div className="cal-hover-readout tabular">{activeDay.tooltip}</div>
        </section>

        <aside className="timing-reasons-col stagger-3">
          {deck.timingReasons.map((r) => (
            <div key={r.title} className="timing-reason">
              <span className={`reason-figure ${r.figureTone === 'plain' ? '' : r.figureTone} tabular`}>
                {r.figure}
              </span>
              <h2>{r.title}</h2>
              <p>{r.cue}</p>
            </div>
          ))}

          <div className="timing-crew-box tabular">
            <div>
              <span>Crew</span>
              <strong>5 Waterloo grads</strong>
            </div>
            <div>
              <span>Comfortable</span>
              <strong>{formatCAD(deck.totals.comfortable)}</strong>
            </div>
            <div>
              <span>Smart Go Big</span>
              <strong>{formatCAD(deck.totals.goBig)}</strong>
            </div>
          </div>
        </aside>
      </div>
    </article>
  );
};

/* ==================== ROUTE MAP ==================== */
export const RouteSlide: React.FC<{
  deck: Deck;
  onJumpToSlide: (slideId: string) => void;
}> = ({ deck, onJumpToSlide }) => {
  const [selectedIdx, setSelectedIdx] = useState(0);

  useEffect(() => {
    setSelectedIdx(0);
  }, [deck.path]);

  const safeIdx = Math.min(selectedIdx, deck.routeStops.length - 1);
  const selected = deck.routeStops[safeIdx];

  return (
    <article className="slide-canvas editorial-pad theme-dark">
      <header className="slide-header compact-head stagger-1">
        <h1 className="slide-h1">{deck.routeH1}</h1>
        <p className="slide-subtitle">{deck.routeSubtitle}</p>
      </header>

      <div className="route-layout airy-route">
        <div className="route-map-col stagger-2">
          <FullRouteMap
            path={deck.path}
            stops={deck.routeStops}
            selectedIndex={safeIdx}
            onSelect={setSelectedIdx}
            onJump={onJumpToSlide}
          />
          <div className="selected-stop-bar">
            <div>
              <strong>
                Stop {selected.stopNumber}: {selected.name} ({selected.nights}n · {selected.dates})
              </strong>
              <span>{selected.headline}</span>
            </div>
            <button
              type="button"
              className="inline-text-action"
              onClick={() => onJumpToSlide(selected.slideId)}
            >
              Jump to stop <ArrowRight size={15} />
            </button>
          </div>
        </div>

        <div className="route-side-col stagger-3">
          <div className="stop-index-list">
            {deck.routeStops.map((city, idx) => (
              <button
                key={city.key}
                type="button"
                className={`stop-index-row ${idx === safeIdx ? 'active' : ''} c-${city.country}`}
                onClick={() => setSelectedIdx(idx)}
                onDoubleClick={() => onJumpToSlide(city.slideId)}
              >
                <span className="stop-num tabular">{city.stopNumber}</span>
                <span className="stop-name-col">
                  <strong>{city.name}</strong>
                  <span>{city.dates}</span>
                </span>
                <span className="stop-leg-col tabular">{city.arrive.duration}</span>
                <span className="stop-nights tabular">{city.nights}n</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
};

/* ==================== FLIGHTS FROM TORONTO ==================== */
export const FlightsSlide: React.FC<{
  deck: Deck;
  tier: Tier;
  onOpenFlights: () => void;
}> = ({ deck, tier, onOpenFlights }) => {
  return (
    <article className="slide-canvas editorial-pad centered-flow theme-dark">
      <header className="slide-header compact-head stagger-1">
        <h1 className="slide-h1">{deck.flightsH1}</h1>
        <p className="slide-subtitle">{deck.flightsSubtitle}</p>
      </header>

      <div className="flights-airy-grid">
        <div className="flights-left stagger-2">
          <PolarFlightMap deck={deck} />
          <div className="flights-proof-row">
            <button type="button" className="primary-btn" onClick={onOpenFlights}>
              See flight breakdown (F) <ExternalLink size={16} />
            </button>
          </div>
        </div>

        <div className="flights-right stagger-3">
          {deck.flightCards.map((fc) => {
            const isHighlighted = fc.tier === tier;
            return (
              <div key={fc.airline} className={`flight-hero-card ${isHighlighted ? 'highlighted' : ''}`}>
                <div className="flight-card-top">
                  <div>
                    <h2>{fc.airline}</h2>
                    <span className={`flight-role ${fc.tier === 'goBig' ? 'accent' : ''}`}>
                      {fc.role}
                    </span>
                  </div>
                  <div className="flight-price tabular">{formatCAD(fc.price)}</div>
                </div>
                {fc.lines.map((ln) => (
                  <p key={ln.label} className="flight-leg-line">
                    <strong>{ln.label}</strong> {ln.text}
                  </p>
                ))}
              </div>
            );
          })}

          <p className="flights-footnote tabular">{deck.flightsFootnote}</p>
        </div>
      </div>
    </article>
  );
};
