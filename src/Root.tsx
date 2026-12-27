import React, { useCallback, useEffect, useLayoutEffect, useRef, useState } from 'react';
import { formatCAD } from './data/format';
import { trip } from './data/trip';
import { CalendarTab } from './tabs/CalendarTab';
import { CostTab } from './tabs/CostTab';
import { LogisticsTab } from './tabs/LogisticsTab';
import { MapTab } from './tabs/MapTab';
import { OptionsTab } from './tabs/OptionsTab';
import { ScheduleTab } from './tabs/ScheduleTab';
import { WeatherTab } from './tabs/WeatherTab';

const TABS = [
  { id: 'calendar', label: 'Calendar', Page: CalendarTab },
  { id: 'map', label: 'Map', Page: MapTab },
  { id: 'schedule', label: 'Schedule', Page: ScheduleTab },
  { id: 'cost', label: 'Cost', Page: CostTab },
  // Not in the tab bar. Still opens at ?view=options
  { id: 'options', label: 'Options', Page: OptionsTab, hidden: true },
  { id: 'weather', label: 'Weather', Page: WeatherTab },
  { id: 'logistics', label: 'Logistics', Page: LogisticsTab },
] as const;

type TabId = (typeof TABS)[number]['id'];

export interface TabProps {
  /** Opens the schedule at a day (index into SCHEDULE) */
  onOpenDay: (day: number) => void;
}

const readTab = (): TabId => {
  const view = new URLSearchParams(window.location.search).get('view');
  return TABS.find((t) => t.id === view)?.id ?? 'calendar';
};

const plainClick = (e: React.MouseEvent) => e.button === 0 && !e.metaKey && !e.ctrlKey && !e.shiftKey && !e.altKey;

/** One page per tab. The tab is in the address, so each one can be linked to. */
export default function Root() {
  const [tab, setTab] = useState<TabId>(readTab);
  const nav = useRef<HTMLElement>(null);

  useEffect(() => {
    const onPop = () => setTab(readTab());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const active = TABS.find((t) => t.id === tab)!;

  useLayoutEffect(() => {
    document.title = `${active.label} · ${trip.docTitle}`;
    const target = window.location.hash && document.getElementById(window.location.hash.slice(1));
    if (target) target.scrollIntoView();
    else window.scrollTo(0, 0);

    // On a phone the tabs scroll sideways, so keep the current one in sight
    const bar = nav.current;
    const link = bar?.querySelector<HTMLElement>('[aria-current]');
    if (bar && link) bar.scrollLeft = link.offsetLeft - (bar.clientWidth - link.offsetWidth) / 2;
  }, [active]);

  const go = useCallback((id: TabId, hash = '') => {
    window.history.pushState(null, '', `?view=${id}${hash}`);
    setTab(id);
  }, []);

  const onOpenDay = useCallback((day: number) => go('schedule', `#day-${day}`), [go]);

  return (
    <>
      <header className="site-head">
        <div className="site-title">
          <strong>{trip.brandTitle}</strong>
          <span>
            May 6-28 · {trip.routeStops.length} stops · {formatCAD(trip.total)} each
          </span>
        </div>
        <nav className="tabs" aria-label="Sections" ref={nav}>
          {TABS.filter((t) => !('hidden' in t)).map((t) => (
            <a
              key={t.id}
              href={`?view=${t.id}`}
              aria-current={t.id === tab ? 'page' : undefined}
              onClick={(e) => {
                if (!plainClick(e)) return;
                e.preventDefault();
                go(t.id);
                if (t.id === tab) window.scrollTo(0, 0);
              }}
            >
              {t.label}
            </a>
          ))}
        </nav>
      </header>
      <main className="page" key={tab}>
        <active.Page onOpenDay={onOpenDay} />
      </main>
    </>
  );
}
