import { useState, useEffect } from 'react';
import { t } from '../i18n';


const ICON_MAP = {
  '01d': 'S', '01n': 'M',
  '02d': 'Pc', '02n': 'C',
  '03d': 'C', '03n': 'C',
  '04d': 'C', '04n': 'C',
  '09d': 'R', '09n': 'R',
  '10d': 'Rw', '10n': 'R',
  '11d': 'T', '11n': 'T',
  '13d': 'Sn', '13n': 'Sn',
  '50d': 'F', '50n': 'F',
};

function getAlerts(current, forecast) {
  const alerts = [];
  const weatherId = current?.weather?.[0]?.id || 0;
  const temp = current?.main?.temp || 0;
  const humidity = current?.main?.humidity || 0;
  const wind = current?.wind?.speed || 0;

  if (weatherId >= 500 && weatherId < 600) {
    alerts.push({ type: 'rain', msg: 'Rain expected — avoid spraying pesticides/fertilizers today' });
  }
  if (forecast?.some(f => f.weather?.[0]?.id >= 500 && f.weather[0].id < 600)) {
    alerts.push({ type: 'rain', msg: 'Rain in forecast — plan harvesting/drying accordingly' });
  }

  if (temp > 38) {
    alerts.push({ type: 'heat', msg: 'Heatwave — water crops early morning or late evening' });
  }
  if (temp > 35) {
    alerts.push({ type: 'heat', msg: 'High temperature — increase irrigation frequency' });
  }

  if (humidity > 85) {
    alerts.push({ type: 'humidity', msg: 'High humidity — watch for fungal diseases' });
  }

  if (wind > 10) {
    alerts.push({ type: 'wind', msg: 'Strong winds — avoid spraying, support tall crops' });
  }

  const nightTemps = forecast?.filter((_, i) => i % 8 === 0).map(f => f.main?.temp_min || 99);
  if (nightTemps?.some(t => t < 5)) {
    alerts.push({ type: 'frost', msg: 'Frost risk tonight — cover sensitive crops' });
  }

  return alerts;
}

function formatDate(dt, lang) {
  return new Date(dt * 1000).toLocaleDateString(lang === 'hi' ? 'hi-IN' : 'en-IN', {
    weekday: 'short', day: 'numeric', month: 'short',
  });
}

export default function WeatherPanel({ lang }) {
  const [current, setCurrent] = useState(null);
  const [forecast, setForecast] = useState([]);
  const [location, setLocation] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [manualLocation, setManualLocation] = useState('');

  
const fetchWeather = async (lat, lon) => {
  setLoading(true);
  setError('');

  try {
    const currentParams = new URLSearchParams({
      action: 'current',
      lat: String(lat),
      lon: String(lon)
    });

    const forecastParams = new URLSearchParams({
      action: 'forecast',
      lat: String(lat),
      lon: String(lon)
    });

    const [currentResponse, forecastResponse] =
      await Promise.all([
        fetch(`/api/openweather?${currentParams}`),
        fetch(`/api/openweather?${forecastParams}`)
      ]);

    const currentData = await currentResponse.json();
    const forecastData = await forecastResponse.json();

    if (!currentResponse.ok) {
      throw new Error(currentData.error || 'Weather request failed');
    }

    if (!forecastResponse.ok) {
      throw new Error(forecastData.error || 'Forecast request failed');
    }

    setCurrent(currentData);
    setForecast(forecastData.list || []);
    setLocation(
      `${currentData.name}, ${currentData.sys?.country}`
    );

  } catch (error) {
    setError(error.message);
  } finally {
    setLoading(false);
  }
};


  const getLocation = () => {
    if (!navigator.geolocation) {
      setError('Geolocation not supported');
      return;
    }
    setLoading(true);
    navigator.geolocation.getCurrentPosition(
      (pos) => fetchWeather(pos.coords.latitude, pos.coords.longitude),
      () => { setError('Location access denied'); setLoading(false); },
      { timeout: 10000 }
    );
  };

  
const handleManualSearch = async () => {
  if (!manualLocation.trim()) return;

  setLoading(true);
  setError('');

  try {
    const params = new URLSearchParams({
      action: 'geocode',
      city: manualLocation.trim()
    });

    const response = await fetch(
      `/api/openweather?${params}`
    );

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || 'Location search failed');
    }

    if (!data.length) {
      throw new Error('Location not found');
    }

    await fetchWeather(data[0].lat, data[0].lon);

  } catch (error) {
    setError(error.message);
    setLoading(false);
  }
};


  useEffect(() => {
    getLocation();
  }, []);

  const alerts = getAlerts(current, forecast);
  const dailyForecast = forecast.filter((_, i) => i % 8 === 0).slice(0, 5);

  return (
    <div className="space-y-4">
      <div className="p-5 rounded-xl" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)' }}>
        <h2 className="text-xl font-bold mb-2 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>
          <span className="w-8 h-8 rounded-lg flex items-center justify-center text-sm font-bold" style={{ background: 'var(--color-success)', color: 'var(--color-accent-ink)' }}>Wx</span>
          {t(lang, 'weather')}
        </h2>
        <p className="text-sm mb-4" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'weatherDesc')}</p>

        <div className="flex gap-2 mb-4">
          <input
            type="text"
            value={manualLocation}
            onChange={(e) => setManualLocation(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleManualSearch()}
            placeholder="Enter city, district..."
            className="flex-1 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2"
            style={{ 
              background: 'var(--color-paper-2)', 
              border: '1px solid var(--color-rule)',
              color: 'var(--color-ink)',
            }}
          />
          <button
            onClick={handleManualSearch}
            disabled={loading}
            className="px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50"
            style={{ 
              background: 'var(--color-paper-2)', 
              border: '1px solid var(--color-rule)',
              color: 'var(--color-ink)'
            }}
          >
            {t(lang, 'search')}
          </button>
          <button
            onClick={getLocation}
            disabled={loading}
            className="px-4 py-2 rounded-lg font-medium transition-all duration-200 disabled:opacity-50"
            style={{ 
              background: 'var(--color-info)', 
              color: 'var(--color-accent-ink)'
            }}
          >
            GPS
          </button>
        </div>

        {loading && (
          <div className="text-center py-4" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'loading')}</div>
        )}

        {error && (
          <div className="p-3 rounded-lg text-sm" style={{ background: 'var(--color-error)', color: 'var(--color-accent-ink)' }}>
            ! {error}
          </div>
        )}
      </div>

      {current && (
        <>
          <div className="p-5 rounded-xl" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)' }}>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>
              <span className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold" style={{ background: 'var(--color-success)', color: 'var(--color-accent-ink)' }}>LOC</span>
              {t(lang, 'currentWeather')} — {location}
            </h3>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="text-center p-3 rounded-lg" style={{ background: 'var(--color-paper-2)' }}>
                <div className="text-3xl font-bold" style={{ color: 'var(--color-accent)' }}>{ICON_MAP[current.weather?.[0]?.icon] || 'S'}</div>
                <div className="font-bold text-xl" style={{ color: 'var(--color-accent)' }}>{Math.round(current.main?.temp)}°C</div>
                <div className="text-sm capitalize" style={{ color: 'var(--color-ink-2)' }}>{current.weather?.[0]?.description}</div>
              </div>
              <div className="text-center p-3 rounded-lg" style={{ background: 'var(--color-paper-2)' }}>
                <div className="text-xl font-bold" style={{ color: 'var(--color-info)' }}>H2O</div>
                <div className="font-bold text-xl" style={{ color: 'var(--color-accent)' }}>{current.main?.humidity}%</div>
                <div className="text-sm" style={{ color: 'var(--color-ink-2)' }}>Humidity</div>
              </div>
              <div className="text-center p-3 rounded-lg" style={{ background: 'var(--color-paper-2)' }}>
                <div className="text-xl font-bold" style={{ color: 'var(--color-info)' }}>W</div>
                <div className="font-bold text-xl" style={{ color: 'var(--color-accent)' }}>{current.wind?.speed} m/s</div>
                <div className="text-sm" style={{ color: 'var(--color-ink-2)' }}>Wind</div>
              </div>
              <div className="text-center p-3 rounded-lg" style={{ background: 'var(--color-paper-2)' }}>
                <div className="text-xl font-bold" style={{ color: 'var(--color-info)' }}>FL</div>
                <div className="font-bold text-xl" style={{ color: 'var(--color-accent)' }}>{Math.round(current.main?.feels_like)}°C</div>
                <div className="text-sm" style={{ color: 'var(--color-ink-2)' }}>Feels Like</div>
              </div>
            </div>
          </div>

          {alerts.length > 0 && (
            <div className="p-5 rounded-xl" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)' }}>
              <h3 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-error)' }}>
                <span className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold" style={{ background: 'var(--color-error)', color: 'var(--color-accent-ink)' }}>!</span>
                {t(lang, 'alerts')}
              </h3>
              <ul className="space-y-2">
                {alerts.map((a, i) => (
                  <li key={i} className="flex items-start gap-2 text-sm p-3 rounded-lg" style={{ background: 'var(--color-paper-2)', color: 'var(--color-ink)' }}>
                    <span className="mt-0.5 font-bold" style={{ color: 'var(--color-error)' }}>{a.type === 'rain' ? 'R' : a.type === 'heat' ? 'H' : a.type === 'humidity' ? 'W' : a.type === 'wind' ? 'W' : 'F'}</span>
                    <span>{a.msg}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}

          <div className="p-5 rounded-xl" style={{ background: 'var(--color-paper)', border: '1px solid var(--color-rule)' }}>
            <h3 className="text-lg font-bold mb-3 flex items-center gap-2" style={{ fontFamily: 'var(--font-display)', color: 'var(--color-ink)' }}>
              <span className="w-6 h-6 rounded flex items-center justify-center text-xs font-bold" style={{ background: 'var(--color-accent)', color: 'var(--color-accent-ink)' }}>5D</span>
              {t(lang, 'forecast')}
            </h3>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr style={{ borderBottom: '1px solid var(--color-rule)' }}>
                    <th className="py-2 px-3 text-left" style={{ color: 'var(--color-ink-2)' }}>{t(lang, 'date')}</th>
                    <th className="py-2 px-3 text-center" style={{ color: 'var(--color-ink-2)' }}>Icon</th>
                    <th className="py-2 px-3 text-center" style={{ color: 'var(--color-ink-2)' }}>Min/Max</th>
                    <th className="py-2 px-3 text-center" style={{ color: 'var(--color-ink-2)' }}>Humidity</th>
                    <th className="py-2 px-3 text-left" style={{ color: 'var(--color-ink-2)' }}>Condition</th>
                  </tr>
                </thead>
                <tbody>
                  {dailyForecast.map((day, i) => (
                    <tr key={i} style={{ borderBottom: '1px solid var(--color-paper-2)' }}>
                      <td className="py-2 px-3 font-medium" style={{ color: 'var(--color-ink)' }}>{formatDate(day.dt, lang)}</td>
                      <td className="py-2 px-3 text-center font-bold" style={{ color: 'var(--color-accent)' }}>{ICON_MAP[day.weather?.[0]?.icon] || '-'}</td>
                      <td className="py-2 px-3 text-center" style={{ color: 'var(--color-ink)' }}>{Math.round(day.main?.temp_min)}°/{Math.round(day.main?.temp_max)}°C</td>
                      <td className="py-2 px-3 text-center" style={{ color: 'var(--color-ink)' }}>{day.main?.humidity}%</td>
                      <td className="py-2 px-3 capitalize" style={{ color: 'var(--color-ink-2)' }}>{day.weather?.[0]?.description}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
}