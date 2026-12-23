import React, { useMemo } from 'react';
import { geoGraticule, geoNaturalEarth1, geoPath } from 'd3-geo';
import { COUNTRY_COLOR } from '../data/buildDeck';
import { WORLD_LAND_GEO } from '../data/mapGeometries';
import type { Country, Deck, TripPath } from '../data/types';

const AIRPORTS = {
  YYZ: { at: [-79.63, 43.68], label: 'Toronto' },
  PEK: { at: [116.41, 39.9], label: 'Beijing' },
  HKG: { at: [114.17, 22.32], label: 'Hong Kong' },
  DPS: { at: [115.17, -8.75], label: 'Bali' },
  HAN: { at: [105.8, 21.2], label: 'Hanoi' },
  BKK: { at: [100.75, 13.7], label: 'Bangkok' },
} as const;
type Code = keyof typeof AIRPORTS;

/** Labels sit left of the dot unless listed here. */
const RIGHT_LABELS: Code[] = ['DPS'];

const FLIGHT_PLAN: Record<
  TripPath,
  { out: Code[]; bridge: Code[]; home: Code[]; labels: Code[]; countries: Country[] }
> = {
  china: { out: ['YYZ', 'PEK'], bridge: [], home: ['HKG', 'YYZ'], labels: ['YYZ', 'PEK', 'HKG'], countries: ['china'] },
  indo_china: {
    out: ['YYZ', 'HKG', 'DPS'],
    bridge: ['DPS', 'PEK'],
    home: ['HKG', 'YYZ'],
    labels: ['YYZ', 'PEK', 'HKG', 'DPS'],
    countries: ['china', 'indonesia'],
  },
  se_asia: {
    out: ['YYZ', 'HKG', 'HAN'],
    bridge: ['HAN', 'BKK', 'DPS'],
    home: ['DPS', 'HKG', 'YYZ'],
    labels: ['YYZ', 'HAN', 'BKK', 'DPS'],
    countries: ['vietnam', 'thailand', 'indonesia'],
  },
};

/** ISO numeric codes used by the Natural Earth features */
const LAND_IDS: Record<Country, string[]> = {
  china: ['156', '344', '446', '158'],
  indonesia: ['360'],
  vietnam: ['704'],
  thailand: ['764'],
};
const CANADA_ID = '124';

export const PolarFlightMap: React.FC<{ deck: Deck }> = ({ deck }) => {
  const W = 540;
  const H = 268;
  const plan = FLIGHT_PLAN[deck.path];

  const map = useMemo(() => {
    const south = plan.countries.includes('indonesia') ? -17 : 14;
    const projection = geoNaturalEarth1()
      .rotate([-165, 0])
      .fitExtent([[14, 12], [W - 14, H - 12]], {
        type: 'MultiPoint',
        coordinates: [[70, south], [115, 77], [-64, 54], [-125, south]],
      });
    const draw = geoPath(projection);

    const highlighted = plan.countries.flatMap((c) => LAND_IDS[c]);
    const land = (keep: (id: string) => boolean) =>
      draw({
        type: 'FeatureCollection',
        features: WORLD_LAND_GEO.features.filter((f) => keep(String(f.properties?.id ?? ''))),
      }) ?? '';
    const project = (code: Code): [number, number] => {
      const [lon, lat] = AIRPORTS[code].at;
      return projection([lon, lat]) ?? [0, 0];
    };
    const greatCircle = (codes: Code[]) =>
      draw({ type: 'LineString', coordinates: codes.map((c) => [...AIRPORTS[c].at]) }) ?? '';
    // Hops inside Asia run nearly on top of the long-haul lines, so bow them out a little.
    const bowed = (codes: Code[]) =>
      codes
        .slice(1)
        .map((to, i) => {
          const [ax, ay] = project(codes[i]);
          const [bx, by] = project(to);
          const side = deck.path === 'se_asia' ? -8 : 26;
          return `M ${ax} ${ay} Q ${(ax + bx) / 2 + side} ${(ay + by) / 2 + 4} ${bx} ${by}`;
        })
        .join(' ');

    return {
      graticule: draw(geoGraticule().step([30, 30])()) ?? '',
      base: land((id) => id !== CANADA_ID && !highlighted.includes(id)),
      canada: land((id) => id === CANADA_ID),
      countries: plan.countries.map((c) => ({ c, d: land((id) => LAND_IDS[c].includes(id)) })),
      out: greatCircle(plan.out),
      bridge: bowed(plan.bridge),
      home: greatCircle(plan.home),
      airports: plan.labels.map((code) => ({ code, at: project(code) })),
    };
  }, [plan, deck.path]);

  return (
    <div className="polar-flight-wrap">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="polar-flight-svg"
        role="img"
        aria-label={deck.flightLegend.map((l) => l.text).join('. ')}
      >
        <defs>
          <clipPath id="polar-clip">
            <rect width={W} height={H} rx="10" />
          </clipPath>
          <linearGradient id="polar-ocean-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0A131D" />
            <stop offset="100%" stopColor="#0F1C2A" />
          </linearGradient>
        </defs>

        <g clipPath="url(#polar-clip)">
          <rect width={W} height={H} fill="url(#polar-ocean-grad)" />
          <path d={map.graticule} fill="none" stroke="rgba(245, 246, 243, 0.055)" strokeWidth="0.7" />
          <path d={map.base} fill="#14212E" stroke="rgba(245, 246, 243, 0.12)" strokeWidth="0.6" />
          <path d={map.canada} fill="#1B2E40" stroke="rgba(245, 246, 243, 0.22)" strokeWidth="0.7" />
          {map.countries.map(({ c, d }) => (
            <path
              key={c}
              d={d}
              fill={COUNTRY_COLOR[c]}
              fillOpacity="0.22"
              stroke={COUNTRY_COLOR[c]}
              strokeOpacity="0.55"
              strokeWidth="0.8"
            />
          ))}
          <text x={W * 0.52} y={H * 0.76} textAnchor="middle" className="map-sea-label">
            Pacific Ocean
          </text>

          <g fill="none" strokeLinecap="round">
            <path d={map.home} stroke="#E85A47" strokeWidth="2.5" pathLength={100} className="flight-arc-draw delay" />
            <path
              d={map.out}
              stroke="#5ED4C6"
              strokeWidth="2.1"
              strokeDasharray="5 4"
              pathLength={100}
              className="flight-arc-draw"
            />
            {map.bridge && (
              <path
                d={map.bridge}
                stroke="#E5B354"
                strokeWidth="2.3"
                strokeDasharray="4 3"
                pathLength={100}
                className="flight-arc-draw delay"
              />
            )}
          </g>

          {map.airports.map(({ code, at: [x, y] }) => {
            const right = RIGHT_LABELS.includes(code);
            return (
              <g key={code}>
                <circle cx={x} cy={y} r="4.8" fill="#F5F6F3" stroke="#0A131D" strokeWidth="1.8" />
                <text
                  x={x + (right ? 9 : -9)}
                  y={y + 4}
                  textAnchor={right ? 'start' : 'end'}
                  className="polar-city-label map-halo"
                >
                  {AIRPORTS[code].label}
                </text>
              </g>
            );
          })}
        </g>
      </svg>

      <div className="polar-legend">
        {deck.flightLegend.map((l) => (
          <span key={l.text}>
            <i className={`leg-swatch ${l.swatch}`} />
            {l.text}
          </span>
        ))}
      </div>
    </div>
  );
};
