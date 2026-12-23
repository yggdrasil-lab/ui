/**
 * Unregisters stale service worker registrations without calling register()
 * and without wiping CacheStorage.
 */
export declare function unregisterStaleServiceWorkers(onError?: (error: unknown) => void): Promise<number>;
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
/**
 * Registers a production service worker on window 'load' (or immediately when already loaded).
 * Returns a cleanup function that removes the pending 'load' listener.
 */
export declare function registerProductionServiceWorker(options?: RegisterProductionSwOptions): () => void;
