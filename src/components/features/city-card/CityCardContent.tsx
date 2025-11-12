import Image from 'next/image';
import type { CurrentWeather } from '@/types/weather';
import WeatherMetric from '@/components/ui/weather-metric/WeatherMetric';
import { getWeatherIconUrl, formatTemperature } from '@/utils/weather';
import styles from './CityCardContent.module.scss';

interface CityCardContentProps {
  weather: CurrentWeather;
}

export default function CityCardContent({ weather }: CityCardContentProps) {
  return (
    <>
      <div className={styles.weatherMain}>
        <Image
          src={getWeatherIconUrl(weather.weather[0].icon)}
          alt={weather.weather[0].description}
          width={80}
          height={80}
          priority={false}
          loading="lazy"
        />
        <div className={styles.temperature}>
          {formatTemperature(weather.main.temp)}
        </div>
      </div>

      <div className={styles.description}>
        {weather.weather[0].description}
      </div>

      <div className={styles.weatherDetails}>
        <WeatherMetric
          label="Feels Like"
          value={formatTemperature(weather.main.feels_like)}
          variant="item"
        />
        <WeatherMetric
          label="Humidity"
          value={`${weather.main.humidity}%`}
          variant="item"
        />
        <WeatherMetric
          label="Wind"
          value={`${weather.wind.speed} m/s`}
          variant="item"
        />
        <WeatherMetric
          label="Pressure"
          value={`${weather.main.pressure} hPa`}
          variant="item"
        />
      </div>
    </>
  );
}

