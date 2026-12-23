import React from 'react';
import { X } from 'lucide-react';
import { thumbUrl } from '../data/format';
import type { Deck } from '../data/types';

interface Props {
  deck: Deck;
  activeIdx: number;
  onSelectSlide: (idx: number) => void;
  onClose: () => void;
}

export const SlideOverviewDrawer: React.FC<Props> = ({
  deck,
  activeIdx,
  onSelectSlide,
  onClose,
}) => (
  <div className="modal-backdrop overview-backdrop" onClick={onClose}>
    <div
      className="overview-panel"
      onClick={(e) => e.stopPropagation()}
      role="dialog"
      aria-label="Slide overview"
    >
      <div className="modal-head">
        <div>
          <h2>
            {deck.shortLabel} · {deck.slides.length} slides
          </h2>
          <p className="modal-sub">
            Click any slide to jump directly there, or press Escape / O to return.
          </p>
        </div>
        <button type="button" className="icon-btn" onClick={onClose} aria-label="Close overview">
          <X size={18} />
        </button>
      </div>

      <div className="overview-grid">
        {deck.slides.map((s, idx) => {
          const isCurrent = idx === activeIdx;
          const stop = s.cityKey ? deck.stopByKey[s.cityKey] : null;
          const photo =
            s.kind === 'cover'
              ? deck.coverPhoto
              : stop && (s.kind === 'city_do' ? stop.highlights[stop.hero].photo : stop.photo);
          const thumb = photo ? thumbUrl(photo) : undefined;
          return (
            <button
              key={s.id}
              type="button"
              className={`overview-tile ${isCurrent ? 'current' : ''} theme-${s.theme}`}
              onClick={() => {
                onSelectSlide(idx);
                onClose();
              }}
            >
              <div className="overview-thumb">
                {thumb ? (
                  <img src={thumb} alt="" loading="lazy" />
                ) : (
                  <div className="overview-thumb-typo">
                    <span>{s.chapter}</span>
                  </div>
                )}
                <span className="overview-index tabular">{String(idx + 1).padStart(2, '0')}</span>
              </div>
              <div className="overview-meta">
                <strong>{s.navLabel}</strong>
                <span>{s.dayLabel}</span>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  </div>
);
