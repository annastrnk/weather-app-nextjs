import { useEffect, useCallback } from 'react';
import { useAppDispatch, useAppSelector } from '@/store/hooks';
import { setCities, addCity, removeCity } from '@/store/citySlice';
import {
  loadCitiesFromStorage,
  saveCitiesToStorage,
} from '@/utils/localStorage';
import { useDebounce } from './useDebounce';
import type { City } from '@/types/weather';
import { DEFAULT_CITIES, STORAGE_DEBOUNCE_MS } from '@/constants/app';
import { showCityToast } from '@/utils/toast';

export const useCityManagement = () => {
  const dispatch = useAppDispatch();
  const cities = useAppSelector((state) => state.city.cities);

  useEffect(() => {
    const stored = loadCitiesFromStorage();
    if (stored.length > 0) {
      dispatch(setCities(stored));
    } else {
      const defaultCitiesWithTimestamp = DEFAULT_CITIES.map((city) => ({
        ...city,
        addedAt: Date.now(),
      }));
      dispatch(setCities(defaultCitiesWithTimestamp));
    }
  }, [dispatch]);

  const debouncedCities = useDebounce(cities, STORAGE_DEBOUNCE_MS);

  useEffect(() => {
    if (debouncedCities.length > 0) {
      saveCitiesToStorage(debouncedCities);
    }
  }, [debouncedCities]);

  const handleAddCity = useCallback(
    (city: City) => {
      const exists = cities.some((c) => c.id === city.id);
      if (exists) {
        showCityToast.alreadyExists();
        return false;
      }
      dispatch(addCity(city));
      showCityToast.added(city.name);
      return true;
    },
    [cities, dispatch]
  );

  const handleRemoveCity = useCallback(
    (cityId: string, cityName: string) => {
      dispatch(removeCity(cityId));
      showCityToast.removed(cityName);
    },
    [dispatch]
  );

  return {
    cities,
    addCity: handleAddCity,
    removeCity: handleRemoveCity,
  };
};

