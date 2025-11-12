import type { CurrentWeather } from '@/types/weather';

const API_KEY = process.env.NEXT_PUBLIC_OPENWEATHER_API_KEY;
const BASE_URL = 'https://api.openweathermap.org';

if (!API_KEY && process.env.NODE_ENV === 'development') {
  console.warn(' NEXT_PUBLIC_OPENWEATHER_API_KEY not set');
}

export async function fetchWeatherByCity(
  cityName: string
): Promise<CurrentWeather | null> {
  try {
    const response = await fetch(
      `${BASE_URL}/data/2.5/weather?q=${encodeURIComponent(cityName)}&appid=${API_KEY}&units=metric`,
      {
        next: { revalidate: 300 }, 
      }
    );

    if (!response.ok) {
      return null;
    }

    const data: CurrentWeather = await response.json();
    return data;
  } catch {
    return null;
  }
}

export async function fetchWeatherByCoords(
  lat: number,
  lon: number
): Promise<CurrentWeather | null> {
  try {
    const response = await fetch(
      `${BASE_URL}/data/2.5/weather?lat=${lat}&lon=${lon}&appid=${API_KEY}&units=metric`,
      {
        next: { revalidate: 300 }, 
      }
    );

    if (!response.ok) {
      return null;
    }

    const data: CurrentWeather = await response.json();
    return data;
  } catch {
    return null;
  }
}

