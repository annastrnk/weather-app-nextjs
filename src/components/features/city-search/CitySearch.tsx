'use client';

import type { City, CitySearchResult } from '@/types/weather';
import Input from '@/components/ui/input/Input';
import Button from '@/components/ui/button/Button';
import { useAddCitySearch } from '@/hooks/useAddCitySearch';
import { MIN_SEARCH_LENGTH, MAX_SEARCH_LENGTH } from '@/constants/app';
import styles from './CitySearch.module.scss';

interface CitySearchProps {
  onAddCity: (city: City) => boolean;
}

export default function CitySearch({ onAddCity }: CitySearchProps) {
  const {
    searchTerm,
    setSearchTerm,
    showSuggestions,
    suggestions,
    isLoading,
    containerRef,
    handleSelectCity,
    handleSubmit,
  } = useAddCitySearch({ onAddCity });

  const renderSuggestions = () => {
    if (isLoading) {
      return <div className={styles.loading}>Searching...</div>;
    }

    if (!suggestions || suggestions.length === 0) {
      return <div className={styles.noResults}>No cities found</div>;
    }

    return suggestions.map((result: CitySearchResult) => (
      <button
        key={`${result.lat}-${result.lon}`}
        type="button"
        className={styles.suggestionItem}
        onClick={() => handleSelectCity(result)}
        onKeyDown={(e) => e.key === 'Enter' && handleSelectCity(result)}
        aria-label={`Add ${result.name}, ${result.country}`}
      >
        <span className={styles.cityName}>{result.name}</span>
        <span className={styles.cityDetails}>
          {result.state && `${result.state}, `}
          {result.country}
        </span>
      </button>
    ));
  };

  return (
    <div className={styles.container} ref={containerRef}>
      <form onSubmit={handleSubmit} className={styles.searchWrapper}>
            <Input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder="Search for a city..."
              minLength={MIN_SEARCH_LENGTH}
              maxLength={MAX_SEARCH_LENGTH}
              required
              aria-label="City search input"
              aria-disabled={isLoading}
            />
            <Button
              type="submit"
              disabled={
                isLoading || searchTerm.length < MIN_SEARCH_LENGTH || !suggestions || suggestions.length === 0
              }
              aria-label="Add selected city"
            >
          Add
        </Button>
      </form>

      {showSuggestions && (
        <div className={styles.suggestions}>
          {renderSuggestions()}
        </div>
      )}
    </div>
  );
}

