'use client';

import CityCard from '@/components/features/city-card/CityCard';
import CitySearch from '@/components/features/city-search/CitySearch';
import { useCityManagement } from '@/hooks/useCityManagement';
import HomeHeader from './HomeHeader';
import EmptyState from './EmptyState';
import styles from '@/app/page.module.scss';

export default function HomeContent() {
  const { cities, addCity, removeCity } = useCityManagement();

  return (
    <>
      <HomeHeader />
      <CitySearch onAddCity={addCity} />

      {cities.length === 0 ? (
        <EmptyState />
      ) : (
        <div className={styles.grid}>
          {cities.map((city) => (
            <CityCard key={city.id} city={city} onDelete={removeCity} />
          ))}
        </div>
      )}
    </>
  );
}

