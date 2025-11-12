'use client';

import classNames from 'classnames';
import styles from './Input.module.scss';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
  hasError?: boolean;
  hasResults?: boolean;
}

export default function Input({
  hasError,
  hasResults,
  className,
  ...props
}: InputProps) {
  return (
    <input
      className={classNames(
        styles.input,
        {
          [styles.error]: hasError,
          [styles.hasResults]: hasResults,
        },
        className
      )}
      {...props}
    />
  );
}

