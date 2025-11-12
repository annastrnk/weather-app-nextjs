import { fetchWeatherByCity } from '@/lib/serverWeatherApi';
import CityDetailView from '@/components/features/city-detail/CityDetailView';
import ErrorDisplay from '@/components/ui/error-display/ErrorDisplay';
import styles from './page.module.scss';

interface CityDetailPageProps {
  params: Promise<{ cityName: string }>;
}

export default async function CityDetailPage({ params }: CityDetailPageProps) {
  const { cityName } = await params;
  const decodedCityName = decodeURIComponent(cityName);

  const weather = await fetchWeatherByCity(decodedCityName);

  if (!weather) {
    return (
      <div className={styles.errorContainer}>
        <ErrorDisplay
          message={`Weather data not found for "${decodedCityName}". The city might not exist or there was an API error.`}
          canRetry={false}
        />
      </div>
    );
  }

  return <CityDetailView weather={weather} cityName={decodedCityName} />;
}

export async function generateStaticParams() {
  return [
    { cityName: 'London' },
    { cityName: 'New York' },
    { cityName: 'Tokyo' },
    { cityName: 'Paris' },
    { cityName: 'Berlin' },
  ];
}

export const revalidate = 300;
