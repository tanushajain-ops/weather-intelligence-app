/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { CurrentWeather, DailyForecast, Recommendation } from '../types';
import WeatherIcon from './WeatherIcon';

interface RecommendationsProps {
  current: CurrentWeather;
  daily: DailyForecast[];
}

export default function Recommendations({ current, daily }: RecommendationsProps) {
  // Generate recommendations dynamically based on rules
  const generateRecommendations = (): Recommendation[] => {
    const list: Recommendation[] = [];

    // Check if rain is expected today or tomorrow (codes 51-67, 80-82, 95-99)
    const rainCodes = [51, 53, 55, 56, 57, 61, 63, 65, 66, 67, 80, 81, 82, 95, 96, 99];
    const isRainyNow = rainCodes.includes(current.weatherCode);
    const isRainExpectedSoon = daily.slice(0, 3).some((day) => rainCodes.includes(day.weatherCode));

    if (isRainyNow) {
      list.push({
        id: 'rain-now',
        text: 'It is currently raining. Make sure to carry an umbrella and wear waterproof footwear.',
        type: 'danger',
        icon: 'Umbrella',
      });
    } else if (isRainExpectedSoon) {
      list.push({
        id: 'rain-soon',
        text: 'Rain is expected in the coming days. Keep an umbrella or raincoat handy.',
        type: 'warning',
        icon: 'Umbrella',
      });
    }

    // Sunny/Good outdoor weather rules (code 0, 1, 2)
    const isSunny = [0, 1, 2].includes(current.weatherCode);
    const isPleasantTemp = current.temperature >= 16 && current.temperature <= 28;
    if (isSunny && isPleasantTemp) {
      list.push({
        id: 'outdoor-activities',
        text: 'Weather is pleasant and clear today! Excellent conditions for outdoor activities or a stroll.',
        type: 'success',
        icon: 'ThumbsUp',
      });
    }

    // Cold weather rules (below 15°C)
    if (current.temperature < 15) {
      list.push({
        id: 'dress-warmly',
        text: `It is chilly outside (${Math.round(current.temperature)}°C). Dress warmly in layers and protect yourself from cold winds.`,
        type: 'info',
        icon: 'Thermometer',
      });
    }

    // Hot weather rules (above 32°C)
    const maxForecastTemp = Math.max(...daily.map((d) => d.tempMax));
    if (current.temperature > 32) {
      list.push({
        id: 'stay-hydrated-now',
        text: `Extreme heat advisory! Temperatures are at ${Math.round(current.temperature)}°C. Stay hydrated and avoid prolonged sun exposure.`,
        type: 'danger',
        icon: 'AlertCircle',
      });
    } else if (maxForecastTemp > 32) {
      list.push({
        id: 'stay-hydrated-soon',
        text: `Warm weather ahead! Temperatures will peak near ${Math.round(maxForecastTemp)}°C this week. Keep fresh water nearby.`,
        type: 'warning',
        icon: 'Droplets',
      });
    }

    // Snow rules (71, 73, 75, 77, 85, 86)
    const snowCodes = [71, 73, 75, 77, 85, 86];
    const isSnowyNow = snowCodes.includes(current.weatherCode);
    const isSnowExpectedSoon = daily.slice(0, 3).some((day) => snowCodes.includes(day.weatherCode));
    if (isSnowyNow) {
      list.push({
        id: 'snow-now',
        text: 'Snowfall is occurring. Be extremely careful during travel and watch out for icy patches.',
        type: 'danger',
        icon: 'Snowflake',
      });
    } else if (isSnowExpectedSoon) {
      list.push({
        id: 'snow-soon',
        text: 'Snow is forecast within the next few days. Plan commute times carefully and dress in deep winter wear.',
        type: 'info',
        icon: 'Snowflake',
      });
    }

    // High Wind advisory
    if (current.windSpeed > 30) {
      list.push({
        id: 'high-wind',
        text: `High winds detected at ${current.windSpeed} km/h. Secure loose outdoor objects and exercise driving caution.`,
        type: 'warning',
        icon: 'Wind',
      });
    }

    // Default general advice if list is short
    if (list.length === 0) {
      list.push({
        id: 'general-pleasant',
        text: 'Weather parameters are mild and stable. A wonderful day to go about your plans smoothly!',
        type: 'success',
        icon: 'Sparkles',
      });
    }

    return list;
  };

  const recommendations = generateRecommendations();

  // Get style class based on recommendation alert type
  const getTypeClasses = (type: Recommendation['type']) => {
    switch (type) {
      case 'success':
        return {
          card: 'bg-emerald-50/30 border-l-4 border-l-emerald-500 border-t border-r border-b border-slate-100 text-slate-800',
          badge: 'bg-emerald-100/60 text-emerald-800',
          iconColor: 'text-emerald-600',
        };
      case 'warning':
        return {
          card: 'bg-amber-50/30 border-l-4 border-l-amber-500 border-t border-r border-b border-slate-100 text-slate-800',
          badge: 'bg-amber-100/60 text-amber-800',
          iconColor: 'text-amber-600',
        };
      case 'danger':
        return {
          card: 'bg-rose-50/30 border-l-4 border-l-rose-500 border-t border-r border-b border-slate-100 text-slate-800',
          badge: 'bg-rose-100/60 text-rose-800',
          iconColor: 'text-rose-600',
        };
      case 'info':
      default:
        return {
          card: 'bg-blue-50/30 border-l-4 border-l-blue-500 border-t border-r border-b border-slate-100 text-slate-800',
          badge: 'bg-blue-100/60 text-blue-800',
          iconColor: 'text-blue-600',
        };
    }
  };

  return (
    <div className="bg-white rounded-[24px] p-6 md:p-8 border border-slate-100 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.04)] flex flex-col gap-6" id="recommendations-panel">
      <div>
        <span className="text-blue-600 text-[11px] font-bold uppercase tracking-wider flex items-center gap-1.5 mb-1">
          <WeatherIcon name="Sparkles" size={13} className="text-blue-500 animate-pulse" />
          Smart Planning
        </span>
        <h3 className="text-xl md:text-2xl font-extrabold text-slate-800 tracking-tight">Weather Intelligence Recommendations</h3>
        <p className="text-slate-400 text-xs md:text-sm font-semibold mt-1">
          Automated action items optimized for current conditions and forecast alerts.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4" id="recommendations-list">
        {recommendations.map((rec) => {
          const classes = getTypeClasses(rec.type);
          return (
            <div
              key={rec.id}
              className={`flex items-start gap-4 p-5 rounded-2xl border transition-all hover:translate-x-0.5 shadow-3xs ${classes.card}`}
              id={`rec-item-${rec.id}`}
            >
              <div className={`p-3 rounded-xl shrink-0 ${classes.badge}`}>
                <WeatherIcon name={rec.icon} size={20} className={classes.iconColor} />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold leading-relaxed text-slate-700">{rec.text}</p>
                <span className="inline-block mt-2 text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  Planning Item
                </span>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
