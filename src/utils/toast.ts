import toast from 'react-hot-toast';

export const showRefreshToast = {
  success: (cityName: string) =>
    toast.success(`Weather updated for ${cityName}`),
  error: (cityName: string) =>
    toast.error(`Failed to update weather for ${cityName}`),
};

export const showCityToast = {
  added: (cityName: string) =>
    toast.success(`${cityName} added successfully`),
  removed: (cityName: string) =>
    toast.success(`${cityName} removed from your list`),
  alreadyExists: () =>
    toast.error('City already exists in your list'),
};

export const showApiToast = {
  notFound: (cityName: string) =>
    toast.error(`City "${cityName}" not found`),
  unauthorized: () =>
    toast.error('Invalid API key. Please check your configuration.'),
  rateLimitExceeded: () =>
    toast.error('Rate limit exceeded. Please try again later.'),
  networkError: () =>
    toast.error('Network error. Please check your internet connection.'),
  genericError: (message?: string) =>
    toast.error(message || 'An unexpected error occurred'),
};

