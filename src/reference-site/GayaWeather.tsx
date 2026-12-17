import { useEffect, useState } from 'react';
import {
  Cloud,
  CloudFog,
  CloudLightning,
  CloudRain,
  CloudSun,
  CloudMoon,
  Moon,
  Sun,
} from 'lucide-react';
import { observed, estimated, type Conditions } from './weather';

export function useGayaWeather() {
  const [weather, setWeather] = useState<Conditions | null>(null);
  useEffect(() => {
    let timer: number | undefined;
    let lastCheck = 0;
    let pending = false;
    const controller = new AbortController();
    async function refresh() {
      if (controller.signal.aborted || pending) return;
      if (document.hidden) {
        timer = undefined;
        return;
      }
      clearTimeout(timer);
      lastCheck = Date.now();
      pending = true;
      let next: Conditions | null = null;
      async function request(source: string) {
        try {
          const response = await fetch('/api/weather?source=' + source, {
            signal: controller.signal,
          });
          if (!response.ok) {
            console.error(`Weather API returned ${response.status} for ${source}.`);
            return null;
          }
          return await response.json();
        } catch (error) {
          if (controller.signal.aborted) return null;
          console.error(`Weather request for ${source} failed.`, error);
          return null;
        }
      }
      const reports = await request('airport');
      next = observed(reports, Date.now());
      if (!next && !controller.signal.aborted) {
        const outlook = await request('city');
        next = estimated(outlook, Date.now());
      }
      pending = false;
      if (controller.signal.aborted) return;
      setWeather(next);
      timer = window.setTimeout(
        refresh,
        next ? Math.min(300000, Math.max(1000, next.expires - Date.now())) : 60000,
      );
    }
    function resume() {
      if (!document.hidden && (Date.now() - lastCheck > 60000 || !timer)) void refresh();
    }
    void refresh();
    document.addEventListener('visibilitychange', resume);
    return () => {
      controller.abort();
      clearTimeout(timer);
      document.removeEventListener('visibilitychange', resume);
    };
  }, []);
  useEffect(() => {
    if (!weather) return;
    const timeout = window.setTimeout(
      () => setWeather(null),
      Math.max(0, weather.expires - Date.now()),
    );
    return () => clearTimeout(timeout);
  }, [weather]);
  return weather;
}

export function WeatherLabel({ weather: w }: { weather: Conditions }) {
  const hour = new Date(w.time + 19800000).getUTCHours();
  const night = hour < 6 || hour >= 18;
  const icon = w.condition.toLowerCase();
  const Icon = icon.includes('thunder')
    ? CloudLightning
    : icon.includes('rain') || icon === 'drizzle'
      ? CloudRain
      : ['fog', 'haze', 'mist', 'smoke', 'dust'].includes(icon)
        ? CloudFog
        : icon === 'partly cloudy'
          ? night
            ? CloudMoon
            : CloudSun
          : icon.includes('clear')
            ? night
              ? Moon
              : Sun
            : Cloud;
  const time = new Date(w.time).toLocaleTimeString('en-IN', {
    timeZone: 'Asia/Kolkata',
    hour: 'numeric',
    minute: '2-digit',
  });
  return (
    <span className="weatherLabel">
      <span>
        <Icon size={17} aria-hidden="true" />
        {w.temperature}°C · {w.condition}
      </span>
      {w.source === 'forecast' ? (
        <small title={'Hourly estimate for ' + time + ' IST'}>
          Forecast ·{' '}
          <a href="https://www.met.no/en" target="_blank" rel="noreferrer">
            MET Norway
          </a>{' '}
          <a href="https://creativecommons.org/licenses/by/4.0/" target="_blank" rel="noreferrer">
            CC BY 4.0
          </a>
        </small>
      ) : (
        <small>
          <a
            href="https://aviationweather.gov/data/metar/?ids=VEGY"
            target="_blank"
            rel="noreferrer"
          >
            Gaya Airport · {time}
          </a>
        </small>
      )}
    </span>
  );
}
