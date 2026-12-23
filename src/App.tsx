import React, { useCallback, useEffect, useRef, useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  LayoutGrid,
  Volume2,
  VolumeX,
  Plane,
  Utensils,
  Camera,
} from 'lucide-react';
import { formatCAD, photoUrl, runningTotal } from './data/format';
import { DECKS, TRIP_ORDER } from './data/trips';
import type { CrewMode, SlideDefinition, Tier, TripPath } from './data/types';
import { CitySlide } from './components/CitySlide';
import {
  CoverSlide,
  FlightsSlide,
  PitchSlide,
  RouteSlide,
  TimingSlide,
} from './components/OverviewSlides';
import {
  BookingClockSlide,
  BudgetSlide,
  DigitalKitSlide,
  KosherSlide,
  SafetySlide,
  TradeoffsWildcardsSlide,
  WeatherSlide,
} from './components/ClosingSlides';
import { PhotoLightbox, FlightsProofModal, KosherCardModal } from './components/Modals';
import { SlideOverviewDrawer } from './components/SlideOverviewDrawer';
import { soundEngine } from './audio/SoundEngine';

const TRANSITION_MS = 520;
const MORPH_MS = 460;

const DEFAULT_PATH: TripPath = 'indo_china';

function readInitialPath(): TripPath {
  const p = new URLSearchParams(window.location.search).get('path') ?? window.location.hash.slice(1);
  const normalized = p.toLowerCase().replace(/-/g, '_');
  return TRIP_ORDER.find((t) => t === normalized) ?? DEFAULT_PATH;
}

export default function App() {
  const [tripPath, setTripPath] = useState<TripPath>(readInitialPath);
  const deck = DECKS[tripPath];
  const slides = deck.slides;

  const [activeIdx, setActiveIdx] = useState(0);
  const [prevIdx, setPrevIdx] = useState<number | null>(null);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [transitionGen, setTransitionGen] = useState(0);

  // Keynote Magic Move state for intra-city transitions (do <-> stay)
  const [cityMorph, setCityMorph] = useState<{
    prevMode: 'do' | 'stay';
    dir: 1 | -1;
    gen: number;
  } | null>(null);
  const [activeActivityIdx, setActiveActivityIdx] = useState(0);

  const [tier, setTier] = useState<Tier>('comfortable');
  const [crew, setCrew] = useState<CrewMode>('4p');
  const [audioOn, setAudioOn] = useState(false);
  const [modal, setModal] = useState<'none' | 'flights' | 'kosher' | 'overview' | 'photos'>('none');
  const [lightboxIdx, setLightboxIdx] = useState(0);
  const [showHotkeys, setShowHotkeys] = useState(false);

  const exitTimerRef = useRef<number | null>(null);
  const morphTimerRef = useRef<number | null>(null);
  const touchStartXRef = useRef<number | null>(null);

  const safeActiveIdx = Math.max(0, Math.min(slides.length - 1, activeIdx));
  const activeSlide = slides[safeActiveIdx];
  const prevSlide = prevIdx !== null && prevIdx < slides.length ? slides[prevIdx] : null;

  // Update browser document title + URL hash cleanly when switching paths
  useEffect(() => {
    document.title = deck.docTitle;
    try {
      const url = new URL(window.location.href);
      if (tripPath === DEFAULT_PATH) url.searchParams.delete('path');
      else url.searchParams.set('path', tripPath);
      window.history.replaceState(null, '', url.toString());
    } catch {
      // ignore sandboxed history restrictions
    }
  }, [tripPath, deck.docTitle]);

  // Switch trips but stay on the equivalent slide, so they can be compared side by side
  const switchPath = useCallback(
    (nextPath: TripPath) => {
      if (nextPath === tripPath) return;
      const nextDeck = DECKS[nextPath];
      const curr = slides[safeActiveIdx];

      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      if (morphTimerRef.current !== null) {
        window.clearTimeout(morphTimerRef.current);
        morphTimerRef.current = null;
      }

      const place = curr.cityKey && deck.stopByKey[curr.cityKey].place;
      const samePlace = place
        ? nextDeck.slides.findIndex(
            (s) => s.kind === curr.kind && s.cityKey && nextDeck.stopByKey[s.cityKey].place === place,
          )
        : -1;
      const fallbackKind = curr.cityKey ? 'route' : curr.kind;
      const mappedIdx =
        samePlace >= 0 ? samePlace : Math.max(0, nextDeck.slides.findIndex((s) => s.kind === fallbackKind));

      setPrevIdx(null);
      setCityMorph(null);
      setActiveActivityIdx(0);
      setTripPath(nextPath);
      setActiveIdx(mappedIdx);
      setTransitionGen((g) => g + 1);
    },
    [tripPath, deck, slides, safeActiveIdx],
  );

  // Smooth ticking CAD running cost
  const targetCost = runningTotal(safeActiveIdx, tier, crew, slides);
  const [displayCost, setDisplayCost] = useState(targetCost);
  const costRef = useRef(targetCost);

  useEffect(() => {
    let raf = 0;
    const step = () => {
      const diff = targetCost - costRef.current;
      if (Math.abs(diff) < 2) {
        costRef.current = targetCost;
        setDisplayCost(targetCost);
        return;
      }
      costRef.current += diff * 0.16;
      setDisplayCost(Math.round(costRef.current));
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [targetCost]);

  // Warm the photos for the slides just ahead, after the current one has had a head start.
  useEffect(() => {
    const timer = window.setTimeout(
      () => {
        const ids = new Set<string>();
        if (safeActiveIdx <= 1) deck.routeStops.forEach((s) => ids.add(s.highlights[s.hero].photo));
        slides.slice(safeActiveIdx, safeActiveIdx + 3).forEach((s) => {
          if (!s.cityKey) return;
          const stop = deck.stopByKey[s.cityKey];
          if (s.kind === 'city_stay') ids.add(stop.photo);
          else stop.highlights.forEach((h) => ids.add(h.photo));
        });
        ids.forEach((id) => {
          const img = new Image();
          img.decoding = 'async';
          img.src = photoUrl(id);
        });
      },
      safeActiveIdx === 0 ? 320 : 80,
    );
    return () => window.clearTimeout(timer);
  }, [safeActiveIdx, slides, deck]);

  // Sync optional ambient Web Audio mood
  useEffect(() => {
    if (audioOn) {
      soundEngine.setMood(activeSlide.audio);
    }
  }, [audioOn, activeSlide.audio]);

  const navigateTo = useCallback(
    (nextIdx: number, targetActivityIdx = 0) => {
      const clamped = Math.max(0, Math.min(slides.length - 1, nextIdx));
      if (clamped === safeActiveIdx) {
        setActiveActivityIdx(targetActivityIdx);
        return;
      }

      const dir: 1 | -1 = clamped > safeActiveIdx ? 1 : -1;
      const fromSlide = slides[safeActiveIdx];
      const toSlide = slides[clamped];

      const isSameCity = Boolean(
        fromSlide.cityKey && toSlide.cityKey && fromSlide.cityKey === toSlide.cityKey,
      );

      if (exitTimerRef.current !== null) {
        window.clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }
      if (morphTimerRef.current !== null) {
        window.clearTimeout(morphTimerRef.current);
        morphTimerRef.current = null;
      }

      if (isSameCity) {
        setPrevIdx(null);
        setActiveIdx(clamped);
        if (toSlide.kind === 'city_do') {
          setActiveActivityIdx(targetActivityIdx);
        }
        setCityMorph((m) => ({
          prevMode: fromSlide.kind === 'city_do' ? 'do' : 'stay',
          dir,
          gen: (m?.gen ?? 0) + 1,
        }));
        morphTimerRef.current = window.setTimeout(() => {
          setCityMorph(null);
          morphTimerRef.current = null;
        }, MORPH_MS);
      } else {
        setCityMorph(null);
        setActiveActivityIdx(targetActivityIdx);
        setDirection(dir);
        setPrevIdx(safeActiveIdx);
        setActiveIdx(clamped);
        setTransitionGen((g) => g + 1);
        exitTimerRef.current = window.setTimeout(() => {
          setPrevIdx(null);
          exitTimerRef.current = null;
        }, TRANSITION_MS);
      }
    },
    [safeActiveIdx, slides],
  );

  // Keynote-style build stepping through activities within each stop
  const goNext = useCallback(() => {
    if (activeSlide.kind === 'city_do' && activeSlide.cityKey && deck.stopByKey[activeSlide.cityKey]) {
      const count = deck.stopByKey[activeSlide.cityKey].highlights.length;
      if (activeActivityIdx < count - 1) {
        setActiveActivityIdx((i) => i + 1);
        return;
      }
    }
    navigateTo(safeActiveIdx + 1, 0);
  }, [safeActiveIdx, activeSlide.kind, activeSlide.cityKey, activeActivityIdx, deck.stopByKey, navigateTo]);

  const goPrev = useCallback(() => {
    if (activeSlide.kind === 'city_do' && activeActivityIdx > 0) {
      setActiveActivityIdx((i) => i - 1);
      return;
    }
    const prevTarget = slides[safeActiveIdx - 1];
    if (prevTarget?.kind === 'city_do' && prevTarget.cityKey && deck.stopByKey[prevTarget.cityKey]) {
      const lastAct = deck.stopByKey[prevTarget.cityKey].highlights.length - 1;
      navigateTo(safeActiveIdx - 1, lastAct);
    } else {
      navigateTo(safeActiveIdx - 1, 0);
    }
  }, [safeActiveIdx, activeSlide.kind, activeActivityIdx, slides, deck.stopByKey, navigateTo]);

  const jumpToSlideId = useCallback(
    (slideId: string, targetActivityIdx = 0) => {
      const found = slides.findIndex((s) => s.id === slideId);
      if (found >= 0) navigateTo(found, targetActivityIdx);
    },
    [slides, navigateTo],
  );

  const openPhotoLightbox = useCallback(
    (cityKey?: string, activityIdx?: number) => {
      const keyToFind = cityKey ?? activeSlide.cityKey;
      if (keyToFind && deck.stopByKey[keyToFind]) {
        const actToFind =
          activityIdx !== undefined
            ? activityIdx
            : activeSlide.kind === 'city_do'
              ? activeActivityIdx
              : deck.stopByKey[keyToFind].hero;
        const found = deck.photos.findIndex(
          (p) => p.cityKey === keyToFind && p.activityIdx === actToFind,
        );
        setLightboxIdx(found >= 0 ? found : 0);
      } else {
        setLightboxIdx(0);
      }
      setModal('photos');
    },
    [activeSlide.cityKey, activeSlide.kind, activeActivityIdx, deck],
  );

  const toggleTier = useCallback(() => {
    setTier((t) => (t === 'goBig' ? 'comfortable' : 'goBig'));
  }, []);

  const cycleCrew = useCallback(() => {
    setCrew((c) => (c === '4p' ? '5p_triple' : c === '5p_triple' ? '5p_3rooms' : '4p'));
  }, []);

  const toggleAudio = useCallback(() => {
    setAudioOn((prev) => {
      const next = !prev;
      if (next) {
        if (!soundEngine.isStarted()) {
          soundEngine.start();
        }
        soundEngine.setMuted(false);
        soundEngine.setMood(activeSlide.audio);
      } else {
        soundEngine.setMuted(true);
      }
      return next;
    });
  }, [activeSlide.audio]);

  // Keyboard shortcuts
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        e.target instanceof HTMLSelectElement
      ) {
        return;
      }

      if (e.key === 'Escape') {
        setModal('none');
        setShowHotkeys(false);
        return;
      }

      if (e.key === 'o' || e.key === 'O') {
        setModal((m) => (m === 'overview' ? 'none' : 'overview'));
        return;
      }
      if (e.key === 'p' || e.key === 'P') {
        if (modal === 'photos') setModal('none');
        else openPhotoLightbox();
        return;
      }
      if (e.key === 'f' || e.key === 'F') {
        setModal((m) => (m === 'flights' ? 'none' : 'flights'));
        return;
      }
      if (e.key === 'k' || e.key === 'K') {
        setModal((m) => (m === 'kosher' ? 'none' : 'kosher'));
        return;
      }

      if (modal !== 'none') return;

      if (e.key === 'r' || e.key === 'R') {
        e.preventDefault();
        switchPath(TRIP_ORDER[(TRIP_ORDER.indexOf(tripPath) + 1) % TRIP_ORDER.length]);
      } else if (e.key === 'ArrowRight' || e.key === ' ' || e.key === 'PageDown') {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'PageUp') {
        e.preventDefault();
        goPrev();
      } else if (
        e.key === 'ArrowDown' &&
        activeSlide.kind === 'city_do' &&
        activeSlide.cityKey &&
        deck.stopByKey[activeSlide.cityKey]
      ) {
        e.preventDefault();
        const count = deck.stopByKey[activeSlide.cityKey].highlights.length;
        setActiveActivityIdx((i) => (i + 1) % count);
      } else if (
        e.key === 'ArrowUp' &&
        activeSlide.kind === 'city_do' &&
        activeSlide.cityKey &&
        deck.stopByKey[activeSlide.cityKey]
      ) {
        e.preventDefault();
        const count = deck.stopByKey[activeSlide.cityKey].highlights.length;
        setActiveActivityIdx((i) => (i - 1 + count) % count);
      } else if (e.key === 'Home') {
        e.preventDefault();
        navigateTo(0);
      } else if (e.key === 'End') {
        e.preventDefault();
        navigateTo(slides.length - 1);
      } else if (e.key === 't' || e.key === 'T') {
        toggleTier();
      } else if (e.key === 'g' || e.key === 'G') {
        cycleCrew();
      } else if (e.key === 'm' || e.key === 'M') {
        toggleAudio();
      } else if (e.key === 'h' || e.key === 'H' || e.key === '?') {
        setShowHotkeys((s) => !s);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [
    modal,
    tripPath,
    switchPath,
    activeSlide.kind,
    activeSlide.cityKey,
    deck.stopByKey,
    slides.length,
    goNext,
    goPrev,
    navigateTo,
    openPhotoLightbox,
    toggleTier,
    cycleCrew,
    toggleAudio,
  ]);

  const renderSlide = (slide: SlideDefinition, isActive: boolean) => {
    switch (slide.kind) {
      case 'cover':
        return (
          <CoverSlide
            deck={deck}
            onSelectPath={switchPath}
            onBegin={goNext}
          />
        );
      case 'pitch':
        return (
          <PitchSlide
            deck={deck}
            onOpenPhoto={(cityKey, actIdx) => openPhotoLightbox(cityKey, actIdx)}
          />
        );
      case 'timing':
        return <TimingSlide deck={deck} />;
      case 'route':
        return <RouteSlide deck={deck} onJumpToSlide={jumpToSlideId} />;
      case 'flights':
        return (
          <FlightsSlide
            deck={deck}
            tier={tier}
            onOpenFlights={() => setModal('flights')}
          />
        );
      case 'city_do':
      case 'city_stay':
        return slide.cityKey && deck.stopByKey[slide.cityKey] ? (
          <CitySlide
            path={tripPath}
            stops={deck.routeStops}
            stop={deck.stopByKey[slide.cityKey]}
            mode={slide.kind === 'city_do' ? 'do' : 'stay'}
            prevMode={isActive ? (cityMorph?.prevMode ?? null) : null}
            morphDirection={cityMorph?.dir ?? 1}
            morphGen={cityMorph?.gen ?? 0}
            activeActivityIdx={isActive ? activeActivityIdx : 0}
            onSelectActivity={setActiveActivityIdx}
            onExpandPhoto={(cityKey, actIdx) => openPhotoLightbox(cityKey, actIdx)}
            tier={tier}
            crew={crew}
            cardCount={deck.dietaryCards.length}
            onOpenKosher={() => setModal('kosher')}
          />
        ) : null;
      case 'kosher':
        return <KosherSlide deck={deck} onOpenKosher={() => setModal('kosher')} />;
      case 'budget':
        return (
          <BudgetSlide
            deck={deck}
            tier={tier}
            crew={crew}
            onTierChange={setTier}
            onCrewChange={setCrew}
            onOpenFlights={() => setModal('flights')}
          />
        );
      case 'weather':
        return <WeatherSlide deck={deck} />;
      case 'clock':
        return <BookingClockSlide deck={deck} />;
      case 'digital_kit':
        return <DigitalKitSlide deck={deck} />;
      case 'safety':
        return <SafetySlide deck={deck} />;
      case 'tradeoffs':
        return <TradeoffsWildcardsSlide deck={deck} tier={tier} crew={crew} />;
      default:
        return null;
    }
  };

  const activeLayerKey = activeSlide.cityKey
    ? `city-${tripPath}-${activeSlide.cityKey}-${transitionGen}`
    : `slide-${tripPath}-${activeSlide.id}-${transitionGen}`;

  const progressPct = (safeActiveIdx / (slides.length - 1)) * 100;
  const crewLabel = crew === '4p' ? '4p' : crew === '5p_triple' ? '5p (+Ben)' : '5p (+Ben · 3rm)';
  const activeCountry = activeSlide.cityKey ? deck.stopByKey[activeSlide.cityKey]?.country : undefined;

  return (
    <div
      className={`deck-shell theme-${activeSlide.theme} ${activeSlide.kind === 'cover' ? 'is-cover' : ''}`}
      onTouchStart={(e) => {
        touchStartXRef.current = e.touches[0].clientX;
      }}
      onTouchEnd={(e) => {
        if (touchStartXRef.current === null || modal !== 'none') return;
        const delta = e.changedTouches[0].clientX - touchStartXRef.current;
        touchStartXRef.current = null;
        if (Math.abs(delta) > 56) {
          if (delta < 0) goNext();
          else goPrev();
        }
      }}
    >
      {/* Top Single-Line Editorial Navigation Bar with trip switcher */}
      <header className="top-bar">
        <div className="top-bar-left">
          <button type="button" className="brand-wordmark" onClick={() => navigateTo(0)}>
            {deck.brandTitle}
          </button>

          <div
            className="path-switcher"
            role="tablist"
            aria-label="Trip itinerary path"
            title="Switch trip (R)"
          >
            {TRIP_ORDER.map((p) => (
              <button
                key={p}
                type="button"
                role="tab"
                aria-selected={p === tripPath}
                className={`path-switch-opt ${p === tripPath ? 'active' : ''}`}
                onClick={() => switchPath(p)}
              >
                {DECKS[p].switchLabel}
              </button>
            ))}
          </div>

          <span className="top-bar-sep" aria-hidden="true">
            /
          </span>
          <span className="top-bar-context">
            {activeSlide.chapter} · {activeSlide.dayLabel}
          </span>
        </div>

        <nav className="top-bar-actions" aria-label="Presentation utilities">
          <button
            type="button"
            className="nav-action-btn"
            onClick={() => openPhotoLightbox()}
            title={`All ${deck.photos.length} trip photos (P)`}
          >
            <Camera size={15} />
            <span>Photos</span>
          </button>
          <button
            type="button"
            className="nav-action-btn"
            onClick={() => setModal('overview')}
            title="Slide overview (O)"
          >
            <LayoutGrid size={15} />
            <span>Overview</span>
          </button>
          <button
            type="button"
            className="nav-action-btn"
            onClick={() => setModal('flights')}
            title="Flight options & pricing (F)"
          >
            <Plane size={15} />
            <span>Flights</span>
          </button>
          <button
            type="button"
            className="nav-action-btn"
            onClick={() => setModal('kosher')}
            title="Dietary cards to show restaurants (K)"
          >
            <Utensils size={15} />
            <span>Dietary card</span>
          </button>
          <button
            type="button"
            className={`nav-action-btn icon-only ${audioOn ? 'active' : ''}`}
            onClick={toggleAudio}
            aria-label={audioOn ? 'Mute ambient audio' : 'Enable ambient audio'}
            title="Toggle ambient audio (M)"
          >
            {audioOn ? <Volume2 size={16} /> : <VolumeX size={16} />}
          </button>
        </nav>
      </header>

      {/* Dual-Layer Choreographed Slide Stage */}
      <main className="slide-stage" aria-live="polite">
        {prevSlide && (
          <div
            key={`exit-${tripPath}-${prevSlide.id}-${transitionGen}`}
            className={`slide-layer exiting ${direction === 1 ? 'dir-forward' : 'dir-backward'}`}
            aria-hidden="true"
          >
            {renderSlide(prevSlide, false)}
          </div>
        )}

        <div
          key={activeLayerKey}
          className={`slide-layer ${transitionGen > 0 && !cityMorph ? 'entering' : 'settled'} ${direction === 1 ? 'dir-forward' : 'dir-backward'}`}
        >
          {renderSlide(activeSlide, true)}
        </div>
      </main>

      {/* Persistent Bottom Journey Rail & Live Cost Dock */}
      <footer className="bottom-dock">
        <div className="dock-nav-group">
          <button
            type="button"
            className="dock-arrow-btn"
            onClick={goPrev}
            disabled={safeActiveIdx === 0}
            aria-label="Previous slide"
          >
            <ChevronLeft size={18} />
          </button>
          <span className="dock-counter tabular">
            {String(safeActiveIdx + 1).padStart(2, '0')} / {slides.length}
          </span>
          <button
            type="button"
            className="dock-arrow-btn"
            onClick={goNext}
            disabled={safeActiveIdx === slides.length - 1}
            aria-label="Next slide"
          >
            <ChevronRight size={18} />
          </button>
        </div>

        {/* Slide timeline */}
        <div className="journey-rail-wrap" role="navigation" aria-label="Slide timeline">
          <div className="journey-rail-track">
            <div className="journey-rail-fill" style={{ width: `${progressPct}%` }} />
          </div>
          <div className="journey-rail-stops">
            {slides.map((s, idx) => {
              const isCurrent = idx === safeActiveIdx;
              const isPast = idx < safeActiveIdx;
              const isPrimaryCity = s.kind === 'city_do';
              const country = s.cityKey ? deck.stopByKey[s.cityKey].country : undefined;
              return (
                <button
                  key={`${tripPath}-${s.id}`}
                  type="button"
                  className={`rail-node ${isCurrent ? 'current' : ''} ${isPast ? 'past' : ''} ${isPrimaryCity ? 'is-city' : ''} ${s.isCompanion ? 'is-companion' : ''} ${country ? `c-${country}` : ''}`}
                  onClick={(e) => {
                    e.currentTarget.blur();
                    navigateTo(idx);
                  }}
                  aria-label={`Slide ${idx + 1}: ${s.navLabel}`}
                  aria-current={isCurrent ? 'step' : undefined}
                  title={`${idx + 1}. ${s.navLabel} (${s.dayLabel})`}
                >
                  <span className="rail-dot" />
                  <span className="rail-node-tip">{s.navLabel}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Live Ticking Running Cost + Tier & Crew Controls */}
        <div className="dock-cost-group">
          <button
            type="button"
            className="dock-control-btn"
            onClick={toggleTier}
            title="Press T to switch between Comfortable and Smart Go Big"
          >
            {tier === 'goBig' ? 'Smart Go Big' : 'Comfortable'}
          </button>
          <button
            type="button"
            className="dock-control-btn crew-btn"
            onClick={cycleCrew}
            title="Press G to cycle 4p, 5p Triple, and 5p 3 Rooms"
          >
            {crewLabel}
          </button>
          <div
            className="dock-running-cost tabular"
            title="Running per-person CAD total through this slide"
          >
            {formatCAD(displayCost)}
          </div>
        </div>
      </footer>

      {/* Subtle Hotkey Sheet (H or ?) */}
      {showHotkeys && (
        <div className="hotkey-sheet" onClick={() => setShowHotkeys(false)}>
          <span>Left / Right / Space: Slides &amp; activities</span>
          <span>R: Next trip</span>
          <span>P: {deck.photos.length} trip photos</span>
          <span>O: Slide overview</span>
          <span>T: Switch tier</span>
          <span>G: Crew size</span>
          <span>F: Flight details</span>
          <span>K: Dietary card(s)</span>
          <span>M: Ambient audio</span>
        </div>
      )}

      {/* Modals & Overview Drawer */}
      {modal === 'photos' && (
        <PhotoLightbox
          photos={deck.photos}
          photoIdx={lightboxIdx}
          onChangeIdx={setLightboxIdx}
          onJumpToActivity={(slideId, actIdx) => {
            setModal('none');
            jumpToSlideId(slideId, actIdx);
          }}
          onClose={() => setModal('none')}
        />
      )}
      {modal === 'overview' && (
        <SlideOverviewDrawer
          deck={deck}
          activeIdx={safeActiveIdx}
          onSelectSlide={(idx) => navigateTo(idx, 0)}
          onClose={() => setModal('none')}
        />
      )}
      {modal === 'flights' && <FlightsProofModal deck={deck} onClose={() => setModal('none')} />}
      {modal === 'kosher' && (
        <KosherCardModal
          langs={deck.dietaryCards}
          country={activeCountry}
          onClose={() => setModal('none')}
        />
      )}
    </div>
  );
}
