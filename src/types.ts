/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface CityCoords {
  id: number;
  name: string;
  latitude: number;
  longitude: number;
  country?: string;
  admin1?: string; // State / Region
  timezone?: string;
}

export interface CurrentWeather {
  time: string;
  temperature: number;
  relativeHumidity: number;
  apparentTemperature: number;
  isDay: boolean;
  weatherCode: number;
  windSpeed: number;
}

export interface DailyForecast {
  date: string;
  weatherCode: number;
  tempMax: number;
  tempMin: number;
}

export interface WeatherData {
  city: CityCoords;
  current: CurrentWeather;
  daily: DailyForecast[];
}

export interface Recommendation {
  id: string;
  text: string;
  type: 'info' | 'warning' | 'success' | 'danger';
  icon: string;
}

// Open-Meteo WMO Weather Interpretation Codes (WMO)
export function getWeatherDetails(code: number): {
  condition: string;
  iconName: string;
  bgColorClass: string;
  textColorClass: string;
} {
  switch (code) {
    case 0:
      return {
        condition: 'Clear Sky',
        iconName: 'Sun',
        bgColorClass: 'bg-amber-50 hover:bg-amber-100 border-amber-200',
        textColorClass: 'text-amber-700',
      };
    case 1:
    case 2:
    case 3:
      return {
        condition: code === 1 ? 'Mainly Clear' : code === 2 ? 'Partly Cloudy' : 'Overcast',
        iconName: 'CloudSun',
        bgColorClass: 'bg-sky-50 hover:bg-sky-100 border-sky-200',
        textColorClass: 'text-sky-700',
      };
    case 45:
    case 48:
      return {
        condition: 'Foggy',
        iconName: 'CloudFog',
        bgColorClass: 'bg-slate-50 hover:bg-slate-100 border-slate-200',
        textColorClass: 'text-slate-700',
      };
    case 51:
    case 53:
    case 55:
      return {
        condition: 'Drizzle',
        iconName: 'CloudDrizzle',
        bgColorClass: 'bg-teal-50 hover:bg-teal-100 border-teal-200',
        textColorClass: 'text-teal-700',
      };
    case 56:
    case 57:
      return {
        condition: 'Freezing Drizzle',
        iconName: 'CloudSnow',
        bgColorClass: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200',
        textColorClass: 'text-indigo-700',
      };
    case 61:
    case 63:
    case 65:
      return {
        condition: code === 61 ? 'Light Rain' : code === 63 ? 'Moderate Rain' : 'Heavy Rain',
        iconName: 'CloudRain',
        bgColorClass: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
        textColorClass: 'text-blue-700',
      };
    case 66:
    case 67:
      return {
        condition: 'Freezing Rain',
        iconName: 'CloudSnow',
        bgColorClass: 'bg-indigo-50 hover:bg-indigo-100 border-indigo-200',
        textColorClass: 'text-indigo-700',
      };
    case 71:
    case 73:
    case 75:
      return {
        condition: code === 71 ? 'Light Snow' : code === 73 ? 'Moderate Snow' : 'Heavy Snow',
        iconName: 'Snowflake',
        bgColorClass: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
        textColorClass: 'text-blue-600',
      };
    case 77:
      return {
        condition: 'Snow Grains',
        iconName: 'Snowflake',
        bgColorClass: 'bg-slate-50 hover:bg-slate-100 border-slate-200',
        textColorClass: 'text-slate-600',
      };
    case 80:
    case 81:
    case 82:
      return {
        condition: 'Rain Showers',
        iconName: 'CloudRainWind',
        bgColorClass: 'bg-cyan-50 hover:bg-cyan-100 border-cyan-200',
        textColorClass: 'text-cyan-700',
      };
    case 85:
    case 86:
      return {
        condition: 'Snow Showers',
        iconName: 'Snowflake',
        bgColorClass: 'bg-blue-50 hover:bg-blue-100 border-blue-200',
        textColorClass: 'text-blue-700',
      };
    case 95:
    case 96:
    case 99:
      return {
        condition: 'Thunderstorm',
        iconName: 'CloudLightning',
        bgColorClass: 'bg-purple-50 hover:bg-purple-100 border-purple-200',
        textColorClass: 'text-purple-700',
      };
    default:
      return {
        condition: 'Unknown',
        iconName: 'Cloud',
        bgColorClass: 'bg-gray-50 hover:bg-gray-100 border-gray-200',
        textColorClass: 'text-gray-700',
      };
  }
}
