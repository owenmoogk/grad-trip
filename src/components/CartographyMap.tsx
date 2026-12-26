import React, { useMemo } from 'react';
import { geoGraticule, geoMercator, geoPath } from 'd3-geo';
import type { GeoPermissibleObjects } from 'd3-geo';
import type { FeatureCollection } from 'geojson';
import {
  ASIA_CHINA_GEO,
  ASIA_INDO_GEO,
  ASIA_NEIGHBORS_GEO,
  JAVA_BALI_INSET_GEO,
} from '../data/mapGeometries';
import { COUNTRY_COLOR } from '../data/buildTrip';
import type { Country, RouteStop } from '../data/types';

type LonLat = [number, number];
type Anchor = 'start' | 'middle' | 'end';
type LabelOffset = [dx: number, dy: number, anchor: Anchor];

interface MapConfig {
  bounds: [LonLat, LonLat];
  countries: Country[];
  graticule: number;
  seas: { text: string; at: LonLat }[];
  /** Where the dashed "from Toronto" line starts, relative to the first stop */
  arrival: { dx: number; dy: number; text: string; anchor: Anchor };
  /** Curve overrides by leg index, for legs that would otherwise overlap */
  bends?: Record<number, number>;
  inset?: {
    title: string;
    bounds: [LonLat, LonLat];
    stops: number[];
    labels: Record<string, LabelOffset>;
    bends: Record<number, number>;
  };
}

const config: MapConfig = {
  bounds: [[91, -11.8], [130.5, 43.2]],
  countries: ['china', 'indonesia'],
  graticule: 10,
  seas: [
    { text: 'South China Sea', at: [115, 13] },
    { text: 'Java Sea', at: [110.8, -4.9] },
  ],
  arrival: { dx: 66, dy: -20, text: 'From Toronto (May 7)', anchor: 'start' },
  inset: {
    title: 'Bali and East Java, 10 nights',
    bounds: [[113.75, -8.98], [116.35, -7.85]],
    stops: [5, 6, 7, 8],
    labels: { nusa: [11, 4, 'start'], ubud: [11, -4, 'start'], ijen: [-11, 4, 'end'], uluwatu: [-11, 6, 'end'] },
    bends: { 0: -0.2, 1: 0.16, 2: 0.16 },
  },
};

const LABEL_OFFSETS: Record<string, LabelOffset> = {
  beijing: [-14, -4, 'end'],
  xian: [-14, -4, 'end'],
  zhangjiajie: [-14, 2, 'end'],
  shenzhen: [-13, 0, 'end'],
  hongkong: [13, 8, 'start'],
};

/** Shenzhen and Hong Kong are 30 km apart, so push their dots off each other on the big map. */
const NUDGE: Record<string, LonLat> = { shenzhen: [-7, -6], hongkong: [7, 6] };

const COUNTRY_GEO: Record<Country, FeatureCollection> = {
  china: ASIA_CHINA_GEO,
  indonesia: ASIA_INDO_GEO,
};

const FLIGHT = '#F0C05A';
const GROUND = '#E85A47';

function multiPoint(coordinates: LonLat[]): GeoPermissibleObjects {
  return { type: 'MultiPoint', coordinates };
}

function curvedLegPath(x1: number, y1: number, x2: number, y2: number, bend = 0.1): string {
  const mx = (x1 + x2) * 0.5 + (y1 - y2) * bend;
  const my = (y1 + y2) * 0.5 + (x2 - x1) * bend;
  return `M ${x1.toFixed(1)} ${y1.toFixed(1)} Q ${mx.toFixed(1)} ${my.toFixed(1)} ${x2.toFixed(1)} ${y2.toFixed(1)}`;
}

function buildLegs(pts: (RouteStop & { x: number; y: number })[], bends: Record<number, number> = {}) {
  return pts.slice(1).map((to, i) => {
    const from = pts[i];
    const isFlight = to.arrive.mode === 'flight';
    const bend = bends[i] ?? (isFlight ? 0.2 : 0.11);
    return {
      key: `${from.key}-${to.key}`,
      d: curvedLegPath(from.x, from.y, to.x, to.y, bend),
      midX: (from.x + to.x) * 0.5 + (from.y - to.y) * bend * 0.5,
      midY: (from.y + to.y) * 0.5 + (to.x - from.x) * bend * 0.5,
      length: Math.hypot(to.x - from.x, to.y - from.y),
      duration: to.arrive.duration,
      isFlight,
      toIdx: i + 1,
    };
  });
}

interface FullMapProps {
  stops: RouteStop[];
  selectedIndex: number;
  onSelect: (idx: number) => void;
}

/** Interactive route map (d3-geo + Natural Earth). The view is described by config above. */
export const FullRouteMap: React.FC<FullMapProps> = ({ stops, selectedIndex, onSelect }) => {
  const W = 740;
  const H = 540;

  const map = useMemo(() => {
    const proj = geoMercator().fitExtent([[28, 22], [W - 28, H - 22]], multiPoint(config.bounds));
    const draw = geoPath(proj);
    const project = (c: LonLat): LonLat => (proj(c) as LonLat | null) ?? [0, 0];
    const place = (s: RouteStop, to: typeof project) => {
      const [x, y] = to([s.lon, s.lat]);
      return { ...s, x, y };
    };
    const pts = stops.map((s) => {
      const p = place(s, project);
      const [dx, dy] = NUDGE[s.key] ?? [0, 0];
      return { ...p, x: p.x + dx, y: p.y + dy };
    });

    let inset = null;
    if (config.inset) {
      const w = 264;
      const h = 152;
      const iProj = geoMercator().fitExtent([[14, 24], [w - 14, h - 12]], multiPoint(config.inset.bounds));
      const iPts = config.inset.stops.map((i) =>
        place(stops[i], (c) => (iProj(c) as LonLat | null) ?? [0, 0]),
      );
      const [[west, south], [east, north]] = config.inset.bounds;
      const [x0, y0] = project([west, north]);
      const [x1, y1] = project([east, south]);
      inset = {
        w,
        h,
        x: W - w - 14,
        y: H - h - 14,
        landD: geoPath(iProj)(JAVA_BALI_INSET_GEO) ?? '',
        pts: iPts,
        legs: buildLegs(iPts, config.inset.bends),
        box: { x: x0 - 6, y: y0 - 6, w: x1 - x0 + 12, h: y1 - y0 + 12 },
      };
    }

    return {
      graticuleD: draw(geoGraticule().step([config.graticule, config.graticule])()) ?? '',
      neighborD: draw(ASIA_NEIGHBORS_GEO) ?? '',
      countries: config.countries.map((c) => ({ c, d: draw(COUNTRY_GEO[c]) ?? '' })),
      seas: config.seas.map((s) => ({ text: s.text, at: project(s.at) })),
      pts,
      legs: buildLegs(pts, config.bends),
      inset,
    };
  }, [stops]);

  const insetStops = config.inset?.stops ?? [];
  const first = map.pts[0];
  const { arrival } = config;

  const nodeProps = (s: RouteStop) => ({
    className: 'atlas-city-node',
    onClick: () => onSelect(s.index),
  });

  return (
    <div className="atlas-map-frame">
      <svg
        viewBox={`0 0 ${W} ${H}`}
        className="atlas-svg"
        role="img"
        aria-label={`Route map: ${stops.map((s) => s.name).join(', ')}`}
      >
        <defs>
          <clipPath id="atlas-main-clip">
            <rect width={W} height={H} rx="12" />
          </clipPath>
          {map.inset && (
            <clipPath id="atlas-inset-clip">
              <rect width={map.inset.w} height={map.inset.h} rx="8" />
            </clipPath>
          )}
          <linearGradient id="atlas-ocean-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#0B141E" />
            <stop offset="100%" stopColor="#0E1926" />
          </linearGradient>
        </defs>

        <g clipPath="url(#atlas-main-clip)">
          <rect width={W} height={H} fill="url(#atlas-ocean-grad)" />
          <path d={map.graticuleD} fill="none" stroke="rgba(245, 246, 243, 0.05)" strokeWidth="0.75" />
          <path
            d={map.neighborD}
            fill="#121E2B"
            stroke="rgba(245, 246, 243, 0.11)"
            strokeWidth="0.65"
          />
          {map.countries.map(({ c, d }) => (
            <path
              key={c}
              d={d}
              fill={COUNTRY_COLOR[c]}
              fillOpacity="0.2"
              stroke={COUNTRY_COLOR[c]}
              strokeOpacity="0.55"
              strokeWidth="0.95"
            />
          ))}

          {map.seas.map((s) => (
            <text key={s.text} x={s.at[0]} y={s.at[1]} textAnchor="middle" className="map-sea-label">
              {s.text}
            </text>
          ))}

          <path
            d={curvedLegPath(
              first.x + arrival.dx,
              first.y + arrival.dy,
              first.x + Math.sign(arrival.dx) * 10,
              first.y + Math.sign(arrival.dy) * 4,
              0.12,
            )}
            fill="none"
            stroke="#5ED4C6"
            strokeWidth="1.6"
            strokeDasharray="4 4"
          />
          <text
            x={first.x + arrival.dx + Math.sign(arrival.dx) * 5}
            y={first.y + arrival.dy + 4}
            textAnchor={arrival.anchor}
            className="map-flight-note map-halo"
          >
            {arrival.text}
          </text>

          {map.legs.map((leg, i) => {
            const isHighlighted = selectedIndex === leg.toIdx;
            const color = leg.isFlight ? FLIGHT : GROUND;
            const inInset = insetStops.includes(i) && insetStops.includes(i + 1);
            const pillW = leg.duration.length * 6 + 16;
            return (
              <g key={leg.key}>
                <path
                  d={leg.d}
                  fill="none"
                  stroke={color}
                  strokeOpacity={isHighlighted ? 1 : 0.72}
                  strokeWidth={isHighlighted ? 3.2 : 2.2}
                  strokeDasharray={leg.isFlight ? '6 4' : undefined}
                  strokeLinecap="round"
                  className="atlas-rail-leg"
                />
                {!inInset && leg.length > 80 && (
                  <g transform={`translate(${leg.midX}, ${leg.midY})`}>
                    <rect
                      x={-pillW / 2}
                      y="-10"
                      width={pillW}
                      height="18"
                      rx="4"
                      fill="#0C1520"
                      stroke={color}
                      strokeOpacity="0.6"
                    />
                    <text y="3" textAnchor="middle" className="map-leg-pill-text" style={{ fill: color }}>
                      {leg.duration}
                    </text>
                  </g>
                )}
              </g>
            );
          })}

          {map.inset && (
            <g fill="none" stroke={COUNTRY_COLOR.indonesia} strokeDasharray="3 3">
              <rect
                x={map.inset.box.x}
                y={map.inset.box.y}
                width={map.inset.box.w}
                height={map.inset.box.h}
                rx="4"
                strokeWidth="1.2"
                opacity="0.82"
              />
              <line
                x1={map.inset.box.x + map.inset.box.w}
                y1={map.inset.box.y + map.inset.box.h / 2}
                x2={map.inset.x}
                y2={map.inset.y + map.inset.h / 2}
                opacity="0.4"
              />
            </g>
          )}

          {map.pts.map((s) => {
            const isSelected = s.index === selectedIndex;
            const color = COUNTRY_COLOR[s.country];
            const [ox, oy, anchor] = LABEL_OFFSETS[s.key] ?? [14, -4, 'start'];
            const inInset = insetStops.includes(s.index);
            return (
              <g
                key={s.key}
                {...nodeProps(s)}
                role="button"
                tabIndex={0}
                aria-label={`Stop ${s.stopNumber}: ${s.name}`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    e.stopPropagation();
                    onSelect(s.index);
                  }
                }}
              >
                {isSelected && (
                  <circle cx={s.x} cy={s.y} r="14" fill={color} fillOpacity="0.25" className="atlas-pulse" />
                )}
                <circle
                  cx={s.x}
                  cy={s.y}
                  r={isSelected ? 8 : 6.5}
                  fill={isSelected ? color : '#1B2B3A'}
                  stroke={isSelected ? '#F5F6F3' : color}
                  strokeWidth="1.6"
                />
                <text
                  x={s.x}
                  y={s.y + 3.2}
                  textAnchor="middle"
                  fill={isSelected ? '#0B131C' : '#FFFFFF'}
                  fontSize="9"
                  fontWeight="700"
                >
                  {s.stopNumber}
                </text>
                {!inInset && (
                  <>
                    <text
                      x={s.x + ox}
                      y={s.y + oy}
                      textAnchor={anchor}
                      className={`map-city-label map-halo ${isSelected ? 'selected' : ''}`}
                    >
                      {s.name}
                    </text>
                    <text x={s.x + ox} y={s.y + oy + 14} textAnchor={anchor} className="map-city-sub map-halo">
                      {s.nights}n · {s.dates}
                    </text>
                  </>
                )}
              </g>
            );
          })}
        </g>

        {map.inset && config.inset && (
          <g transform={`translate(${map.inset.x}, ${map.inset.y})`}>
            <rect
              width={map.inset.w}
              height={map.inset.h}
              rx="8"
              fill="#0B141E"
              stroke={COUNTRY_COLOR.indonesia}
              strokeOpacity="0.45"
            />
            <g clipPath="url(#atlas-inset-clip)">
              <path
                d={map.inset.landD}
                fill={COUNTRY_COLOR.indonesia}
                fillOpacity="0.2"
                stroke={COUNTRY_COLOR.indonesia}
                strokeOpacity="0.52"
                strokeWidth="0.9"
              />
              {map.inset.legs.map((leg) => (
                <path
                  key={leg.key}
                  d={leg.d}
                  fill="none"
                  stroke={leg.isFlight ? FLIGHT : GROUND}
                  strokeWidth="2.1"
                  strokeDasharray={leg.isFlight ? '4 3' : undefined}
                  strokeLinecap="round"
                />
              ))}
              {map.inset.pts.map((s) => {
                const isSelected = s.index === selectedIndex;
                const color = COUNTRY_COLOR[s.country];
                const [ox, oy, anchor] = config.inset!.labels[s.key];
                return (
                  <g key={s.key} {...nodeProps(s)}>
                    <circle
                      cx={s.x}
                      cy={s.y}
                      r={isSelected ? 7 : 6}
                      fill={isSelected ? color : '#1B2B3A'}
                      stroke={isSelected ? '#F5F6F3' : color}
                      strokeWidth="1.4"
                    />
                    <text
                      x={s.x}
                      y={s.y + 2.8}
                      textAnchor="middle"
                      fill={isSelected ? '#0B131C' : '#FFFFFF'}
                      fontSize="8"
                      fontWeight="700"
                    >
                      {s.stopNumber}
                    </text>
                    <text
                      x={s.x + ox}
                      y={s.y + oy}
                      textAnchor={anchor}
                      className={`map-inset-label map-halo ${isSelected ? 'selected' : ''}`}
                    >
                      {s.collageLabel}
                    </text>
                  </g>
                );
              })}
            </g>
            <text x="10" y="16" className="map-inset-title map-halo">
              {config.inset.title}
            </text>
          </g>
        )}
      </svg>
    </div>
  );
};
