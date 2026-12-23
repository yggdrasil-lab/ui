import { useEffect, useState } from 'react';

/**
 * Reads navigator.onLine safely and returns true when the browser reports offline.
 * Returns false in environments without navigator.onLine.
 */
export function readNavigatorOffline(): boolean {
  if (typeof navigator === 'undefined' || typeof navigator.onLine !== 'boolean') {
    return false;
  }
  return !navigator.onLine;
}

/**
 * Subscribes to window online/offline events and returns true while offline.
 */
export function useOfflineStatus(): boolean {
  const [isOffline, setIsOffline] = useState<boolean>(() => readNavigatorOffline());

  useEffect(() => {
    if (typeof window === 'undefined') {
      return;
    }

    setIsOffline(readNavigatorOffline());

    const handleOnline = () => setIsOffline(false);
    const handleOffline = () => setIsOffline(true);

    window.addEventListener('online', handleOnline);
    window.addEventListener('offline', handleOffline);

    return () => {
      window.removeEventListener('online', handleOnline);
      window.removeEventListener('offline', handleOffline);
    };
  }, []);

  return isOffline;
}
