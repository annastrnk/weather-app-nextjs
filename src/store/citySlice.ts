import { createSlice, PayloadAction } from '@reduxjs/toolkit';
import type { City } from '@/types/weather';

interface CityState {
  cities: City[];
}

const initialState: CityState = {
  cities: [],
};

const citySlice = createSlice({
  name: 'city',
  initialState,
  reducers: {
    setCities: (state, action: PayloadAction<City[]>) => {
      state.cities = action.payload;
    },
    addCity: (state, action: PayloadAction<City>) => {
      const exists = state.cities.some((city) => city.id === action.payload.id);
      if (!exists) {
        state.cities.unshift(action.payload);
      }
    },
    removeCity: (state, action: PayloadAction<string>) => {
      state.cities = state.cities.filter((city) => city.id !== action.payload);
    },
    updateCity: (state, action: PayloadAction<City>) => {
      const index = state.cities.findIndex(
        (city) => city.id === action.payload.id
      );
      if (index !== -1) {
        state.cities[index] = action.payload;
      }
    },
  },
});

export const { setCities, addCity, removeCity, updateCity } =
  citySlice.actions;
export default citySlice.reducer;

