import type { City } from '@/types/weather';
import { STORAGE_KEY } from '@/constants/app';

export const loadCitiesFromStorage = (): City[] => {
  if (typeof window === 'undefined') {
    return [];
  }

  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (!stored) {
      return [];
    }
    return JSON.parse(stored) as City[];
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Error loading cities from localStorage:', error);
    }
    return [];
  }
};

export const saveCitiesToStorage = (cities: City[]): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(cities));
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Error saving cities to localStorage:', error);
    }
  }
};

export const clearCitiesFromStorage = (): void => {
  if (typeof window === 'undefined') {
    return;
  }

  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    if (process.env.NODE_ENV === 'development') {
      console.error('Error clearing cities from localStorage:', error);
    }
  }
};

