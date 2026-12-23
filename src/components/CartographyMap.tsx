import React, { useMemo } from 'react';
import { geoGraticule, geoMercator, geoPath } from 'd3-geo';
import type { GeoPermissibleObjects } from 'd3-geo';
import type { FeatureCollection } from 'geojson';
import {
  ASIA_CHINA_GEO,
  ASIA_INDO_GEO,
  ASIA_NEIGHBORS_GEO,
  JAVA_BALI_INSET_GEO,
  MINI_CHINA_GEO,
  MINI_INDO_GEO,
} from '../data/mapGeometries';
import { COUNTRY_COLOR } from '../data/buildDeck';
import type { Country, RouteStop, TripPath } from '../data/types';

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
  };
}

const MAPS: Record<TripPath, MapConfig> = {
  china: {
    bounds: [[94.5, 18.2], [125.5, 42.8]],
    countries: ['china'],
    graticule: 5,
    seas: [
      { text: 'East China Sea', at: [125, 28.6] },
      { text: 'South China Sea', at: [116.5, 19.2] },
    ],
    arrival: { dx: 74, dy: -46, text: 'From Toronto (May 8)', anchor: 'start' },
  },
  indo_china: {
    bounds: [[91, -11.8], [130.5, 43.2]],
    countries: ['china', 'indonesia'],
    graticule: 10,
    seas: [
      { text: 'South China Sea', at: [115, 13] },
      { text: 'Java Sea', at: [110.8, -4.9] },
    ],
    arrival: { dx: -72, dy: 22, text: 'From Toronto (May 8)', anchor: 'end' },
    inset: {
      title: 'East Java and Bali, 10 nights',
      bounds: [[112.15, -9.15], [116.25, -6.85]],
      stops: [0, 1, 2],
      labels: { java: [-4, 20, 'middle'], ubud: [4, -11, 'middle'], nusa: [-9, 13, 'end'] },
    },
  },
  se_asia: {
    bounds: [[92, -11], [122, 25.5]],
    countries: ['vietnam', 'thailand', 'indonesia'],
    graticule: 10,
    seas: [
      { text: 'South China Sea', at: [113.6, 13] },
      { text: 'Java Sea', at: [111, -5] },
    ],
    arrival: { dx: 84, dy: -32, text: 'From Toronto (May 8)', anchor: 'start' },
    bends: { 0: 0.3, 1: 0.3 },
    inset: {
      title: 'Bali and Lombok, 7 nights',
      bounds: [[114.3, -9.05], [116.85, -7.95]],
      stops: [5, 6, 7],
      labels: { rinjani: [-6, 19, 'middle'], giliair: [-9, -9, 'end'], uluwatu: [-10, 14, 'end'] },
    },
  },
};

const LABEL_OFFSETS: Record<string, LabelOffset> = {
  beijing: [14, -4, 'start'],
  xian: [-14, -4, 'end'],
  zhangjiajie: [-14, 2, 'end'],
  yangshuo: [14, 2, 'start'],
  lijiang: [-14, -4, 'end'],
  hongkong: [14, 12, 'start'],
  hanoi: [-14, 8, 'end'],
  hagiang: [-14, -6, 'end'],
  lanha: [14, 10, 'start'],
  hoian: [14, 0, 'start'],
  kanchanaburi: [-14, 0, 'end'],
};

const pick = (geo: FeatureCollection, name: string): FeatureCollection => ({
  type: 'FeatureCollection',
  features: geo.features.filter((f) => f.properties?.name === name),
});

const VIETNAM = pick(ASIA_NEIGHBORS_GEO, 'Vietnam');
const THAILAND = pick(ASIA_NEIGHBORS_GEO, 'Thailand');

const COUNTRY_GEO: Record<Country, { full: FeatureCollection; mini: FeatureCollection }> = {
  china: { full: ASIA_CHINA_GEO, mini: MINI_CHINA_GEO },
  indonesia: { full: ASIA_INDO_GEO, mini: MINI_INDO_GEO },
  vietnam: { full: VIETNAM, mini: VIETNAM },
  thailand: { full: THAILAND, mini: THAILAND },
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
  path: TripPath;
  stops: RouteStop[];
  selectedIndex: number;
  onSelect: (idx: number) => void;
  onJump: (slideId: string) => void;
}

/** Interactive route map (d3-geo + Natural Earth). Each trip is described by MAPS above. */
export const FullRouteMap: React.FC<FullMapProps> = ({ path, stops, selectedIndex, onSelect, onJump }) => {
  const W = 740;
  const H = 540;
  const config = MAPS[path];

  const map = useMemo(() => {
    const proj = geoMercator().fitExtent([[28, 22], [W - 28, H - 22]], multiPoint(config.bounds));
    const draw = geoPath(proj);
    const project = (c: LonLat): LonLat => (proj(c) as LonLat | null) ?? [0, 0];
    const place = (s: RouteStop, to: typeof project) => {
      const [x, y] = to([s.lon, s.lat]);
      return { ...s, x, y };
    };
    const pts = stops.map((s) => place(s, project));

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
        legs: buildLegs(iPts, { 0: -0.18, 1: -0.2 }),
        box: { x: x0 - 6, y: y0 - 6, w: x1 - x0 + 12, h: y1 - y0 + 12 },
      };
    }

    return {
      graticuleD: draw(geoGraticule().step([config.graticule, config.graticule])()) ?? '',
      neighborD: draw(ASIA_NEIGHBORS_GEO) ?? '',
      chinaD: config.countries.includes('china') ? '' : (draw(ASIA_CHINA_GEO) ?? ''),
      countries: config.countries.map((c) => ({ c, d: draw(COUNTRY_GEO[c].full) ?? '' })),
      seas: config.seas.map((s) => ({ text: s.text, at: project(s.at) })),
      pts,
      legs: buildLegs(pts, config.bends),
      inset,
    };
  }, [config, stops]);

  const insetStops = config.inset?.stops ?? [];
  const first = map.pts[0];
  const { arrival } = config;

  const nodeProps = (s: RouteStop) => ({
    className: 'atlas-city-node',
    onClick: () => onSelect(s.index),
    onDoubleClick: () => onJump(s.slideId),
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
            d={`${map.neighborD} ${map.chinaD}`}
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

/** Small route tracker shown on every stop slide. */
export const MiniRouteTrace: React.FC<{ path: TripPath; stops: RouteStop[]; index: number }> = ({
  path,
  stops,
  index,
}) => {
  const W = 176;
  const H = 122;
  const config = MAPS[path];

  const { countries, pts, legs } = useMemo(() => {
    const proj = geoMercator().fitExtent([[10, 8], [W - 10, H - 8]], multiPoint(config.bounds));
    const draw = geoPath(proj);
    const mapped = stops.map((s) => {
      const p = proj([s.lon, s.lat]) ?? [0, 0];
      return { ...s, x: p[0], y: p[1] };
    });
    return {
      countries: config.countries.map((c) => ({ c, d: draw(COUNTRY_GEO[c].mini) ?? '' })),
      pts: mapped,
      legs: buildLegs(mapped, config.bends),
    };
  }, [config, stops]);

  return (
    <div className="mini-route-wrap" aria-hidden="true">
      <svg viewBox={`0 0 ${W} ${H}`} className="mini-route-svg">
        {countries.map(({ c, d }) => (
          <path
            key={c}
            d={d}
            fill={COUNTRY_COLOR[c]}
            fillOpacity="0.14"
            stroke={COUNTRY_COLOR[c]}
            strokeOpacity="0.4"
            strokeWidth="0.7"
          />
        ))}
        <polyline
          fill="none"
          stroke="rgba(245, 246, 243, 0.16)"
          strokeWidth="1"
          strokeDasharray="2 3"
          points={pts.map((p) => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(' ')}
        />
        {legs.slice(0, index).map((leg) => {
          const isActive = leg.toIdx === index;
          return (
            <path
              key={leg.key}
              d={leg.d}
              fill="none"
              stroke={leg.isFlight ? FLIGHT : GROUND}
              strokeWidth={isActive ? 2.5 : 1.6}
              strokeOpacity={isActive ? 1 : 0.6}
              strokeDasharray={leg.isFlight ? '4 3' : undefined}
              strokeLinecap="round"
              pathLength={100}
              className={isActive ? 'mini-route-draw' : undefined}
            />
          );
        })}
        {pts.map((p) => {
          const isCurrent = p.index === index;
          return (
            <g key={p.key}>
              {isCurrent && (
                <circle cx={p.x} cy={p.y} r="8" fill={COUNTRY_COLOR[p.country]} fillOpacity="0.3" className="atlas-pulse" />
              )}
              <circle
                cx={p.x}
                cy={p.y}
                r={isCurrent ? 3.8 : 2.2}
                fill={p.index <= index ? COUNTRY_COLOR[p.country] : 'rgba(245,246,243,0.3)'}
              />
            </g>
          );
        })}
      </svg>
    </div>
  );
};
