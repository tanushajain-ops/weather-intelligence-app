/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, FormEvent } from 'react';
import { Search, MapPin, History, Sparkles, AlertCircle } from 'lucide-react';
import { CityCoords } from '../types';

interface SearchBoxProps {
  onSelectCity: (city: CityCoords) => void;
  isWeatherLoading: boolean;
  weatherError: string | null;
}

// Some beautiful default suggestions to show when search is empty
const POPULAR_CITIES: CityCoords[] = [
  { id: 1, name: 'Tokyo', latitude: 35.6895, longitude: 139.6917, country: 'Japan', admin1: 'Tokyo' },
  { id: 2, name: 'New York', latitude: 40.7128, longitude: -74.0060, country: 'United States', admin1: 'New York' },
  { id: 3, name: 'London', latitude: 51.5074, longitude: -0.1278, country: 'United Kingdom', admin1: 'England' },
  { id: 4, name: 'Paris', latitude: 48.8566, longitude: 2.3522, country: 'France', admin1: 'Île-de-France' },
  { id: 5, name: 'Sydney', latitude: -33.8688, longitude: 151.2093, country: 'Australia', admin1: 'New South Wales' },
];

export default function SearchBox({ onSelectCity, isWeatherLoading, weatherError }: SearchBoxProps) {
  const [query, setQuery] = useState('');
  const [isSearching, setIsSearching] = useState(false);
  const [geocodingResults, setGeocodingResults] = useState<CityCoords[]>([]);
  const [searchError, setSearchError] = useState<string | null>(null);
  const [recentSearches, setRecentSearches] = useState<CityCoords[]>([]);
  const [showDropdown, setShowDropdown] = useState(false);

  // Load recent searches from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem('weather_recent_searches');
      if (stored) {
        setRecentSearches(JSON.parse(stored));
      }
    } catch (e) {
      console.error('Failed to load recent searches', e);
    }
  }, []);

  // Save to recent searches
  const saveRecentSearch = (city: CityCoords) => {
    try {
      const filtered = recentSearches.filter((item) => item.name.toLowerCase() !== city.name.toLowerCase() || item.country !== city.country);
      const updated = [city, ...filtered].slice(0, 5); // Keep last 5
      setRecentSearches(updated);
      localStorage.setItem('weather_recent_searches', JSON.stringify(updated));
    } catch (e) {
      console.error('Failed to save recent search', e);
    }
  };

  const handleSearchSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!query.trim()) return;

    setIsSearching(true);
    setSearchError(null);
    setGeocodingResults([]);
    setShowDropdown(true);

    try {
      const response = await fetch(
        `https://geocoding-api.open-meteo.com/v1/search?name=${encodeURIComponent(query)}&count=10&language=en`
      );
      if (!response.ok) {
        throw new Error('Geocoding service unavailable');
      }

      const data = await response.json();
      if (!data.results || data.results.length === 0) {
        setSearchError('City not found. Please try another name.');
        setGeocodingResults([]);
      } else {
        const mappedResults: CityCoords[] = data.results.map((item: any) => ({
          id: item.id,
          name: item.name,
          latitude: item.latitude,
          longitude: item.longitude,
          country: item.country,
          admin1: item.admin1,
          timezone: item.timezone,
        }));
        setGeocodingResults(mappedResults);
        
        // If there's exactly 1 perfect match, auto-select it immediately
        if (mappedResults.length === 1) {
          handleSelectCity(mappedResults[0]);
        }
      }
    } catch (err: any) {
      setSearchError('Failed to retrieve location details. Check your network.');
      console.error(err);
    } finally {
      setIsSearching(false);
    }
  };

  const handleSelectCity = (city: CityCoords) => {
    onSelectCity(city);
    saveRecentSearch(city);
    setShowDropdown(false);
    setQuery('');
  };

  return (
    <div className="w-full relative" id="search-box-container">
      <form onSubmit={handleSearchSubmit} className="relative z-10">
        <div className="relative">
          <input
            id="city-search-input"
            type="text"
            className="w-full px-5 py-4 pl-12 pr-28 text-slate-900 bg-white border border-slate-200 rounded-xl shadow-sm focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all placeholder:text-slate-400 text-base"
            placeholder="Search city (e.g. London, Tokyo, San Francisco...)"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
          />
          <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
            <Search size={20} id="search-input-icon" />
          </div>
          <div className="absolute right-2 top-1/2 -translate-y-1/2 flex items-center gap-2">
            {query.trim() && (
              <button
                type="button"
                onClick={() => setQuery('')}
                className="text-slate-400 hover:text-slate-600 px-2 py-1 text-sm rounded-md"
                id="search-clear-button"
              >
                Clear
              </button>
            )}
            <button
              type="submit"
              disabled={isWeatherLoading || isSearching}
              className="bg-blue-600 hover:bg-blue-700 text-white font-medium px-4 py-2 rounded-lg transition-all disabled:opacity-50 flex items-center gap-2 text-sm"
              id="search-submit-button"
            >
              {isSearching ? 'Searching...' : 'Search'}
            </button>
          </div>
        </div>
      </form>

      {/* Dropdown containing results / recents / suggestions */}
      {showDropdown && (geocodingResults.length > 0 || searchError || isSearching) && (
        <div 
          className="absolute left-0 right-0 mt-2 bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden z-20"
          id="search-results-dropdown"
        >
          {isSearching && (
            <div className="p-6 text-center text-slate-500 flex flex-col items-center justify-center gap-2">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
              <p className="text-sm">Finding location matches...</p>
            </div>
          )}

          {searchError && (
            <div className="p-5 text-center text-rose-600 flex flex-col items-center justify-center gap-2">
              <AlertCircle size={28} className="text-rose-500 animate-bounce" />
              <p className="font-medium text-sm">{searchError}</p>
              <button 
                type="button" 
                onClick={() => setShowDropdown(false)}
                className="mt-2 text-xs bg-slate-100 hover:bg-slate-200 text-slate-600 font-semibold px-3 py-1 rounded-lg"
              >
                Dismiss
              </button>
            </div>
          )}

          {!isSearching && geocodingResults.length > 0 && (
            <div>
              <div className="px-4 py-2.5 bg-slate-50 border-b border-slate-100 text-xs font-semibold text-slate-500 uppercase tracking-wider flex justify-between items-center">
                <span>Select a matching location</span>
                <button 
                  onClick={() => setShowDropdown(false)}
                  className="text-slate-400 hover:text-slate-600 text-base leading-none font-bold"
                >
                  &times;
                </button>
              </div>
              <ul className="max-h-64 overflow-y-auto divide-y divide-slate-50" id="geocoding-results-list">
                {geocodingResults.map((city) => (
                  <li key={`${city.id}-${city.latitude}`}>
                    <button
                      type="button"
                      onClick={() => handleSelectCity(city)}
                      className="w-full px-4 py-3 text-left hover:bg-blue-50 flex items-center justify-between transition-colors group"
                    >
                      <div className="flex items-center gap-3">
                        <MapPin size={18} className="text-slate-400 group-hover:text-blue-600 transition-colors" />
                        <div>
                          <span className="font-semibold text-slate-800">{city.name}</span>
                          {city.admin1 && <span className="text-sm text-slate-500">, {city.admin1}</span>}
                          {city.country && <span className="text-sm font-medium text-slate-400"> ({city.country})</span>}
                        </div>
                      </div>
                      <span className="text-xs text-slate-400 font-mono">
                        {city.latitude.toFixed(2)}°, {city.longitude.toFixed(2)}°
                      </span>
                    </button>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      )}

      {/* Popular Suggestions & Recent Searches (shown under input in main layout, not in dropdown) */}
      {!showDropdown && (
        <div className="mt-4 flex flex-col gap-3" id="quick-searches-container">
          {recentSearches.length > 0 && (
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mr-1">
                <History size={13} className="text-slate-400" />
                Recent:
              </span>
              {recentSearches.map((city) => (
                <button
                  key={`recent-${city.id}-${city.latitude}`}
                  type="button"
                  onClick={() => onSelectCity(city)}
                  className="inline-flex items-center gap-1 bg-slate-50 hover:bg-slate-100 text-slate-700 text-xs font-semibold px-3 py-1.5 rounded-full border border-slate-100 hover:border-slate-200 transition-all shadow-3xs"
                >
                  <MapPin size={11} className="text-slate-400" />
                  <span>{city.name}</span>
                  {city.country && <span className="text-slate-400 text-[10px]">({city.country})</span>}
                </button>
              ))}
              <button
                type="button"
                onClick={() => {
                  localStorage.removeItem('weather_recent_searches');
                  setRecentSearches([]);
                }}
                className="text-[11px] text-slate-400 hover:text-rose-600 ml-auto underline font-bold"
              >
                Clear All
              </button>
            </div>
          )}

          <div className="flex flex-wrap items-center gap-2">
            <span className="text-xs font-semibold text-slate-500 uppercase tracking-wider flex items-center gap-1.5 mr-1">
              <Sparkles size={13} className="text-blue-500" />
              Popular:
            </span>
            {POPULAR_CITIES.map((city) => (
              <button
                key={`pop-${city.id}`}
                type="button"
                onClick={() => onSelectCity(city)}
                className="bg-blue-50/40 hover:bg-blue-100/60 text-blue-800 text-xs font-bold px-3 py-1.5 rounded-full border border-blue-100/40 hover:border-blue-200 transition-all shadow-3xs"
              >
                {city.name}
              </button>
            ))}
          </div>
        </div>
      )}

      {weatherError && !showDropdown && (
        <div className="mt-4 p-4 bg-rose-50 border border-rose-100 rounded-xl flex items-start gap-3 text-rose-800 shadow-2xs animate-fade-in" id="weather-fetch-error">
          <AlertCircle className="text-rose-500 shrink-0 mt-0.5" size={18} />
          <div>
            <h4 className="font-semibold text-sm">Weather Intelligence Update Failed</h4>
            <p className="text-xs text-rose-700/90 mt-0.5">{weatherError}</p>
          </div>
        </div>
      )}
    </div>
  );
}
