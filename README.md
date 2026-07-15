# Weather Intelligence Web Application

A premium, responsive Weather Intelligence web application built with **React**, **TypeScript**, and **Vite**, styled with **Tailwind CSS**, and utilizing **Recharts** for forecast trends.

This application provides real-time conditions, multi-day forecasting, smart rule-based scheduling advice, location geocoding matching, and a persistent search history without requiring any personal API keys.

---

## 🚀 Key Features

*   **Responsive Desktop & Mobile Dashboard**: Crafted with a premium aesthetic, using high-contrast slate gradients, comfortable spacing, and smooth animations.
*   **Geocoding Location Matcher**: Integrates the Open-Meteo Geocoding API to resolve typed city names into coordinates with secondary state/country options.
*   **Persistent Search History**: Remembers your recently queried cities in local storage for instantaneous one-click updates.
*   **Smart Planning Advice Panel**: Generates actionable recommendations based on weather parameters (extreme heat advisory, hydration tips, cold layer guides, wind warnings, or rain precautions).
*   **High-Fidelity Recharts Temperature Waves**: Interactive Area charts visualizing peak and valley temperature trends over a 7-day period.

---

## 🛠️ Installation & Setup

Ensure you have **Node.js** (v18 or above) installed.

### 1. Install Dependencies
Run the following command in the project root to install all required libraries:
```bash
npm install
```

### 2. Run the Development Server
Boot up the fast local development server:
```bash
npm run dev
```
The application will be accessible at `http://localhost:3000`.

### 3. Build for Production
To compile a fully optimized, static production build, run:
```bash
npm run build
```
This produces the distribution files in the `/dist` folder.

---

## 🔌 APIs Used

This application connects to **Open-Meteo's** free, high-performance public weather APIs:

1.  **Geocoding Search API**:
    *   **Endpoint**: `https://geocoding-api.open-meteo.com/v1/search?name={CITY}&count=10&language=en`
    *   **Usage**: Resolves user queries into latitude, longitude, and geographic metadata (admin region, country).
2.  **Weather Forecast API**:
    *   **Endpoint**: `https://api.open-meteo.com/v1/forecast?latitude={LAT}&longitude={LON}&current=temperature_2m,relative_humidity_2m,apparent_temperature,is_day,weather_code,wind_speed_10m&daily=weather_code,temperature_2m_max,temperature_2m_min&timezone=auto`
    *   **Usage**: Fetches current real-feel metrics and 7-day WMO-coded weather forecasts.

---

## 📂 Project Structure

```text
├── README.md               # App documentation, features, and setup
├── index.html              # HTML entry point with main.tsx script mount
├── package.json            # Scripts, dependency lists (including recharts, lucide-react)
├── vite.config.ts          # Vite settings and alias bindings
├── tsconfig.json           # TS compiling configurations
├── src/
│   ├── main.tsx            # Main React rendering initialization
│   ├── App.tsx             # Main dashboard controller and data fetch hooks
│   ├── index.css           # Global stylesheets, custom font loads, and custom animations
│   ├── types.ts            # Common TS interfaces and WMO weather condition mappings
│   └── components/
│       ├── Header.tsx               # Branding bar, date displays, and API status
│       ├── SearchBox.tsx            # City input, geocoding selection, and recent search buttons
│       ├── CurrentWeatherCard.tsx   # Display card of current temperature, real-feel, wind, humidity
│       ├── ForecastSection.tsx      # Tab selector between 7-day cards and Recharts Area charts
│       ├── Recommendations.tsx      # Strategic climate planning recommendation items
│       └── WeatherIcon.tsx          # Lucide Icon mapper helper component
```

---

## 🎨 Visual Design System

*   **Main Font**: *Inter* (general UI details, headings, and menus)
*   **Data Font**: *JetBrains Mono* (temperatures, latitudes, wind speed, and humidity indicators)
*   **Palette**: Sleek Slate & Dark Slate card designs, balanced with premium Sky, Indigo, and Emerald accents.
