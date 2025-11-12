'use client';

import classNames from 'classnames';
import styles from './IconButton.module.scss';

interface IconButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'default' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon: React.ReactNode;
  'aria-label': string;
}

export default function IconButton({
  variant = 'default',
  size = 'md',
  icon,
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      className={classNames(
        styles.iconButton,
        styles[variant],
        styles[size],
        className
      )}
      {...props}
    >
      {icon}
    </button>
  );
}

