'use client';

import { useCallback } from 'react';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';
import type { CurrentWeather, City } from '@/types/weather';
import Card, { CardHeader, CardContent, CardActions } from '@/components/ui/card/Card';
import IconButton from '@/components/ui/icon-button/IconButton';
import RefreshIcon from '@/components/icons/RefreshIcon';
import DeleteIcon from '@/components/icons/DeleteIcon';
import CityCardError from './CityCardError';
import CityCardLoading from './CityCardLoading';
import CityCardContent from './CityCardContent';
import { showRefreshToast } from '@/utils/toast';
import styles from './CityCard.module.scss';

interface CityCardViewProps {
  city: City;
  weather: CurrentWeather | undefined;
  isLoading: boolean;
  isError: boolean;
  error?: FetchBaseQueryError | SerializedError;
  isFetching: boolean;
  onCardClick: () => void;
  onRefresh: () => Promise<void>;
  onDelete: () => void;
}

export default function CityCardView({
  city,
  weather,
  isLoading,
  isError,
  error,
  isFetching,
  onCardClick,
  onRefresh,
  onDelete,
}: CityCardViewProps) {
  const handleRefreshClick = useCallback(
    async (e: React.MouseEvent) => {
      e.stopPropagation();
      try {
        await onRefresh();
        showRefreshToast.success(city.name);
      } catch {
        showRefreshToast.error(city.name);
      }
    },
    [onRefresh, city.name]
  );

  const handleDeleteClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onDelete();
    },
    [onDelete]
  );

  if (isError) {
    return (
      <CityCardError
        city={city}
        error={error}
        onRefresh={onRefresh}
        onDelete={onDelete}
      />
    );
  }

  if (isLoading || !weather) {
    return <CityCardLoading city={city} />;
  }

  return (
    <Card onClick={onCardClick} isLoading={isFetching}>
      <CardHeader>
        <div className={styles.cityInfo}>
          <h3>{city.name}</h3>
          <span className={styles.country}>{city.country}</span>
        </div>
        <CardActions>
          <IconButton
            variant="ghost"
            icon={<RefreshIcon />}
            onClick={handleRefreshClick}
            disabled={isFetching}
            aria-label={`Refresh weather for ${city.name}`}
          />
          <IconButton
            variant="danger"
            icon={<DeleteIcon />}
            onClick={handleDeleteClick}
            aria-label="Delete city"
          />
        </CardActions>
      </CardHeader>
      <CardContent>
        <CityCardContent weather={weather} />
      </CardContent>
    </Card>
  );
}
