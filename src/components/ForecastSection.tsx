/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { DailyForecast, getWeatherDetails } from '../types';
import WeatherIcon from './WeatherIcon';
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
  Legend,
} from 'recharts';

interface ForecastSectionProps {
  forecasts: DailyForecast[];
}

export default function ForecastSection({ forecasts }: ForecastSectionProps) {
  const [activeTab, setActiveTab] = useState<'cards' | 'chart'>('cards');

  // Format date helper (e.g. "Wednesday, Jul 15")
  const formatDateFull = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'long', month: 'short', day: 'numeric' });
  };

  // Format date helper short (e.g. "Wed, Jul 15")
  const formatDateShort = (dateStr: string) => {
    const d = new Date(dateStr);
    return d.toLocaleDateString('en-US', { weekday: 'short', month: 'short', day: 'numeric' });
  };

  // Prepare data for Recharts
  const chartData = forecasts.map((item) => {
    const d = new Date(item.date);
    const dayLabel = d.toLocaleDateString('en-US', { weekday: 'short' });
    return {
      name: dayLabel,
      dateLabel: d.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      Max: Math.round(item.tempMax),
      Min: Math.round(item.tempMin),
    };
  });

  return (
    <div className="bg-white rounded-[24px] p-6 md:p-8 border border-slate-100 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.04)] flex flex-col gap-6" id="forecast-section">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-slate-100 pb-5">
        <div>
          <span className="text-blue-600 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
            <WeatherIcon name="Calendar" size={13} className="text-blue-500" />
            7-Day Outlook
          </span>
          <h3 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">Weather Intelligence Forecast</h3>
        </div>

        {/* View Switcher */}
        <div className="bg-slate-100/80 p-1 rounded-xl flex self-start sm:self-auto shadow-2xs">
          <button
            type="button"
            onClick={() => setActiveTab('cards')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all ${
              activeTab === 'cards'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            id="forecast-tab-cards"
          >
            Grid Cards
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('chart')}
            className={`px-4 py-2 text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 ${
              activeTab === 'chart'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
            id="forecast-tab-chart"
          >
            <WeatherIcon name="TrendingUp" size={13} className="text-blue-500" />
            Trend Chart
          </button>
        </div>
      </div>

      {activeTab === 'cards' ? (
        <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-7 gap-4" id="forecast-cards-grid">
          {forecasts.map((forecast, index) => {
            const { condition, iconName, bgColorClass, textColorClass } = getWeatherDetails(forecast.weatherCode);
            const isToday = index === 0;

            return (
              <div
                key={forecast.date}
                className={`flex flex-col items-center justify-between p-5 rounded-2xl border transition-all hover:-translate-y-0.5 shadow-3xs ${
                  isToday
                    ? 'border-blue-500 bg-blue-50/10'
                    : 'bg-white border-slate-100 hover:border-slate-200'
                }`}
                id={`forecast-card-${index}`}
              >
                <div className="text-center">
                  <p className={`text-xs font-bold uppercase tracking-wider ${isToday ? 'text-blue-600' : 'text-slate-400'}`} id={`forecast-date-${index}`}>
                    {isToday ? 'Today' : formatDateShort(forecast.date).split(',')[0]}
                  </p>
                  <p className="text-[10px] text-slate-400 font-bold mt-0.5">
                    {formatDateShort(forecast.date).split(',')[1]}
                  </p>
                </div>

                <div className="my-5 flex flex-col items-center justify-center">
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center mb-2 bg-slate-50 border border-slate-100/50 shadow-3xs ${isToday ? 'bg-blue-50 border-blue-100' : ''}`}>
                    <WeatherIcon name={iconName} size={22} className={textColorClass} />
                  </div>
                  <p className="text-xs font-bold text-slate-700 text-center line-clamp-1 mt-1">
                    {condition}
                  </p>
                </div>

                <div className="flex items-center justify-center gap-3 w-full border-t border-slate-100 pt-3 text-sm font-semibold">
                  <span className="text-slate-800 font-extrabold">{Math.round(forecast.tempMax)}°</span>
                  <span className="text-slate-400 font-medium">{Math.round(forecast.tempMin)}°</span>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        <div className="h-80 w-full bg-slate-50/50 border border-slate-100/50 rounded-2xl p-4" id="forecast-chart-container">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="colorMax" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#f43f5e" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorMin" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#0ea5e9" stopOpacity={0.2} />
                  <stop offset="95%" stopColor="#0ea5e9" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f1f5f9" />
              <XAxis
                dataKey="name"
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11, fontWeight: 600 }}
              />
              <YAxis
                axisLine={false}
                tickLine={false}
                tick={{ fill: '#64748b', fontSize: 11, fontWeight: 500 }}
                unit="°"
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: '#0f172a',
                  border: 'none',
                  borderRadius: '12px',
                  color: '#fff',
                }}
                labelFormatter={(value, items) => {
                  if (items && items[0]) {
                    return `${value} (${items[0].payload.dateLabel})`;
                  }
                  return value;
                }}
              />
              <Legend verticalAlign="top" height={36} iconType="circle" />
              <Area
                type="monotone"
                dataKey="Max"
                stroke="#f43f5e"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorMax)"
                name="Max Temp (°C)"
                activeDot={{ r: 6 }}
              />
              <Area
                type="monotone"
                dataKey="Min"
                stroke="#0ea5e9"
                strokeWidth={3}
                fillOpacity={1}
                fill="url(#colorMin)"
                name="Min Temp (°C)"
                activeDot={{ r: 6 }}
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
