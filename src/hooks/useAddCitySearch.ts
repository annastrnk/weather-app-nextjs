import { useState, useCallback, useEffect, useRef } from 'react';
import { useLazySearchCitiesQuery } from '@/services/weatherApi';
import type { City, CitySearchResult } from '@/types/weather';
import { useDebounce } from './useDebounce';
import { SEARCH_DEBOUNCE_MS, MIN_SEARCH_LENGTH } from '@/constants/app';

interface UseAddCitySearchProps {
  onAddCity: (city: City) => boolean;
}

export const useAddCitySearch = ({ onAddCity }: UseAddCitySearchProps) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [triggerSearch, { data: suggestions, isLoading }] =
    useLazySearchCitiesQuery();
  const debouncedSearchTerm = useDebounce(searchTerm, SEARCH_DEBOUNCE_MS);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (debouncedSearchTerm.trim().length >= MIN_SEARCH_LENGTH) {
      triggerSearch({ query: debouncedSearchTerm });
    }
  }, [debouncedSearchTerm, triggerSearch]);

  useEffect(() => {
    setShowSuggestions(debouncedSearchTerm.trim().length >= MIN_SEARCH_LENGTH);
  }, [debouncedSearchTerm]);


  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        containerRef.current &&
        !containerRef.current.contains(event.target as Node)
      ) {
        setShowSuggestions(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleSelectCity = useCallback(
    (result: CitySearchResult) => {
      const city: City = {
        id: `${result.lat}-${result.lon}`,
        name: result.name,
        country: result.country,
        coord: {
          lat: result.lat,
          lon: result.lon,
        },
        addedAt: Date.now(),
      };

      const success = onAddCity(city);
      if (success) {
        setSearchTerm('');
        setShowSuggestions(false);
      }
    },
    [onAddCity]
  );

  const handleSubmit = useCallback(
    (e: React.FormEvent) => {
      e.preventDefault();
      if (suggestions && suggestions.length > 0) {
        handleSelectCity(suggestions[0]);
      }
    },
    [suggestions, handleSelectCity]
  );

  return {
    searchTerm,
    setSearchTerm,
    showSuggestions,
    suggestions,
    isLoading,
    containerRef,
    handleSelectCity,
    handleSubmit,
  };
};

