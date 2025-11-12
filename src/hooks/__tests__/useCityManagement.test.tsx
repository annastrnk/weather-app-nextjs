import { renderHook, act } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import { useCityManagement } from '../useCityManagement';
import cityReducer from '@/store/citySlice';
import { weatherApi } from '@/services/weatherApi';
import type { City } from '@/types/weather';
import { ReactNode } from 'react';

jest.mock('react-hot-toast', () => ({
  __esModule: true,
  default: {
    success: jest.fn(),
    error: jest.fn(),
  },
}));

const createMockStore = () => {
  return configureStore({
    reducer: {
      city: cityReducer,
      [weatherApi.reducerPath]: weatherApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(weatherApi.middleware),
  });
};

const mockCity: City = {
  id: '1',
  name: 'Paris',
  country: 'FR',
  coord: { lat: 48.8566, lon: 2.3522 },
  addedAt: Date.now(),
};

describe('useCityManagement', () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it('should initialize with default cities when localStorage is empty', () => {
    const store = createMockStore();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useCityManagement(), { wrapper });

    expect(result.current.cities).toHaveLength(3);
    expect(result.current.cities[0].name).toBe('New York');
    expect(result.current.cities[1].name).toBe('London');
    expect(result.current.cities[2].name).toBe('Tokyo');
  });

  it('should add a new city', async () => {
    const store = createMockStore();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useCityManagement(), { wrapper });

    act(() => {
      result.current.addCity(mockCity);
    });

    expect(result.current.cities).toHaveLength(4);
    expect(result.current.cities[0].name).toBe('Paris');
  });

  it('should not add duplicate city', async () => {
    const store = createMockStore();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useCityManagement(), { wrapper });

    act(() => {
      result.current.addCity(mockCity);
    });

    const citiesCountAfterFirst = result.current.cities.length;

    act(() => {
      const success = result.current.addCity(mockCity);
      expect(success).toBe(false);
    });

    expect(result.current.cities).toHaveLength(citiesCountAfterFirst);
  });

  it('should remove a city', async () => {
    const store = createMockStore();
    const wrapper = ({ children }: { children: ReactNode }) => (
      <Provider store={store}>{children}</Provider>
    );

    const { result } = renderHook(() => useCityManagement(), { wrapper });

    act(() => {
      result.current.addCity(mockCity);
    });

    const cityCountBefore = result.current.cities.length;

    act(() => {
      result.current.removeCity(mockCity.id, mockCity.name);
    });

    expect(result.current.cities).toHaveLength(cityCountBefore - 1);
  });
});

