import classNames from 'classnames';
import styles from './WeatherMetric.module.scss';

interface WeatherMetricProps {
  label: string;
  value: string;
  variant?: 'card' | 'item';
}

export default function WeatherMetric({
  label,
  value,
  variant = 'card',
}: WeatherMetricProps) {
  const metricClass = classNames(styles.metric, {
    [styles.item]: variant === 'item',
    [styles.card]: variant === 'card',
  });

  return (
    <div className={metricClass}>
      <span className={styles.label}>{label}</span>
      <span className={styles.value}>{value}</span>
    </div>
  );
}

