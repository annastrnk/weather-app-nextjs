'use client';

import { useRouter } from 'next/navigation';
import { useCallback } from 'react';
import { showRefreshToast } from '@/utils/toast';
import { parseApiError } from '@/utils/apiError';
import Button from '@/components/ui/button/Button';
import BackIcon from '@/components/icons/BackIcon';
import RefreshIcon from '@/components/icons/RefreshIcon';
import ErrorDisplay from '@/components/ui/error-display/ErrorDisplay';
import TemperatureChart from '@/components/features/temperature-chart/TemperatureChart';
import WeatherOverview from './WeatherOverview';
import WeatherDetails from './WeatherDetails';
import SunTimes from './SunTimes';
import { useCityDetail } from '@/hooks/useCityDetail';
import styles from './CityDetail.module.scss';

interface CityDetailContainerProps {
  cityName: string;
}

export default function CityDetailContainer({ cityName }: CityDetailContainerProps) {
  const router = useRouter();
  const { weather, isLoading, isError, error, isFetching, handleRefresh } =
    useCityDetail({ cityName });

  const handleRefreshClick = useCallback(async () => {
    try {
      await handleRefresh();
      showRefreshToast.success(cityName);
    } catch {
      showRefreshToast.error(cityName);
    }
  }, [handleRefresh, cityName]);

  const handleRetry = useCallback(() => {
    handleRefresh().catch(() => {
    });
  }, [handleRefresh]);

  const backButton = (
    <Button
      variant="ghost"
      size="sm"
      onClick={() => router.push('/')}
      aria-label="Back to home"
    >
      <BackIcon />
      Back
    </Button>
  );

  if (isLoading) {
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          {backButton}
          <div className={styles.loading}>Loading weather data...</div>
        </div>
      </div>
    );
  }

  if (isError || !weather) {
    const errorInfo = parseApiError(error);
    
    return (
      <div className={styles.page}>
        <div className={styles.container}>
          {backButton}
          <ErrorDisplay
            message={errorInfo.message}
            onRetry={errorInfo.canRetry ? handleRetry : undefined}
            canRetry={errorInfo.canRetry}
          />
        </div>
      </div>
    );
  }

  return (
    <div className={styles.page}>
      <div className={styles.container}>
        {backButton}

        <div className={styles.header}>
          <div className={styles.cityTitle}>
            <div>
              <h1>{weather.name}</h1>
              <span className={styles.country}>{weather.sys.country}</span>
            </div>
            <Button
              variant="primary"
              size="sm"
              onClick={handleRefreshClick}
              disabled={isFetching}
              aria-label={`Refresh weather for ${weather.name}`}
            >
              <RefreshIcon />
              {isFetching ? 'Refreshing...' : 'Refresh'}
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
