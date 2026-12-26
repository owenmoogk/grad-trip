import { useCallback, useEffect, useState } from 'react';
import App from './App';
import { SchedulePage } from './components/SchedulePage';

interface View {
  name: 'deck' | 'schedule';
  /** Slide to open the deck on, or stop to scroll the schedule to */
  target?: string;
}

const readView = (): View => ({
  name: new URLSearchParams(window.location.search).get('view') === 'schedule' ? 'schedule' : 'deck',
});

/** The slide deck and the day-by-day schedule. Which trip is showing lives in the URL, so both read the same one. */
export default function Root() {
  const [view, setView] = useState<View>(readView);

  useEffect(() => {
    const onPop = () => setView(readView());
    window.addEventListener('popstate', onPop);
    return () => window.removeEventListener('popstate', onPop);
  }, []);

  const go = useCallback((next: View) => {
    const url = new URL(window.location.href);
    if (next.name === 'schedule') url.searchParams.set('view', 'schedule');
    else url.searchParams.delete('view');
    try {
      window.history.pushState(null, '', url.toString());
    } catch {
      // ignore sandboxed history restrictions
    }
    setView(next);
  }, []);

  return view.name === 'schedule' ? (
    <SchedulePage startStop={view.target} onOpenDeck={(slideId) => go({ name: 'deck', target: slideId })} />
  ) : (
    <App startSlideId={view.target} onOpenSchedule={(stopKey) => go({ name: 'schedule', target: stopKey })} />
  );
}
