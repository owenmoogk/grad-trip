import React from 'react';
import { PHOTO_CREDITS } from '../data/photoCredits';

/** Most of the photos are CC BY or BY-SA, which require naming the author and linking the licence. */
export const PhotoCredit: React.FC<{ id: string }> = ({ id }) => {
  const credit = PHOTO_CREDITS[id];
  if (!credit) return null;
  return (
    <small className="photo-credit">
      Photo:{' '}
      <a href={credit.source} target="_blank" rel="noreferrer">
        {credit.author}
      </a>
      {', '}
      {credit.licenceUrl ? (
        <a href={credit.licenceUrl} target="_blank" rel="noreferrer">
          {credit.licence}
        </a>
      ) : (
        credit.licence
      )}
    </small>
  );
};
