import { useGetCurrentWeatherQuery } from '@/services/weatherApi';

interface UseCityDetailProps {
  cityName: string;
}

export const useCityDetail = ({ cityName }: UseCityDetailProps) => {
  const {
    data: weather,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetCurrentWeatherQuery(
    { city: cityName },
    {
      pollingInterval: 0,
      refetchOnMountOrArgChange: true,
    }
  );

  const handleRefresh = async (): Promise<void> => {
    try {
      await refetch().unwrap();
    } catch (error) {
      throw error;
    }
  };

  return {
    weather,
    isLoading,
    isError,
    error,
    isFetching,
    handleRefresh,
  };
};

