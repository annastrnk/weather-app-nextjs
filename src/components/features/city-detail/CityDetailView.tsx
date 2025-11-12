'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { showRefreshToast } from '@/utils/toast';
import Button from '@/components/ui/button/Button';
import BackIcon from '@/components/icons/BackIcon';
import RefreshIcon from '@/components/icons/RefreshIcon';
import TemperatureChart from '@/components/features/temperature-chart/TemperatureChart';
import WeatherOverview from './WeatherOverview';
import WeatherDetails from './WeatherDetails';
import SunTimes from './SunTimes';
import type { CurrentWeather } from '@/types/weather';
import styles from './CityDetail.module.scss';

interface CityDetailViewProps {
  weather: CurrentWeather;
  cityName: string;
}

export default function CityDetailView({ weather, cityName }: CityDetailViewProps) {
  const router = useRouter();

  const handleRefresh = useCallback(() => {
    router.refresh();
    showRefreshToast.success(cityName);
  }, [router, cityName]);

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => router.push('/')}
          aria-label="Back to home"
        >
          <BackIcon />
          Back
        </Button>

        <div className={styles.header}>
          <div className={styles.cityTitle}>
            <div>
              <h1>{weather.name}</h1>
              <span className={styles.country}>{weather.sys.country}</span>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={handleRefresh}
              aria-label={`Refresh weather for ${weather.name}`}
            >
              <RefreshIcon />
              Refresh
            </Button>
          </div>

          <WeatherOverview weather={weather} />
          <WeatherDetails weather={weather} />
          <SunTimes weather={weather} />
        </div>

        <TemperatureChart lat={weather.coord.lat} lon={weather.coord.lon} />
      </div>
    </div>
  );
}

