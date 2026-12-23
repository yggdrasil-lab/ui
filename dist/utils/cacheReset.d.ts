export interface ClearBrowserCachesOptions {
    /**
     * Cache key prefixes to preserve (skip deleting).
     * When omitted or empty, all caches are deleted.
     */
    preservePrefixes?: string[];
}
export interface UnregisterServiceWorkersOptions {
    /**
     * Whether to also clear CacheStorage entries after unregistering workers.
     * Default: true
     */
    clearCaches?: boolean;
    /**
     * Cache key prefixes to preserve when clearCaches is enabled.
     */
    preservePrefixes?: string[];
    /**
     * Optional callback invoked for each rejected unregister attempt or top-level error.
     * Falls back to console.error when omitted.
     */
    onError?: (error: unknown) => void;
}
/**
 * Enumerates and deletes CacheStorage entries in the current browser origin,
 * optionally skipping cache keys matching any prefix in preservePrefixes.
 * Returns the number of caches successfully deleted, or 0 on error or when unavailable.
 */
export declare function clearBrowserCaches(options?: ClearBrowserCachesOptions): Promise<number>;
/**
 * Unregisters all active Service Worker registrations and optionally clears CacheStorage entries.
 * Reports rejected unregister attempts via onError (or console.error when omitted).
 * Returns the number of registrations unregistered, or 0 on error or when unavailable.
 */
export declare function unregisterServiceWorkers(options?: UnregisterServiceWorkersOptions): Promise<number>;
/**
 * Unregisters all Service Workers, clears all browser CacheStorage entries,
 * and reloads the current window to fetch fresh assets from the network.
 */
export declare function resetClientCacheAndReload(): Promise<void>;
