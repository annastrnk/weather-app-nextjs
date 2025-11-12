import { formatTime } from '@/utils/weather';
import type { CurrentWeather } from '@/types/weather';
import SunriseIcon from '@/components/icons/SunriseIcon';
import SunsetIcon from '@/components/icons/SunsetIcon';
import styles from './CityDetail.module.scss';

interface SunTimesProps {
  weather: CurrentWeather;
}

export default function SunTimes({ weather }: SunTimesProps) {
  return (
    <div className={styles.sunTimes}>
      <div className={styles.sunTime}>
        <SunriseIcon />
        <div>
          <div className={styles.label}>Sunrise</div>
          <div className={styles.time}>
            {formatTime(weather.sys.sunrise, weather.timezone)}
          </div>
        </div>
      </div>
      <div className={styles.sunTime}>
        <SunsetIcon />
        <div>
          <div className={styles.label}>Sunset</div>
          <div className={styles.time}>
            {formatTime(weather.sys.sunset, weather.timezone)}
          </div>
        </div>
      </div>
    </div>
  );
}
