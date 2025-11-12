import { createApi, fetchBaseQuery } from '@reduxjs/toolkit/query/react';
import type {
  CurrentWeather,
  HourlyForecast,
  CitySearchResult,
} from '@/types/weather';
import { MAX_SEARCH_RESULTS } from '@/constants/app';

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org';

if (!API_KEY && process.env.NODE_ENV === 'development') {
  console.error(
    '❌ Missing NEXT_PUBLIC_OPENWEATHER_API_KEY\n' +
    'Create .env.local with:\n' +
    'NEXT_PUBLIC_OPENWEATHER_API_KEY=your_api_key_here'
  );
}

export const weatherApi = createApi({
  reducerPath: 'weatherApi',
  baseQuery: fetchBaseQuery({ baseUrl: BASE_URL }),
  tagTypes: ['Weather'],
  endpoints: (builder) => ({
    getCurrentWeather: builder.query<CurrentWeather, { city: string }>({
      query: ({ city }) =>
        `/data/2.5/weather?q=${encodeURIComponent(city)}&appid=${API_KEY}&units=metric`,
      providesTags: (result, error, { city }) => [{ type: 'Weather', id: city }],
    }),
    getCurrentWeatherByCoords: builder.query<
      CurrentWeather,
      { lat: number; lon: number }
    >({
      query: ({ lat, lon }) =>
        `/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    }),
    getHourlyForecast: builder.query<
      HourlyForecast,
      { lat: number; lon: number }
    >({
      query: ({ lat, lon }) =>
        `/data/2.5/forecast?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
    }),
    searchCities: builder.query<CitySearchResult[], { query: string }>({
      query: ({ query }) =>
        `/geo/1.0/direct?q=${encodeURIComponent(query)}&limit=${MAX_SEARCH_RESULTS}&appid=${API_KEY}`,
    }),
  }),
});

export const {
  useGetCurrentWeatherQuery,
  useGetCurrentWeatherByCoordsQuery,
  useGetHourlyForecastQuery,
  useSearchCitiesQuery,
  useLazySearchCitiesQuery,
} = weatherApi;

