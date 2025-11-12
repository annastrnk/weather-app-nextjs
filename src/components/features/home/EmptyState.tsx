import CloudIcon from '@/components/icons/CloudIcon';
import styles from '@/app/page.module.scss';

export default function EmptyState() {
  return (
    <div className={styles.emptyState}>
      <CloudIcon />
      <h2>No cities added yet</h2>
      <p>Search and add cities to see their weather</p>
    </div>
  );
}

