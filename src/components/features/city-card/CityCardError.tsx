'use client';

import { useCallback } from 'react';
import type { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import type { SerializedError } from '@reduxjs/toolkit';
import type { City } from '@/types/weather';
import Card, { CardHeader, CardActions } from '@/components/ui/card/Card';
import IconButton from '@/components/ui/icon-button/IconButton';
import DeleteIcon from '@/components/icons/DeleteIcon';
import ErrorDisplay from '@/components/ui/error-display/ErrorDisplay';
import { parseApiError } from '@/utils/apiError';
import styles from './CityCard.module.scss';

interface CityCardErrorProps {
  city: City;
  error?: FetchBaseQueryError | SerializedError;
  onRefresh: () => Promise<void>;
  onDelete: () => void;
}

export default function CityCardError({
  city,
  error,
  onRefresh,
  onDelete,
}: CityCardErrorProps) {
  const errorInfo = parseApiError(error);

  const handleDeleteClick = useCallback(
    (e: React.MouseEvent) => {
      e.stopPropagation();
      onDelete();
    },
    [onDelete]
  );

  const handleRetry = useCallback(
    () => {
      onRefresh().catch(() => {
      });
    },
    [onRefresh]
  );

  return (
    <Card>
      <CardHeader>
        <div className={styles.cityInfo}>
          <h3>{city.name}</h3>
          <span className={styles.country}>{city.country}</span>
        </div>
        <CardActions>
          <IconButton
            variant="danger"
            icon={<DeleteIcon />}
            onClick={handleDeleteClick}
            aria-label="Delete city"
          />
        </CardActions>
      </CardHeader>
      <ErrorDisplay
        message={errorInfo.message}
        onRetry={errorInfo.canRetry ? handleRetry : undefined}
        canRetry={errorInfo.canRetry}
      />
    </Card>
  );
}

