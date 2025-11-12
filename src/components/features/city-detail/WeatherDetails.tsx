import { formatTemperature, getWindDirection } from '@/utils/weather';
import type { CurrentWeather } from '@/types/weather';
import WeatherMetric from '@/components/ui/weather-metric/WeatherMetric';
import styles from './CityDetail.module.scss';

interface WeatherDetailsProps {
  weather: CurrentWeather;
}

export default function WeatherDetails({ weather }: WeatherDetailsProps) {
  return (
    <div className={styles.detailsGrid}>
      <WeatherMetric
        label="Feels Like"
        value={formatTemperature(weather.main.feels_like)}
      />
      <WeatherMetric
        label="Min / Max"
        value={`${formatTemperature(weather.main.temp_min)} / ${formatTemperature(weather.main.temp_max)}`}
      />
      <WeatherMetric label="Humidity" value={`${weather.main.humidity}%`} />
      <WeatherMetric label="Pressure" value={`${weather.main.pressure} hPa`} />
      <WeatherMetric
        label="Wind Speed"
        value={`${weather.wind.speed} m/s`}
      />
      <WeatherMetric
        label="Wind Direction"
        value={`${getWindDirection(weather.wind.deg)} (${weather.wind.deg}°)`}
      />
      <WeatherMetric
        label="Visibility"
        value={`${(weather.visibility / 1000).toFixed(1)} km`}
      />
      <WeatherMetric label="Cloudiness" value={`${weather.clouds.all}%`} />
    </div>
  );
}
