import { unregisterServiceWorkers } from './cacheReset';

/**
 * Unregisters stale service worker registrations without calling register()
 * and without wiping CacheStorage.
 */
export async function unregisterStaleServiceWorkers(
  onError?: (error: unknown) => void
): Promise<number> {
  return unregisterServiceWorkers({ clearCaches: false, onError });
}

export interface RegisterProductionSwOptions {
  /**
   * URL of the service worker script.
   * Default: '/sw.js'
   */
  swUrl?: string;
  /**
   * Whether the app is running in production mode. Registration is skipped when false.
   * Default: false
   */
  isProd?: boolean;
  /**
   * Callback invoked once registration succeeds.
   */
  onRegistered?: (registration: ServiceWorkerRegistration) => void;
  /**
   * Callback invoked if registration fails.
   */
  onError?: (error: unknown) => void;
}

function canRegisterServiceWorker(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof navigator !== 'undefined' &&
    'serviceWorker' in navigator &&
    Boolean(navigator.serviceWorker) &&
    typeof navigator.serviceWorker.register === 'function'
  );
}

/**
 * Registers a production service worker on window 'load' (or immediately when already loaded).
 * Returns a cleanup function that removes the pending 'load' listener.
 */
export function registerProductionServiceWorker(
  options: RegisterProductionSwOptions = {}
): () => void {
  const { swUrl = '/sw.js', isProd = false, onRegistered, onError } = options;
  if (!isProd || !canRegisterServiceWorker()) {
    return () => {};
  }

  const register = () => {
    void navigator.serviceWorker
      .register(swUrl)
      .then((reg) => onRegistered?.(reg))
      .catch((error: unknown) => onError?.(error));
  };

  if (typeof document !== 'undefined' && document.readyState === 'complete') {
    register();
    return () => {};
  }

  window.addEventListener('load', register);
  return () => {
    window.removeEventListener('load', register);
  };
}
