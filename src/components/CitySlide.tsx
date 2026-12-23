import React, { useEffect, useState } from 'react';
import {
  ArrowUpRight,
  BedDouble,
  Bus,
  ChevronLeft,
  ChevronRight,
  Droplets,
  Maximize2,
  Plane,
  Ship,
  Ticket,
  Train,
  Umbrella,
  Utensils,
} from 'lucide-react';
import { crewFactor, formatCAD, photoUrl, thumbUrl } from '../data/format';
import type { ActivityTag, CrewMode, LegMode, RouteStop, Tier, TripPath } from '../data/types';
import { MiniRouteTrace } from './CartographyMap';
import { PhotoCredit } from './PhotoCredit';

interface Props {
  path: TripPath;
  stops: RouteStop[];
  stop: RouteStop;
  mode: 'do' | 'stay';
  prevMode?: 'do' | 'stay' | null;
  morphDirection?: 1 | -1;
  morphGen?: number;
  activeActivityIdx: number;
  onSelectActivity: (idx: number) => void;
  onExpandPhoto?: (cityKey: string, activityIdx: number) => void;
  tier: Tier;
  crew: CrewMode;
  cardCount: number;
  onOpenKosher: () => void;
}

const LEG_ICON: Record<LegMode, typeof Train> = { rail: Train, flight: Plane, road: Bus, boat: Ship };
const LEG_PHRASE: Record<LegMode, string> = {
  rail: 'by train',
  flight: 'by plane',
  road: 'by van',
  boat: 'by boat',
};

const TAG_LABEL: Record<ActivityTag, string> = {
  big_hike: 'Big hike',
  hike: 'Hike',
  beach: 'Beach & rest',
  hands_on: 'Hands-on',
  thrill: 'Thrill',
  sight: 'Worth seeing',
};

const LegIcon: React.FC<{ mode: LegMode; size: number }> = ({ mode, size }) => {
  const Icon = LEG_ICON[mode];
  return <Icon size={size} className="accent-icon" />;
};

/** Share of May days with some rain, from the monthly average. */
const rainPct = (stop: RouteStop) => Math.round((stop.weather.days / 31) * 100);
const rainKind = (stop: RouteStop) => (stop.weather.rain >= 150 ? 'heavy' : 'light');
const riskClass = (pct: number) => (pct <= 25 ? 'risk-low' : pct <= 42 ? 'risk-mid' : 'risk-high');

const CityDoBody: React.FC<{
  stop: RouteStop;
  tier: Tier;
  activeActivityIdx: number;
  onSelectActivity: (idx: number) => void;
  rainSwapped: Record<string, boolean>;
  onToggleRain: (idx: number) => void;
}> = ({ stop, tier, activeActivityIdx, onSelectActivity, rainSwapped, onToggleRain }) => {
  const t = tier === 'goBig' ? 1 : 0;
  const hopCost = stop.costs.hop[t];
  const pct = rainPct(stop);

  return (
    <div className="city-pane-inner">
      <div className="rail-ribbon stagger-2">
        <div className="rail-ribbon-left">
          <LegIcon mode={stop.arrive.mode} size={17} />
          <span className="rail-stations">{stop.arrive.how}</span>
        </div>
        <div className="rail-ribbon-right tabular">
          <strong>{stop.arrive.duration}</strong>
          {hopCost > 0 && (
            <>
              <span className="sep">·</span>
              <strong>{formatCAD(hopCost)}</strong>
            </>
          )}
          {stop.arrive.note && (
            <>
              <span className="sep">·</span>
              <span className="rail-note">{stop.arrive.note}</span>
            </>
          )}
        </div>
      </div>

      <div className="airy-days-list stagger-3" role="listbox" aria-label={`${stop.name} activities`}>
        {stop.highlights.map((h, idx) => {
          const isSelected = idx === activeActivityIdx;
          const isRainActive = Boolean(h.rainPlan && rainSwapped[`${stop.key}-${idx}`]);
          const shown = isRainActive && h.rainPlan ? h.rainPlan : h;

          return (
            <div
              key={h.day + h.title}
              role="option"
              tabIndex={0}
              aria-selected={isSelected}
              className={`airy-day-row interactive ${isSelected ? 'selected' : ''} ${isRainActive ? 'rain-active' : ''}`}
              onClick={() => onSelectActivity(idx)}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onSelectActivity(idx);
                }
              }}
            >
              <span className="activity-thumb-wrap">
                <img src={thumbUrl(shown.photo)} alt="" className="activity-thumb-img" decoding="async" />
              </span>
              <span className="airy-day-content">
                <span className="airy-day-top">
                  <span className="airy-day-label tabular">
                    {h.day}
                    <span className={`tag-chip tag-${h.tag}`}>{TAG_LABEL[h.tag]}</span>
                  </span>
                  {h.rainPlan && (
                    <button
                      type="button"
                      className={`rain-pill-btn tabular ${riskClass(pct)} ${isRainActive ? 'active' : ''}`}
                      aria-pressed={isRainActive}
                      onClick={(e) => {
                        e.stopPropagation();
                        onSelectActivity(idx);
                        onToggleRain(idx);
                      }}
                      title={
                        isRainActive
                          ? 'Showing the backup plan. Click to switch back.'
                          : `About ${pct}% of May days here see some rain. Click for the backup plan.`
                      }
                    >
                      {isRainActive ? (
                        <>
                          <Umbrella size={11} />
                          <span>Plan B · Back</span>
                        </>
                      ) : (
                        <>
                          <Droplets size={11} />
                          <span>
                            {pct}% {rainKind(stop)} rain
                          </span>
                          <span className="rain-pill-hint">· Plan B</span>
                        </>
                      )}
                    </button>
                  )}
                </span>
                <strong className="airy-day-title">{shown.title}</strong>
                <span className="airy-day-cue">{shown.cue}</span>
              </span>
            </div>
          );
        })}
      </div>

      <div className="airy-ticket-bar stagger-4 tabular">
        <Ticket size={16} className="muted-icon" />
        <span>
          <strong>{formatCAD(stop.costs.activities[t])} for activities</strong>
          {' · '}
          {stop.activityNote}
        </span>
      </div>
    </div>
  );
};

const CityStayBody: React.FC<{
  stop: RouteStop;
  next?: RouteStop;
  tier: Tier;
  crew: CrewMode;
  cardCount: number;
  onOpenKosher: () => void;
}> = ({ stop, next, tier, crew, cardCount, onOpenKosher }) => {
  const isGoBig = tier === 'goBig';
  const active = isGoBig ? stop.stay.goBig : stop.stay.comfortable;
  const alt = isGoBig ? stop.stay.comfortable : stop.stay.goBig;
  const nightly = (rate: number) => formatCAD(rate * crewFactor('lodging', crew));
  const nextCost = next?.costs.hop[isGoBig ? 1 : 0] ?? 0;

  return (
    <div className="city-pane-inner stay-pane">
      <section className="stay-spotlight stagger-2">
        <div className="section-label-row">
          <BedDouble size={18} className="accent-icon" />
          <h2>Stay · {stop.stay.area}</h2>
        </div>
        <div className="stay-hero-line">
          <strong className="stay-hero-name">{active.name}</strong>
          <span className="stay-hero-rate tabular">{nightly(active.rate)} / night</span>
        </div>
        <p className="stay-hero-cue">{active.cue}</p>
        <p className="stay-alt-line tabular">
          {isGoBig ? 'Comfortable' : 'Smart Go Big'}: {alt.name} ({nightly(alt.rate)} / night). Prices are per person.
        </p>
      </section>

      <section className="dining-spotlight stagger-3">
        <div className="section-label-row">
          <Utensils size={18} className="accent-icon" />
          <h2>What to eat</h2>
        </div>
        <ul className="eat-list">
          {stop.eats.map((e) => (
            <li key={e.dish}>
              <strong>{e.dish}</strong>
              <span>{e.where}</span>
              {e.swap && (
                <em>
                  <b>Kosher note:</b> {e.swap}
                </em>
              )}
            </li>
          ))}
        </ul>
        {stop.kosher && (
          <p className="airy-chabad">
            <strong>Strictly kosher:</strong> {stop.kosher}
          </p>
        )}
        <button type="button" className="inline-text-action large-action" onClick={onOpenKosher}>
          {cardCount > 1 ? 'Open the dietary cards (K)' : 'Open the dietary card (K)'} <ArrowUpRight size={16} />
        </button>
      </section>

      {next ? (
        <div className="next-leg-strip stagger-4 tabular">
          <span className="next-leg-left">
            <LegIcon mode={next.arrive.mode} size={16} />
            <span>
              Next stop: <strong>{next.name}</strong> {LEG_PHRASE[next.arrive.mode]}
            </span>
          </span>
          <span className="next-leg-right">
            <strong>{next.arrive.duration}</strong>
            {nextCost > 0 && (
              <>
                {' · '}
                <strong>{formatCAD(nextCost)}</strong>
              </>
            )}
          </span>
        </div>
      ) : (
        stop.departure && (
          <div className="next-leg-strip stagger-4">
            <span className="next-leg-left">
              <Plane size={16} className="accent-icon" />
              <span>{stop.departure}</span>
            </span>
          </div>
        )
      )}
    </div>
  );
};

export const CitySlide: React.FC<Props> = ({
  path,
  stops,
  stop,
  mode,
  prevMode = null,
  morphDirection = 1,
  morphGen = 0,
  activeActivityIdx,
  onSelectActivity,
  onExpandPhoto,
  tier,
  crew,
  cardCount,
  onOpenKosher,
}) => {
  const safeIdx = Math.max(0, Math.min(stop.highlights.length - 1, activeActivityIdx));
  const activeHighlight = stop.highlights[safeIdx];

  const [rainSwapped, setRainSwapped] = useState<Record<string, boolean>>({});
  const toggleRain = (idx: number) => {
    const key = `${stop.key}-${idx}`;
    setRainSwapped((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  const backup =
    mode === 'do' && rainSwapped[`${stop.key}-${safeIdx}`] ? activeHighlight.rainPlan : undefined;
  const shownPhoto = mode === 'stay' ? stop.photo : (backup ?? activeHighlight).photo;
  const caption = mode === 'stay' ? stop.photoCaption : backup ? `Plan B: ${backup.title}` : activeHighlight.caption;
  const targetSrc = photoUrl(shownPhoto);

  const [displayedSrc, setDisplayedSrc] = useState(targetSrc);
  const [previousSrc, setPreviousSrc] = useState<string | null>(null);

  useEffect(() => {
    if (targetSrc === displayedSrc) return;
    setPreviousSrc(displayedSrc);
    setDisplayedSrc(targetSrc);
    const t = window.setTimeout(() => setPreviousSrc(null), 460);
    return () => window.clearTimeout(t);
  }, [targetSrc, displayedSrc]);

  const stepActivity = (delta: number) => {
    const count = stop.highlights.length;
    onSelectActivity((safeIdx + delta + count) % count);
  };

  return (
    <article className={`slide-canvas city-layout theme-dark`}>
      <figure className="city-photo-column stagger-photo">
        <div className="city-photo-frame">
          {previousSrc && (
            <img
              src={previousSrc}
              alt=""
              aria-hidden="true"
              className="city-photo-img photo-underlay"
            />
          )}
          <img
            key={displayedSrc}
            src={displayedSrc}
            alt={`${stop.name}: ${caption}`}
            className={`city-photo-img photo-active ${previousSrc ? 'crossfade-in' : ''} ${mode === 'stay' ? 'is-stay-zoom' : ''} ${mode === 'do' ? 'is-clickable' : ''}`}
            onClick={mode === 'do' ? () => onExpandPhoto?.(stop.key, safeIdx) : undefined}
            fetchPriority="high"
            decoding="async"
          />
          <div className="city-photo-scrim" aria-hidden="true" />

          {backup && (
            <button
              type="button"
              className="photo-rain-badge"
              onClick={() => toggleRain(safeIdx)}
              title="Click to switch back to main plan"
            >
              <Umbrella size={13} />
              <span>Rain Plan B · back to main plan</span>
            </button>
          )}

          {mode === 'do' && onExpandPhoto && (
            <button
              type="button"
              className="photo-expand-btn"
              onClick={() => onExpandPhoto(stop.key, safeIdx)}
              aria-label={`Expand photo: ${activeHighlight.title}`}
              title="Expand full-screen photo (P)"
            >
              <Maximize2 size={15} />
            </button>
          )}

          <div className="city-photo-footer">
            <figcaption className="city-photo-caption">
              {caption}
              <PhotoCredit id={shownPhoto} />
            </figcaption>
            {mode === 'do' && (
              <div className="photo-pager" title="Press Right Arrow or Up/Down to browse activities">
                <button
                  type="button"
                  className="photo-pager-btn"
                  onClick={() => stepActivity(-1)}
                  aria-label="Previous activity photo"
                >
                  <ChevronLeft size={15} />
                </button>
                <span className="photo-pager-count tabular">
                  {safeIdx + 1} / {stop.highlights.length} · ←→
                </span>
                <button
                  type="button"
                  className="photo-pager-btn"
                  onClick={() => stepActivity(1)}
                  aria-label="Next activity photo"
                >
                  <ChevronRight size={15} />
                </button>
              </div>
            )}
          </div>
        </div>
      </figure>

      <div className="city-editorial-column">
        <header className="city-header stagger-1">
          <div className="city-heading-block">
            <h1 className="slide-h1 city-h1">
              {stop.name}
              <span className="city-zh-inline" lang={stop.lang}>
                {stop.local}
              </span>
            </h1>
            <p className="city-subline">
              Stop {stop.stopNumber} of {stops.length} · {stop.dates} · {stop.nights}{' '}
              {stop.nights === 1 ? 'night' : 'nights'} ·{' '}
              {mode === 'do' ? 'What we do' : 'Stay & food'}
            </p>
            <p className="city-lead">{stop.tagline}</p>
          </div>
          <MiniRouteTrace path={path} stops={stops} index={stop.index} />
        </header>

        <div className="city-morph-stage">
          {prevMode && (
            <div
              key={`city-exit-${prevMode}-${morphGen}`}
              className={`city-morph-pane exiting ${morphDirection === 1 ? 'dir-forward' : 'dir-backward'}`}
              aria-hidden="true"
            >
              {prevMode === 'do' ? (
                <CityDoBody
                  stop={stop}
                  tier={tier}
                  activeActivityIdx={safeIdx}
                  onSelectActivity={onSelectActivity}
                  rainSwapped={rainSwapped}
                  onToggleRain={toggleRain}
                />
              ) : (
                <CityStayBody
                  stop={stop}
                  next={stops[stop.index + 1]}
                  tier={tier}
                  crew={crew}
                  cardCount={cardCount}
                  onOpenKosher={onOpenKosher}
                />
              )}
            </div>
          )}

          <div
            key={`city-enter-${mode}-${morphGen}`}
            className={`city-morph-pane ${prevMode ? 'entering' : 'settled'} ${morphDirection === 1 ? 'dir-forward' : 'dir-backward'}`}
          >
            {mode === 'do' ? (
              <CityDoBody
                stop={stop}
                tier={tier}
                activeActivityIdx={safeIdx}
                onSelectActivity={onSelectActivity}
                rainSwapped={rainSwapped}
                onToggleRain={toggleRain}
              />
            ) : (
              <CityStayBody
                  stop={stop}
                  next={stops[stop.index + 1]}
                  tier={tier}
                  crew={crew}
                  cardCount={cardCount}
                  onOpenKosher={onOpenKosher}
                />
            )}
          </div>
        </div>
      </div>
    </article>
  );
};
