export const CONFIG = {
  GEMINI_API_KEY: import.meta.env.VITE_GEMINI_API_KEY,
  OPENWEATHER_API_KEY: import.meta.env.VITE_OPENWEATHER_API_KEY,
  DATA_GOV_IN_API_KEY: import.meta.env.VITE_DATA_GOV_IN_API_KEY,
};

export const API_ENDPOINTS = {
  GEMINI: 'https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash-latest:generateContent',
  OPENWEATHER_CURRENT: 'https://api.openweathermap.org/data/2.5/weather',
  OPENWEATHER_FORECAST: 'https://api.openweathermap.org/data/2.5/forecast',
  AGMARKNET: 'https://api.data.gov.in/resource/9ef84268-d588-465a-a308-a864a43d0070',
};

export const MISSING_KEYS = Object.entries(CONFIG)
  .filter(([, v]) => !v)
  .map(([k]) => k);

export function checkConfig() {
  return MISSING_KEYS.length === 0;
}