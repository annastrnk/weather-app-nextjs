export const SEARCH_DEBOUNCE_MS = 500;
export const MIN_SEARCH_LENGTH = 2;
export const MAX_SEARCH_LENGTH = 50;
export const MAX_SEARCH_RESULTS = 5;

export const TOAST_DURATION = 4000;
export const TOAST_POSITION = 'top-right' as const;

export const STORAGE_KEY = 'weather-app-cities';
export const STORAGE_DEBOUNCE_MS = 300;

export const API_RETRY_ATTEMPTS = 3;
export const API_RETRY_DELAY_MS = 1000;

export const CHART_HOURS_TO_DISPLAY = 24;

export const DEFAULT_CITIES = [
  {
    id: '5128581',
    name: 'New York',
    country: 'US',
    coord: { lat: 40.7128, lon: -74.006 },
  },
  {
    id: '2643743',
    name: 'London',
    country: 'GB',
    coord: { lat: 51.5074, lon: -0.1278 },
  },
  {
    id: '1850144',
    name: 'Tokyo',
    country: 'JP',
    coord: { lat: 35.6762, lon: 139.6503 },
  },
] as const;

