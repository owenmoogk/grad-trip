import { TRIP_ORDER } from './trips';
import type { TripPath } from './types';

const DEFAULT_PATH: TripPath = 'indo_china';

export function readInitialPath(): TripPath {
  const p = new URLSearchParams(window.location.search).get('path') ?? window.location.hash.slice(1);
  const normalized = p.toLowerCase().replace(/-/g, '_');
  return TRIP_ORDER.find((t) => t === normalized) ?? DEFAULT_PATH;
}

/** Keep the trip in the URL so a shared link opens the same one. */
export function writePath(path: TripPath) {
  try {
    const url = new URL(window.location.href);
    if (path === DEFAULT_PATH) url.searchParams.delete('path');
    else url.searchParams.set('path', path);
    window.history.replaceState(null, '', url.toString());
  } catch {
    // ignore sandboxed history restrictions
  }
}
