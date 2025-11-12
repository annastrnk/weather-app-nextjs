import Image from 'next/image';
import { getWeatherIconUrl, formatTemperature } from '@/utils/weather';
import type { CurrentWeather } from '@/types/weather';
import styles from './CityDetail.module.scss';

interface WeatherOverviewProps {
  weather: CurrentWeather;
}

export default function WeatherOverview({ weather }: WeatherOverviewProps) {
  return (
    <div className={styles.weatherOverview}>
      <div className={styles.mainWeather}>
        <Image
          src={getWeatherIconUrl(weather.weather[0].icon)}
          alt={weather.weather[0].description}
          width={100}
          height={100}
          priority
        />
        <div className={styles.temperature}>
          {formatTemperature(weather.main.temp)}
        </div>
      </div>
      <div className={styles.description}>{weather.weather[0].description}</div>
    </div>
  );
}
