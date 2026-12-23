import { buildDeck } from '../buildDeck';
import type { Deck, TripPath } from '../types';
import { CHINA } from './china';
import { INDO_CHINA } from './indoChina';
import { SE_ASIA } from './seAsia';

/** Order of the tabs in the switcher and on the cover. */
export const TRIP_ORDER: TripPath[] = ['indo_china', 'china', 'se_asia'];

export const DECKS: Record<TripPath, Deck> = {
  indo_china: buildDeck(INDO_CHINA),
  china: buildDeck(CHINA),
  se_asia: buildDeck(SE_ASIA),
};
