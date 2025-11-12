'use client';

import type { City } from '@/types/weather';
import { useCityCard } from '@/hooks/useCityCard';
import CityCardView from './CityCardView';

interface CityCardProps {
  city: City;
  onDelete: (cityId: string, cityName: string) => void;
}

export default function CityCard({ city, onDelete }: CityCardProps) {
  const {
    weather,
    isLoading,
    isError,
    error,
    isFetching,
    handleCardClick,
    handleDelete,
    handleRefresh,
  } = useCityCard({ city, onDelete });

  return (
    <CityCardView
      city={city}
      weather={weather}
      isLoading={isLoading}
      isError={isError}
      error={error}
      isFetching={isFetching}
      onCardClick={handleCardClick}
      onRefresh={handleRefresh}
      onDelete={handleDelete}
    />
  );
}
