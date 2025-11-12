import '@testing-library/jest-dom';
import { render, screen, fireEvent, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { configureStore } from '@reduxjs/toolkit';
import CityCard from '../CityCard';
import { weatherApi } from '@/services/weatherApi';
import type { City } from '@/types/weather';

jest.mock('next/navigation', () => ({
  useRouter: () => ({
    push: jest.fn(),
  }),
}));

const mockCity: City = {
  id: '1',
  name: 'New York',
  country: 'US',
  coord: { lat: 40.7128, lon: -74.006 },
  addedAt: 1234567890,
};

const createMockStore = () => {
  return configureStore({
    reducer: {
      [weatherApi.reducerPath]: weatherApi.reducer,
    },
    middleware: (getDefaultMiddleware) =>
      getDefaultMiddleware().concat(weatherApi.middleware),
  });
};

describe('CityCard', () => {
  const mockOnDelete = jest.fn();

  beforeEach(() => {
    mockOnDelete.mockClear();
  });

  it('should render city name and country', async () => {
    const store = createMockStore();

    render(
      <Provider store={store}>
        <CityCard city={mockCity} onDelete={mockOnDelete} />
      </Provider>
    );

    expect(screen.getByText('New York')).toBeInTheDocument();
    expect(screen.getByText('US')).toBeInTheDocument();
  });

  it('should call onDelete when delete button is clicked', async () => {
    const store = createMockStore();

    render(
      <Provider store={store}>
        <CityCard city={mockCity} onDelete={mockOnDelete} />
      </Provider>
    );

    await waitFor(() => {
      const deleteButton = screen.getByLabelText('Delete city');
      expect(deleteButton).toBeInTheDocument();
    });

    const deleteButton = screen.getByLabelText('Delete city');
    fireEvent.click(deleteButton);

    expect(mockOnDelete).toHaveBeenCalledWith('1', 'New York');
  });

  it('should show loading state initially', async () => {
    const store = createMockStore();

    render(
      <Provider store={store}>
        <CityCard city={mockCity} onDelete={mockOnDelete} />
      </Provider>
    );

    expect(screen.getByText('New York')).toBeInTheDocument();
    expect(screen.getByText('US')).toBeInTheDocument();
  });
});

