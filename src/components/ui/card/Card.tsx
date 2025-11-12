'use client';

import classNames from 'classnames';
import styles from './Card.module.scss';

interface CardProps {
  children: React.ReactNode;
  onClick?: () => void;
  isLoading?: boolean;
  className?: string;
}

export default function Card({ children, onClick, isLoading, className }: CardProps) {
  return (
    <div
      className={classNames(
        styles.card,
        { [styles.clickable]: !!onClick, [styles.loading]: isLoading },
        className
      )}
      onClick={onClick}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onKeyDown={onClick ? (e) => e.key === 'Enter' && onClick() : undefined}
      aria-label={onClick ? 'View details' : undefined}
    >
      {children}
    </div>
  );
}

interface CardHeaderProps {
  children: React.ReactNode;
  className?: string;
}

export function CardHeader({ children, className }: CardHeaderProps) {
  return <div className={classNames(styles.header, className)}>{children}</div>;
}

interface CardContentProps {
  children: React.ReactNode;
  className?: string;
}

export function CardContent({ children, className }: CardContentProps) {
  return <div className={classNames(styles.content, className)}>{children}</div>;
}

interface CardActionsProps {
  children: React.ReactNode;
  className?: string;
}

export function CardActions({ children, className }: CardActionsProps) {
  return <div className={classNames(styles.actions, className)}>{children}</div>;
}

