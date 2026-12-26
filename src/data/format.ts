import type { SlideDefinition, Tier } from './types';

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

export function runningTotal(
  slideIdx: number,
  tier: Tier,
  slides: SlideDefinition[],
): number {
  let total = 0;
  for (const slide of slides.slice(0, slideIdx + 1)) {
    for (const c of slide.costs) {
      total += tier === 'goBig' ? c.goBig : c.comfortable;
    }
  }
  return Math.round(total);
}
