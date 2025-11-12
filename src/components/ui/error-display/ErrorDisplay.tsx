'use client';

import Button from '../button/Button';
import styles from './ErrorDisplay.module.scss';

interface ErrorDisplayProps {
  message: string;
  onRetry?: () => void;
  canRetry?: boolean;
  className?: string;
}

export default function ErrorDisplay({
  message,
  onRetry,
  canRetry = true,
  className,
}: ErrorDisplayProps) {
  return (
    <div className={`${styles.container} ${className || ''}`}>
      <div className={styles.icon}>⚠️</div>
      <p className={styles.message}>{message}</p>
      {canRetry && onRetry && (
        <Button onClick={onRetry} variant="secondary" size="sm">
          Try Again
        </Button>
      )}
    </div>
  );
}

