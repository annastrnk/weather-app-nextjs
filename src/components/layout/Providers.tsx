'use client';

import { Provider } from 'react-redux';
import { store } from '@/store/store';
import { Toaster } from 'react-hot-toast';
import ErrorBoundary from '@/components/ErrorBoundary';
import { TOAST_DURATION, TOAST_POSITION } from '@/constants/app';

export default function Providers({ children }: { children: React.ReactNode}) {
  return (
    <ErrorBoundary>
      <Provider store={store}>
        <Toaster
          position={TOAST_POSITION}
          toastOptions={{
            duration: TOAST_DURATION,
            style: {
              background: '#333',
              color: '#fff',
            },
            success: {
              iconTheme: {
                primary: '#4ade80',
                secondary: '#fff',
              },
            },
            error: {
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
        {children}
      </Provider>
    </ErrorBoundary>
  );
}

