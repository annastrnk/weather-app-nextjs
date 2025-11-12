import {
  loadCitiesFromStorage,
  saveCitiesToStorage,
  clearCitiesFromStorage,
} from '../localStorage';
import type { City } from '@/types/weather';

const mockCities: City[] = [
  {
    id: '1',
    name: 'New York',
    country: 'US',
    coord: { lat: 40.7128, lon: -74.006 },
    addedAt: 1234567890,
  },
  {
    id: '2',
    name: 'London',
    country: 'GB',
    coord: { lat: 51.5074, lon: -0.1278 },
    addedAt: 1234567891,
  },
];

describe('localStorage utilities', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe('loadCitiesFromStorage', () => {
    it('should return empty array when localStorage is empty', () => {
      const cities = loadCitiesFromStorage();
      expect(cities).toEqual([]);
    });

    it('should return cities from localStorage', () => {
      localStorage.setItem('weather-app-cities', JSON.stringify(mockCities));
      const cities = loadCitiesFromStorage();
      expect(cities).toEqual(mockCities);
    });

    it('should return empty array on JSON parse error', () => {
      localStorage.setItem('weather-app-cities', 'invalid json');
      const consoleSpy = jest.spyOn(console, 'error').mockImplementation();
      const originalEnv = process.env.NODE_ENV;
      process.env.NODE_ENV = 'development';
      
      const cities = loadCitiesFromStorage();
      expect(cities).toEqual([]);
      expect(consoleSpy).toHaveBeenCalled();
      
      consoleSpy.mockRestore();
      process.env.NODE_ENV = originalEnv;
    });
  });

  describe('saveCitiesToStorage', () => {
    it('should save cities to localStorage', () => {
      saveCitiesToStorage(mockCities);
      const stored = localStorage.getItem('weather-app-cities');
      expect(stored).toBe(JSON.stringify(mockCities));
    });

    it('should handle empty array', () => {
      saveCitiesToStorage([]);
      const stored = localStorage.getItem('weather-app-cities');
      expect(stored).toBe('[]');
    });
  });

  describe('clearCitiesFromStorage', () => {
    it('should remove cities from localStorage', () => {
      localStorage.setItem('weather-app-cities', JSON.stringify(mockCities));
      clearCitiesFromStorage();
      const stored = localStorage.getItem('weather-app-cities');
      expect(stored).toBeNull();
    });
  });
});

