/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import {
  Sun,
  CloudSun,
  CloudFog,
  CloudDrizzle,
  CloudRain,
  CloudSnow,
  Snowflake,
  CloudRainWind,
  CloudLightning,
  Cloud,
  Wind,
  Droplets,
  Thermometer,
  Search,
  MapPin,
  Sparkles,
  Clock,
  ArrowUp,
  ArrowDown,
  Info,
  Calendar,
  AlertCircle,
  ThumbsUp,
  Umbrella,
  History,
  TrendingUp,
} from 'lucide-react';

interface WeatherIconProps {
  name: string;
  className?: string;
  size?: number;
}

export default function WeatherIcon({ name, className = '', size = 24 }: WeatherIconProps) {
  switch (name) {
    case 'Sun':
      return <Sun className={className} size={size} id={`icon-sun-${size}`} />;
    case 'CloudSun':
      return <CloudSun className={className} size={size} id={`icon-cloud-sun-${size}`} />;
    case 'CloudFog':
      return <CloudFog className={className} size={size} id={`icon-cloud-fog-${size}`} />;
    case 'CloudDrizzle':
      return <CloudDrizzle className={className} size={size} id={`icon-cloud-drizzle-${size}`} />;
    case 'CloudRain':
      return <CloudRain className={className} size={size} id={`icon-cloud-rain-${size}`} />;
    case 'CloudSnow':
      return <CloudSnow className={className} size={size} id={`icon-cloud-snow-${size}`} />;
    case 'Snowflake':
      return <Snowflake className={className} size={size} id={`icon-snowflake-${size}`} />;
    case 'CloudRainWind':
      return <CloudRainWind className={className} size={size} id={`icon-cloud-rain-wind-${size}`} />;
    case 'CloudLightning':
      return <CloudLightning className={className} size={size} id={`icon-cloud-lightning-${size}`} />;
    case 'Wind':
      return <Wind className={className} size={size} id={`icon-wind-${size}`} />;
    case 'Droplets':
      return <Droplets className={className} size={size} id={`icon-droplets-${size}`} />;
    case 'Thermometer':
      return <Thermometer className={className} size={size} id={`icon-thermometer-${size}`} />;
    case 'Search':
      return <Search className={className} size={size} id={`icon-search-${size}`} />;
    case 'MapPin':
      return <MapPin className={className} size={size} id={`icon-map-pin-${size}`} />;
    case 'Sparkles':
      return <Sparkles className={className} size={size} id={`icon-sparkles-${size}`} />;
    case 'Clock':
      return <Clock className={className} size={size} id={`icon-clock-${size}`} />;
    case 'ArrowUp':
      return <ArrowUp className={className} size={size} id={`icon-arrow-up-${size}`} />;
    case 'ArrowDown':
      return <ArrowDown className={className} size={size} id={`icon-arrow-down-${size}`} />;
    case 'Info':
      return <Info className={className} size={size} id={`icon-info-${size}`} />;
    case 'Calendar':
      return <Calendar className={className} size={size} id={`icon-calendar-${size}`} />;
    case 'AlertCircle':
      return <AlertCircle className={className} size={size} id={`icon-alert-circle-${size}`} />;
    case 'ThumbsUp':
      return <ThumbsUp className={className} size={size} id={`icon-thumbs-up-${size}`} />;
    case 'Umbrella':
      return <Umbrella className={className} size={size} id={`icon-umbrella-${size}`} />;
    case 'History':
      return <History className={className} size={size} id={`icon-history-${size}`} />;
    case 'TrendingUp':
      return <TrendingUp className={className} size={size} id={`icon-trending-up-${size}`} />;
    default:
      return <Cloud className={className} size={size} id={`icon-cloud-default-${size}`} />;
  }
}
