import cityReducer, { setCities, addCity, removeCity, updateCity } from '../citySlice';
import type { City } from '@/types/weather';

const mockCity1: City = {
  id: '1',
  name: 'New York',
  country: 'US',
  coord: { lat: 40.7128, lon: -74.006 },
  addedAt: 1234567890,
};

const mockCity2: City = {
  id: '2',
  name: 'London',
  country: 'GB',
  coord: { lat: 51.5074, lon: -0.1278 },
  addedAt: 1234567891,
};

describe('citySlice', () => {
  const initialState = {
    cities: [],
  };

  it('should return initial state', () => {
    expect(cityReducer(undefined, { type: 'unknown' })).toEqual(initialState);
  });

  describe('setCities', () => {
    it('should set cities', () => {
      const actual = cityReducer(initialState, setCities([mockCity1, mockCity2]));
      expect(actual.cities).toEqual([mockCity1, mockCity2]);
    });

    it('should replace existing cities', () => {
      const existingState = { cities: [mockCity1] };
      const actual = cityReducer(existingState, setCities([mockCity2]));
      expect(actual.cities).toEqual([mockCity2]);
    });
  });

  describe('addCity', () => {
    it('should add a new city', () => {
      const actual = cityReducer(initialState, addCity(mockCity1));
      expect(actual.cities).toHaveLength(1);
      expect(actual.cities[0]).toEqual(mockCity1);
    });

    it('should add new city at the beginning of the list', () => {
      const existingState = { cities: [mockCity1] };
      const actual = cityReducer(existingState, addCity(mockCity2));
      expect(actual.cities).toHaveLength(2);
      expect(actual.cities[0]).toEqual(mockCity2);  
      expect(actual.cities[1]).toEqual(mockCity1); 
    });

    it('should not add duplicate city', () => {
      const existingState = { cities: [mockCity1] };
      const actual = cityReducer(existingState, addCity(mockCity1));
      expect(actual.cities).toHaveLength(1);
    });
  });

  describe('removeCity', () => {
    it('should remove a city by id', () => {
      const existingState = { cities: [mockCity1, mockCity2] };
      const actual = cityReducer(existingState, removeCity('1'));
      expect(actual.cities).toHaveLength(1);
      expect(actual.cities[0].id).toBe('2');
    });

    it('should handle removing non-existent city', () => {
      const existingState = { cities: [mockCity1] };
      const actual = cityReducer(existingState, removeCity('999'));
      expect(actual.cities).toHaveLength(1);
    });
  });

  describe('updateCity', () => {
    it('should update an existing city', () => {
      const existingState = { cities: [mockCity1] };
      const updatedCity = { ...mockCity1, name: 'New York City' };
      const actual = cityReducer(existingState, updateCity(updatedCity));
      expect(actual.cities[0].name).toBe('New York City');
    });

    it('should not add city if it does not exist', () => {
      const existingState = { cities: [mockCity1] };
      const actual = cityReducer(existingState, updateCity(mockCity2));
      expect(actual.cities).toHaveLength(1);
      expect(actual.cities[0].id).toBe('1');
    });
  });
});

