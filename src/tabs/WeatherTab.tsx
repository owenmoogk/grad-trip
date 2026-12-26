import React from 'react';
import { PageHead } from '../components/PageHead';
import { trip } from '../data/trip';

/** Shared scales, so the bars compare across stops. */
const T_MIN = 5;
const T_MAX = 35;
const RAIN_MAX = 300;
const pct = (t: number) => ((t - T_MIN) / (T_MAX - T_MIN)) * 100;

export const WeatherTab: React.FC = () => (
  <>
    <PageHead title={trip.weatherH1}>{trip.weatherSubtitle}</PageHead>

    <ul className="bands">
      {trip.holidayBand.map((h) => (
        <li key={h.title}>
          <strong>{h.title}</strong>
          <span>{h.sub}</span>
        </li>
      ))}
    </ul>

    <table className="weather">
      <thead>
        <tr>
          <th scope="col">Stop</th>
          <th scope="col">Low to high</th>
          <th scope="col">Rain in May</th>
          <th scope="col">What to expect</th>
        </tr>
      </thead>
      <tbody>
        {trip.routeStops.map(({ key, name, dates, weather: w }) => (
          <tr key={key}>
            <th scope="row">
              {name}
              <span>{dates}</span>
            </th>
            <td className="tabular">
              {w.low} to {w.high}°C
              <div className="meter" aria-hidden="true">
                <i className="temp" style={{ left: `${pct(w.low)}%`, right: `${100 - pct(w.high)}%` }} />
              </div>
            </td>
            <td className="tabular">
              {w.rain} mm, {w.days} days
              <div className="meter" aria-hidden="true">
                <i className="rain" style={{ left: 0, right: `${100 - (w.rain / RAIN_MAX) * 100}%` }} />
              </div>
            </td>
            <td>{w.note}</td>
          </tr>
        ))}
      </tbody>
    </table>
  </>
);
