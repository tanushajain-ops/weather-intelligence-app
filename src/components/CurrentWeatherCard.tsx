/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CurrentWeather, CityCoords, getWeatherDetails } from '../types';
import WeatherIcon from './WeatherIcon';

interface CurrentWeatherCardProps {
  current: CurrentWeather;
  city: CityCoords;
}

export default function CurrentWeatherCard({ current, city }: CurrentWeatherCardProps) {
  const { condition, iconName, bgColorClass, textColorClass } = getWeatherDetails(current.weatherCode);

  // Formatted current local date-time
  const formattedTime = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const formattedDate = new Date().toLocaleDateString([], { weekday: 'long', month: 'short', day: 'numeric' });

  return (
    <div
      className="bg-white text-slate-900 rounded-[24px] p-8 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.04)] relative overflow-hidden flex flex-col justify-between h-full border border-slate-100"
      id="current-weather-card"
    >
      {/* Decorative circle matching geometric theme */}
      <div className="absolute -top-12 -right-12 w-48 h-48 bg-blue-500/5 rounded-full pointer-events-none" />

      {/* Card Header Info */}
      <div className="relative z-10 flex justify-between items-start">
        <div>
          <div className="flex items-center gap-1.5 text-blue-600 text-[11px] font-bold tracking-wider uppercase mb-2">
            <span className="flex h-2 w-2 relative">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-500"></span>
            </span>
            Live Intelligence
          </div>
          <h2 className="text-3xl md:text-4xl font-extrabold tracking-tight text-slate-800 flex items-baseline gap-1" id="current-city-title">
            {city.name}
            {city.country && <span className="text-sm font-medium text-slate-400">, {city.country}</span>}
          </h2>
          <p className="text-slate-400 text-xs md:text-sm font-semibold mt-1">
            {city.admin1 && `${city.admin1} • `}{formattedDate} at {formattedTime}
          </p>
        </div>

        <div className={`px-3 py-1.5 rounded-full border text-xs font-semibold ${bgColorClass} ${textColorClass} flex items-center gap-1.5 shadow-2xs`} id="current-condition-badge">
          <WeatherIcon name={iconName} size={14} className="animate-pulse" />
          {condition}
        </div>
      </div>

      {/* Main Temperature Displays - Elegant Lightweight font as in design */}
      <div className="relative z-10 my-8 flex items-center justify-between">
        <div className="flex items-baseline">
          <span className="text-7xl md:text-[110px] font-extralight tracking-tighter text-slate-900 leading-none" id="current-temp-value">
            {Math.round(current.temperature)}
          </span>
          <span className="text-3xl md:text-4xl font-light text-slate-400 self-start mt-2">°C</span>
        </div>

        <div className="flex flex-col items-end">
          <div className="p-4 bg-slate-50 rounded-full shadow-2xs border border-slate-100 flex items-center justify-center">
            <WeatherIcon name={iconName} size={56} className="text-amber-500 drop-shadow-xs animate-bounce-slow" />
          </div>
          <span className="text-sm font-bold text-slate-500 mt-2">{condition}</span>
        </div>
      </div>

      {/* Weather Metrics Grid - Stylized as stat-boxes in Geometric Balance */}
      <div className="relative z-10 grid grid-cols-3 gap-4 border-t border-slate-100 pt-6" id="current-metrics-grid">
        <div className="flex flex-col p-4 rounded-xl bg-slate-50/50 border border-slate-100/60 shadow-3xs hover:bg-slate-50 transition-colors">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Real Feel</span>
          <span className="text-lg font-bold text-slate-800">{Math.round(current.apparentTemperature)}°C</span>
        </div>

        <div className="flex flex-col p-4 rounded-xl bg-slate-50/50 border border-slate-100/60 shadow-3xs hover:bg-slate-50 transition-colors">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Humidity</span>
          <span className="text-lg font-bold text-slate-800">{current.relativeHumidity}%</span>
        </div>

        <div className="flex flex-col p-4 rounded-xl bg-slate-50/50 border border-slate-100/60 shadow-3xs hover:bg-slate-50 transition-colors">
          <span className="text-[10px] uppercase font-bold text-slate-400 tracking-wider mb-1">Wind</span>
          <span className="text-lg font-bold text-slate-800">{current.windSpeed} km/h</span>
        </div>
      </div>
    </div>
  );
}

