import { FetchBaseQueryError } from '@reduxjs/toolkit/query';
import { SerializedError } from '@reduxjs/toolkit';

export interface ApiErrorInfo {
  message: string;
  status?: number;
  canRetry: boolean;
}

export const parseApiError = (
  error: FetchBaseQueryError | SerializedError | undefined
): ApiErrorInfo => {
  if (!error) {
    return {
      message: 'An unexpected error occurred',
      canRetry: true,
    };
  }

  if ('status' in error) {
    const status = typeof error.status === 'number' ? error.status : 0;

    switch (status) {
      case 404:
        return {
          message: 'City not found. Please check the city name.',
          status: 404,
          canRetry: false,
        };
      case 401:
        return {
          message: 'Invalid API key. Please check your configuration.',
          status: 401,
          canRetry: false,
        };
      case 429:
        return {
          message: 'Rate limit exceeded. Please try again in a few minutes.',
          status: 429,
          canRetry: true,
        };
      case 500:
      case 502:
      case 503:
      case 504:
        return {
          message: 'Server error. Please try again later.',
          status,
          canRetry: true,
        };
      default:
        if (error.status === 'FETCH_ERROR') {
          return {
            message: 'Network error. Please check your internet connection.',
            canRetry: true,
          };
        }
        return {
          message: 'Failed to load data. Please try again.',
          status,
          canRetry: true,
        };
    }
  }

  return {
    message: error.message || 'An unexpected error occurred',
    canRetry: true,
  };
};

export const getErrorMessage = (
  error: FetchBaseQueryError | SerializedError | undefined,
  defaultMessage = 'An error occurred'
): string => {
  return parseApiError(error).message || defaultMessage;
};

export const canRetry = (
  error: FetchBaseQueryError | SerializedError | undefined
): boolean => {
  return parseApiError(error).canRetry;
};

