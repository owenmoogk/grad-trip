import React, { useState } from 'react';
import type { TabProps } from '../Root';
import { FullRouteMap } from '../components/CartographyMap';
import { PageHead } from '../components/PageHead';
import { formatCAD, photoUrl } from '../data/format';
import { PHOTO_CREDITS } from '../data/photoCredits';
import { trip } from '../data/trip';

export const MapTab: React.FC<TabProps> = ({ onOpenDay }) => {
  const [index, setIndex] = useState(0);
  const stop = trip.routeStops[index];
  const credit = PHOTO_CREDITS[stop.photo];

  return (
    <>
      <PageHead title={trip.routeH1}>{trip.routeSubtitle}</PageHead>
      <div className="map-layout">
        <FullRouteMap stops={trip.routeStops} selectedIndex={index} onSelect={setIndex} />

        <ol className="stop-list">
          {trip.routeStops.map((s) => (
            <li key={s.key}>
              <button
                type="button"
                className={`c-${s.country}`}
                aria-pressed={s.index === index}
                onClick={() => setIndex(s.index)}
              >
                <span className="stop-num tabular">{s.stopNumber}</span>
                <strong>{s.name}</strong>
                <span>{s.dates}</span>
                <span className="tabular">{s.nights === 1 ? '1 night' : `${s.nights} nights`}</span>
              </button>
            </li>
          ))}
        </ol>

        <section className={`stop-detail c-${stop.country}`} aria-live="polite">
          <figure>
            <img src={photoUrl(stop.photo)} alt={stop.photoCaption} />
            <figcaption>
              {stop.photoCaption}. Photo:{' '}
              <a href={credit.source} target="_blank" rel="noreferrer">
                {credit.author}
              </a>
              , {credit.licence}
            </figcaption>
          </figure>
          <div>
            <h2>
              {stop.name} <span>{stop.local}</span>
            </h2>
            <p>{stop.tagline}</p>
            <dl className="facts">
              <div>
                <dt>Getting there</dt>
                <dd>
                  {stop.arrive.how}. {stop.arrive.duration}
                  {stop.arrive.cost ? `, ${formatCAD(stop.arrive.cost)}` : ''}
                  {stop.arrive.note ? ` (${stop.arrive.note})` : ''}
                </dd>
              </div>
              <div>
                <dt>Staying</dt>
                <dd>{stop.stay.places.map((p) => p.name).join(', then ')}</dd>
              </div>
              {stop.highlights.map((h) => (
                <div key={h.title}>
                  <dt>{h.day}</dt>
                  <dd>{h.title}</dd>
                </div>
              ))}
              {stop.departure && (
                <div>
                  <dt>Leaving</dt>
                  <dd>{stop.departure}</dd>
                </div>
              )}
            </dl>
            <button type="button" className="btn" onClick={() => onOpenDay(stop.firstDay)}>
              See {stop.name} in the schedule
            </button>
          </div>
        </section>
      </div>
    </>
  );
};
