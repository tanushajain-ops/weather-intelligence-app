/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import Header from './components/Header';
import SearchBox from './components/SearchBox';
import CurrentWeatherCard from './components/CurrentWeatherCard';
import ForecastSection from './components/ForecastSection';
import Recommendations from './components/Recommendations';
import WeatherIcon from './components/WeatherIcon';
import { CityCoords, WeatherData, CurrentWeather, DailyForecast } from './types';

// Default starter city: London, United Kingdom
const DEFAULT_CITY: CityCoords = {
  id: 2643743,
  name: 'London',
  latitude: 51.5074,
  longitude: -0.1278,
  country: 'United Kingdom',
  admin1: 'England',
};

export default function App() {
  const [selectedCity, setSelectedCity] = useState<CityCoords | null>(null);
  const [weatherData, setWeatherData] = useState<WeatherData | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Initialize selected city on mount from localStorage or default
  useEffect(() => {
    try {
      const stored = localStorage.getItem('weather_recent_searches');
      if (stored) {
        const list = JSON.parse(stored) as CityCoords[];
        if (list.length > 0) {
          setSelectedCity(list[0]);
          return;
        }
      }
    } catch (e) {
      console.error('Failed to parse recent searches on initialization', e);
    }
    // Fallback to default
    setSelectedCity(DEFAULT_CITY);
  }, []);

  // Fetch weather data from Open-Meteo when selectedCity changes
  useEffect(() => {
    if (!selectedCity) return;

    let isSubscribed = true;

    const fetchWeatherData = async () => {
      setIsLoading(true);
      setError(null);

      try {
        const url = `https://api.open-meteo.com/v1/forecast?latitude=${selectedCity.latitude}&longitude=${selectedCity.longitude}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`;
        
        const response = await fetch(url);
        if (!response.ok) {
          throw new Error('Weather Forecast service is temporarily unavailable.');
        }

        const data = await response.json();
        
        if (!isSubscribed) return;

        if (!data.current || !data.daily) {
          throw new Error('API response does not contain required weather parameters.');
        }

        // Map API response to our custom types
        const currentData: CurrentWeather = {
          time: data.current.time,
          temperature: data.current.temperature_2m,
          relativeHumidity: data.current.relative_humidity_2m,
          apparentTemperature: data.current.apparent_temperature,
          isDay: data.current.is_day === 1,
          weatherCode: data.current.weather_code,
          windSpeed: data.current.wind_speed_10m,
        };

        const dailyData: DailyForecast[] = data.daily.time.map((time: string, idx: number) => ({
          date: time,
          weatherCode: data.daily.weather_code[idx],
          tempMax: data.daily.temperature_2m_max[idx],
          tempMin: data.daily.temperature_2m_min[idx],
        }));

        setWeatherData({
          city: selectedCity,
          current: currentData,
          daily: dailyData,
        });
      } catch (err: any) {
        if (isSubscribed) {
          setError(err.message || 'An unexpected error occurred while loading weather.');
          console.error('Weather fetch error:', err);
        }
      } finally {
        if (isSubscribed) {
          setIsLoading(false);
        }
      }
    };

    fetchWeatherData();

    return () => {
      isSubscribed = false;
    };
  }, [selectedCity]);

  return (
    <div className="min-h-screen bg-slate-100 flex flex-col font-sans" id="app-root-container">
      {/* Premium Header */}
      <Header />

      {/* Main dashboard content area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-8 flex flex-col gap-8">
        
        {/* Search Panel Section */}
        <section className="bg-white p-6 rounded-[24px] border border-slate-100 shadow-[0_10px_15px_-3px_rgba(0,0,0,0.04)]" id="search-section">
          <div className="max-w-2xl mx-auto text-center mb-6">
            <h2 className="text-xl font-extrabold text-slate-800 tracking-tight">
              Where would you like to check?
            </h2>
            <p className="text-xs text-slate-400 font-semibold mt-1">
              Search by city name or click on suggested and recent locations below
            </p>
          </div>
          <div className="max-w-3xl mx-auto">
            <SearchBox 
              onSelectCity={(city) => setSelectedCity(city)} 
              isWeatherLoading={isLoading} 
              weatherError={error}
            />
          </div>
        </section>

        {/* Dynamic weather dashboards */}
        {isLoading && !weatherData && (
          <div className="flex-1 flex flex-col items-center justify-center py-20 gap-4" id="primary-loading-view">
            <div className="relative flex items-center justify-center">
              <div className="animate-spin rounded-full h-16 w-16 border-4 border-slate-100 border-t-blue-600"></div>
              <div className="absolute">
                <WeatherIcon name="Sun" size={24} className="text-blue-500 animate-pulse" />
              </div>
            </div>
            <div className="text-center">
              <h3 className="text-lg font-bold text-slate-800">Analyzing Meteorological Waves</h3>
              <p className="text-xs text-slate-400 font-semibold mt-1">Retrieving and parsing key Open-Meteo forecasts...</p>
            </div>
          </div>
        )}

        {weatherData && (
          <div className={`flex flex-col gap-8 transition-opacity duration-300 ${isLoading ? 'opacity-70' : 'opacity-100'}`} id="weather-dashboard-view">
            
            {/* Split layout: Current Conditions & Strategic Planning */}
            <section className="grid grid-cols-1 lg:grid-cols-12 gap-8" id="dashboard-primary-grid">
              <div className="lg:col-span-5 h-full">
                <CurrentWeatherCard current={weatherData.current} city={weatherData.city} />
              </div>
              <div className="lg:col-span-7 h-full">
                <Recommendations current={weatherData.current} daily={weatherData.daily} />
              </div>
            </section>

            {/* Comprehensive 7-Day Forecast (Cards & Wave Trend Charts) */}
            <section id="dashboard-forecast-grid">
              <ForecastSection forecasts={weatherData.daily} />
            </section>

          </div>
        )}

        {/* If no data and not loading (e.g., initial failure) */}
        {!weatherData && !isLoading && error && (
          <div className="p-10 text-center max-w-lg mx-auto bg-white rounded-3xl border border-slate-100 shadow-sm flex flex-col items-center justify-center gap-4 mt-8" id="initial-error-view">
            <div className="p-4 bg-rose-50 rounded-full text-rose-500">
              <WeatherIcon name="AlertCircle" size={40} />
            </div>
            <div>
              <h3 className="text-lg font-extrabold text-slate-800">Unable to Start Applet</h3>
              <p className="text-sm text-slate-500 mt-1">{error}</p>
            </div>
            <button
              type="button"
              onClick={() => setSelectedCity(DEFAULT_CITY)}
              className="mt-4 bg-blue-600 hover:bg-blue-700 text-white font-bold text-xs px-5 py-2.5 rounded-lg transition-all shadow-md"
              id="retry-default-city-btn"
            >
              Load London Forecast
            </button>
          </div>
        )}
      </main>

      {/* Footer */}
      <footer className="w-full bg-white border-t border-slate-100 py-6 px-6 text-center text-xs font-semibold text-slate-400 mt-12" id="app-footer">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>© {new Date().getFullYear()} Weather Intelligence Assistant. Designed with standard React & Vite.</p>
          <div className="flex items-center gap-4">
            <span className="text-slate-300">|</span>
            <span className="text-slate-400">Data provided by Open-Meteo (Creative Commons Attribution 4.0)</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
