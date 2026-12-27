import React from 'react';
import { MapPin } from 'lucide-react';
import { PageHead } from '../components/PageHead';
import { PhotoCredits, Thumb } from '../components/Thumb';
import { ROOM_BACKUPS } from '../data/bookings';
import { formatCAD, formatDay } from '../data/format';
import { SCHEDULE } from '../data/schedule';
import type { RowStatus, ScheduleNight, ScheduleRow } from '../data/scheduleTypes';
import { trip } from '../data/trip';

const STATUS: Record<RowStatus, string> = {
  book: 'Book ahead',
  confirm: 'Needs research',
  walkin: 'Walk in',
  tbd: 'To be decided',
};

const roomLinks = new Map(trip.rooms.map((r) => [r.name, r]));

const Out: React.FC<{ href?: string; children: React.ReactNode }> = ({ href, children }) =>
  href ? (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  ) : (
    <>{children}</>
  );

const Row: React.FC<{ row: ScheduleRow }> = ({ row }) => (
  <li className="sched-row">
    <div className="sched-time tabular">
      {row.start ?? 'Time open'}
      {row.end && <span> to {row.end}</span>}
    </div>
    <div className="sched-what">
      <h3>
        <Out href={row.link}>{row.what}</Out>
        {row.optional && <span className="optional">Optional</span>}
      </h3>
      {row.note && <p>{row.note}</p>}
      {row.order && (
        <>
          <p>
            <strong>Regular:</strong> {row.order.regular}
          </p>
          <p>
            <strong>Kosher:</strong> {row.order.kosher}
          </p>
        </>
      )}
      {row.planB && (
        <div className="plan-b">
          {row.planB.photo && <Thumb id={row.planB.photo} label={`Plan B: ${row.what}`} />}
          <p>
            <strong>Plan B. {row.planB.when}:</strong> {row.planB.plan}
          </p>
        </div>
      )}
    </div>
    <div className="sched-where">
      {row.map ? (
        <a href={row.map} target="_blank" rel="noreferrer">
          <MapPin size={13} aria-label="Open in Google Maps:" />
          {row.where}
        </a>
      ) : (
        row.where
      )}
    </div>
    <div className={`sched-status s-${row.status}`}>{STATUS[row.status]}</div>
    <div className="sched-cost tabular">
      {row.cost !== undefined && formatCAD(row.cost)}
      {row.local && <span>{row.local}</span>}
    </div>
    {row.photo && (
      <div className="sched-pic">
        <Thumb id={row.photo} label={row.what} />
      </div>
    )}
  </li>
);

const Night: React.FC<{ night: ScheduleNight; firstNight: boolean }> = ({ night, firstNight }) => {
  const room = roomLinks.get(night.place);
  const backup = firstNight ? ROOM_BACKUPS[night.place] : undefined;
  return (
    <li className="sched-row sched-night">
      <div className="sched-time">Night</div>
      <div className="sched-what">
        <h3>
          <Out href={room?.url}>{night.place}</Out>
        </h3>
        {night.beds && <p>{night.beds}</p>}
        {firstNight && room && (
          <p>
            {room.rating && `Rated ${room.rating}. `}
            {room.cue}
          </p>
        )}
        {backup && (
          <div className="plan-b">
            <p>
              <strong>Plan B. If it is full:</strong> <Out href={backup.url}>{backup.name}</Out>. {backup.note}
            </p>
          </div>
        )}
      </div>
      <div className="sched-where">{night.area}</div>
      <div className={`sched-status s-${night.status}`}>{night.status && STATUS[night.status]}</div>
      <div className="sched-cost tabular">
        {night.cost !== undefined && (night.cost ? formatCAD(night.cost) : 'In the tour')}
      </div>
    </li>
  );
};

export const ScheduleTab: React.FC = () => (
  <>
    <PageHead title="Day by day">
      Nothing is booked yet, and many times are estimates. Prices are per person and include the room each night. Meals
      and city transit are on the Cost tab. Kosher orders are vegetarian, or fish with fins and scales. Ask for no lard, meat
      broth, oyster sauce or shrimp paste.
    </PageHead>

    <nav className="jump" aria-label="Jump to a stop">
      {trip.routeStops.map((s) => (
        <a key={s.key} className={`c-${s.country}`} href={`#day-${s.firstDay}`}>
          {s.name}
        </a>
      ))}
    </nav>

    {SCHEDULE.map((day, i) => {
      const stop = day.stop ? trip.stopByKey[day.stop] : undefined;
      const spend = day.rows.reduce((sum, r) => sum + (r.cost ?? 0), day.night?.cost ?? 0);
      return (
        <section key={i} id={`day-${i}`} className={`sched-day ${stop ? `c-${stop.country}` : ''}`}>
          <header>
            <h2>
              {formatDay(i, { weekday: 'long' })} <span>{formatDay(i, { month: 'long', day: 'numeric' })}</span>
            </h2>
            <p>
              {i === 0 ? 'Departure' : `Day ${i}`} · <strong>{day.title}</strong>
            </p>
            {spend > 0 && <p className="tabular">{formatCAD(spend)} each</p>}
          </header>
          <ul>
            {day.rows.map((r, n) => (
              <Row key={n} row={r} />
            ))}
            {day.night && (
              <Night night={day.night} firstNight={SCHEDULE[i - 1]?.night?.place !== day.night.place} />
            )}
          </ul>
        </section>
      );
    })}

    <PhotoCredits />
  </>
);
