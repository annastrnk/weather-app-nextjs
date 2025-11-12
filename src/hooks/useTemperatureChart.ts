import { useMemo } from 'react';
import { useGetHourlyForecastQuery } from '@/services/weatherApi';
import { formatTime } from '@/utils/weather';

interface UseTemperatureChartProps {
  lat: number;
  lon: number;
}

export const useTemperatureChart = ({ lat, lon }: UseTemperatureChartProps) => {
  const { data: forecast, isLoading, isError } = useGetHourlyForecastQuery({
    lat,
    lon,
  });

  const chartData = useMemo(() => {
    if (!forecast) return [];

    const now = new Date();
    const next24Hours = new Date(now);
    next24Hours.setHours(now.getHours() + 24);

    return forecast.list
      .filter((item) => {
        const itemDate = new Date(item.dt * 1000);
        return itemDate >= now && itemDate <= next24Hours;
      })
      .slice(0, 8) 
      .map((item) => ({
        time: formatTime(item.dt, 0),
        temperature: Math.round(item.main.temp),
        feels_like: Math.round(item.main.feels_like),
      }));
  }, [forecast]);

  return {
    chartData,
    isLoading,
    isError,
  };
};

