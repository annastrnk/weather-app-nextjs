import styles from '@/app/page.module.scss';

export default function HomeHeader() {
  return (
    <header className={styles.header}>
      <h1>Weather Dashboard</h1>
      <p>Track weather conditions in your favorite cities</p>
    </header>
  );
}

