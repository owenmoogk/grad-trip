import type { CostKind, CrewMode, SlideDefinition, Tier } from './types';

function withBase(path: string): string {
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${path}`;
}

export const photoUrl = (id: string) => withBase(`images/photos/${id}.webp`);
export const thumbUrl = (id: string) => withBase(`images/thumbs/${id}.webp`);
export const assetUrl = (path: string) => withBase(path.replace(/^\/+/, ''));

export function formatCAD(n: number): string {
  return `CA$${Math.round(n).toLocaleString('en-CA')}`;
}

/** Rooms and shared vans get cheaper or dearer per head when a fifth person joins. */
export function crewFactor(kind: CostKind, crew: CrewMode): number {
  if (crew === '4p') return 1;
  if (kind === 'lodging') return crew === '5p_triple' ? 0.92 : 1.2;
  if (kind === 'shared') return 0.86;
  return 1;
}

export function runningTotal(
  slideIdx: number,
  tier: Tier,
  crew: CrewMode,
  slides: SlideDefinition[],
): number {
  let total = 0;
  for (const slide of slides.slice(0, slideIdx + 1)) {
    for (const c of slide.costs) {
      total += (tier === 'goBig' ? c.goBig : c.comfortable) * crewFactor(c.kind, crew);
    }
  }
  return Math.round(total);
}
