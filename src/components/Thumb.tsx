import { X } from 'lucide-react';
import React, { useLayoutEffect, useRef, useState } from 'react';
import { photoUrl, thumbUrl } from '../data/format';
import { PHOTO_CREDITS } from '../data/photoCredits';

/** One photo, full screen. Escape, the X or a click anywhere closes it. */
const FullPhoto: React.FC<{ id: string; label: string; onClose: () => void }> = ({ id, label, onClose }) => {
  const dialog = useRef<HTMLDialogElement>(null);
  const credit = PHOTO_CREDITS[id];

  useLayoutEffect(() => dialog.current?.showModal(), []);

  return (
    <dialog
      ref={dialog}
      className="photo-full"
      aria-label={label}
      onClose={onClose}
      onClick={(e) => {
        if ((e.target as Element).closest('a')) return;
        dialog.current?.close(); // puts focus back on the thumbnail
        onClose();
      }}
    >
      <button type="button" className="photo-close" aria-label="Close photo">
        <X size={22} aria-hidden="true" />
      </button>
      {/* The thumbnail shows until the large file arrives */}
      <img src={photoUrl(id)} alt={label} style={{ backgroundImage: `url("${thumbUrl(id)}")` }} />
      <div className="photo-caption">
        <strong>{label}</strong>
        <span>
          Photo:{' '}
          <a href={credit.source} target="_blank" rel="noreferrer">
            {credit.author}
          </a>
          , {credit.licence}
        </span>
      </div>
    </dialog>
  );
};

/** Small photo that opens full screen. Authors are also listed at the foot of the schedule. */
export const Thumb: React.FC<{ id: string; label: string }> = ({ id, label }) => {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="thumb" aria-label={`Open photo: ${label}`} onClick={() => setOpen(true)}>
        <img src={thumbUrl(id)} alt="" loading="lazy" decoding="async" />
      </button>
      {open && <FullPhoto id={id} label={label} onClose={() => setOpen(false)} />}
    </>
  );
};

export const PhotoCredits: React.FC = () => (
  <details className="credits">
    <summary>Photo credits</summary>
    <ul>
      {Object.entries(PHOTO_CREDITS).map(([id, c]) => (
        <li key={id}>
          <a href={c.source} target="_blank" rel="noreferrer">
            {c.title}
          </a>{' '}
          by {c.author},{' '}
          {c.licenceUrl ? (
            <a href={c.licenceUrl} target="_blank" rel="noreferrer">
              {c.licence}
            </a>
          ) : (
            c.licence
          )}
        </li>
      ))}
    </ul>
    <p>Resized and cropped to fit.</p>
  </details>
);
