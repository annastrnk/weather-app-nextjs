import { useRouter } from 'next/navigation';
import { useGetCurrentWeatherQuery } from '@/services/weatherApi';
import type { City } from '@/types/weather';

interface UseCityCardProps {
  city: City;
  onDelete: (cityId: string, cityName: string) => void;
}

export const useCityCard = ({ city, onDelete }: UseCityCardProps) => {
  const router = useRouter();
  const {
    data: weather,
    isLoading,
    isError,
    error,
    refetch,
    isFetching,
  } = useGetCurrentWeatherQuery(
    { city: city.name },
    {
      pollingInterval: 0,
      refetchOnMountOrArgChange: true,
    }
  );

  const handleCardClick = () => {
    if (!isLoading && !isError) {
      router.push(`/city/${encodeURIComponent(city.name)}`);
    }
  };

  const handleDelete = () => {
    onDelete(city.id, city.name);
  };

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
    handleCardClick,
    handleDelete,
    handleRefresh,
  };
};

