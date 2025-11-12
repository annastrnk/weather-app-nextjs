import type { City } from '@/types/weather';
import Card, { CardHeader } from '@/components/ui/card/Card';
import styles from './CityCard.module.scss';

interface CityCardLoadingProps {
  city: City;
}

export default function CityCardLoading({ city }: CityCardLoadingProps) {
  return (
    <Card isLoading>
      <CardHeader>
        <div className={styles.cityInfo}>
          <h3>{city.name}</h3>
          <span className={styles.country}>{city.country}</span>
        </div>
      </CardHeader>
      <div className={styles.skeleton} />
    </Card>
  );
}

