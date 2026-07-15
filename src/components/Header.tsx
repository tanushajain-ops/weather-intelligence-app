/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Sparkles, CloudSun, Calendar } from 'lucide-react';

export default function Header() {
  const currentDate = new Date().toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  return (
    <header className="w-full bg-white border-b border-slate-100 py-5 px-6 md:px-8" id="app-header">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row md:items-center md:justify-between gap-4">
        
        {/* Branding Title */}
        <div className="flex items-center gap-3">
          <div className="p-2.5 bg-blue-600 rounded-2xl text-white shadow-md shadow-blue-500/20 flex items-center justify-center animate-pulse-slow">
            <CloudSun size={26} />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h1 className="text-xl md:text-2xl font-black text-slate-800 tracking-tight">
                Weather<span className="text-blue-600">Intelligence</span>
              </h1>
              <span className="bg-blue-100 text-blue-800 text-[9px] font-extrabold px-1.5 py-0.5 rounded-full uppercase tracking-wider">
                v1.2
              </span>
            </div>
            <p className="text-xs text-slate-400 font-semibold">
              Precision weather data & active planning recommendation engine
            </p>
          </div>
        </div>

        {/* Realtime Metadata Indicator */}
        <div className="flex items-center gap-4 text-xs font-semibold text-slate-500 bg-slate-50 border border-slate-100 px-4 py-2 rounded-xl self-start md:self-auto shadow-2xs">
          <div className="flex items-center gap-1.5">
            <Calendar size={14} className="text-blue-500" />
            <span>{currentDate}</span>
          </div>
          <div className="h-4 w-px bg-slate-200" />
          <div className="flex items-center gap-1.5 text-emerald-600">
            <Sparkles size={14} className="text-emerald-500 animate-spin-slow" />
            <span>Open-Meteo API (Keyless)</span>
          </div>
        </div>

      </div>
    </header>
  );
}
