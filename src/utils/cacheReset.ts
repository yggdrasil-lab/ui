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

function shouldPreserveCache(key: string, preservePrefixes: string[]): boolean {
  return preservePrefixes.some((prefix) => key.startsWith(prefix));
}

function reportSwError(error: unknown, onError?: (error: unknown) => void): void {
  if (onError) {
    onError(error);
    return;
  }
  console.error('[yggdrasil-ui] Service worker unregister failed:', error);
}

/**
 * Enumerates and deletes CacheStorage entries in the current browser origin,
 * optionally skipping cache keys matching any prefix in preservePrefixes.
 * Returns the number of caches successfully deleted, or 0 on error or when unavailable.
 */
export async function clearBrowserCaches(
  options: ClearBrowserCachesOptions = {}
): Promise<number> {
  if (
    typeof window === 'undefined' ||
    !('caches' in window) ||
    !window.caches ||
    typeof window.caches.keys !== 'function' ||
    typeof window.caches.delete !== 'function'
  ) {
    return 0;
  }

  const preservePrefixes = (options.preservePrefixes ?? []).filter(
    (prefix) => prefix.length > 0
  );

  try {
    const keys = await window.caches.keys();
    const keysToDelete =
      preservePrefixes.length > 0
        ? keys.filter((key) => !shouldPreserveCache(key, preservePrefixes))
        : keys;

    const results = await Promise.allSettled(
      keysToDelete.map((key) => window.caches.delete(key))
    );
    return results.filter(
      (result) => result.status === 'fulfilled' && result.value === true
    ).length;
  } catch {
    return 0;
  }
}

async function unregisterAllRegistrations(
  onError?: (error: unknown) => void
): Promise<number> {
  if (
    typeof navigator === 'undefined' ||
    !('serviceWorker' in navigator) ||
    !navigator.serviceWorker ||
    typeof navigator.serviceWorker.getRegistrations !== 'function'
  ) {
    return 0;
  }

  const registrations = await navigator.serviceWorker.getRegistrations();
  const results = await Promise.allSettled(
    registrations.map((reg) =>
      typeof reg?.unregister === 'function'
        ? reg.unregister()
        : Promise.resolve(false)
    )
  );

  let unregisteredCount = 0;
  for (const result of results) {
    if (result.status === 'rejected') {
      reportSwError(result.reason, onError);
    } else if (result.value === true) {
      unregisteredCount += 1;
    }
  }
  return unregisteredCount;
}

/**
 * Unregisters all active Service Worker registrations and optionally clears CacheStorage entries.
 * Reports rejected unregister attempts via onError (or console.error when omitted).
 * Returns the number of registrations unregistered, or 0 on error or when unavailable.
 */
export async function unregisterServiceWorkers(
  options: UnregisterServiceWorkersOptions = {}
): Promise<number> {
  const { clearCaches = true, preservePrefixes, onError } = options;
  let unregisteredCount = 0;

  try {
    unregisteredCount = await unregisterAllRegistrations(onError);
  } catch (error) {
    reportSwError(error, onError);
    unregisteredCount = 0;
  }

  if (clearCaches !== false) {
    await clearBrowserCaches({ preservePrefixes });
  }
  return unregisteredCount;
}

/**
 * Unregisters all Service Workers, clears all browser CacheStorage entries,
 * and reloads the current window to fetch fresh assets from the network.
 */
export async function resetClientCacheAndReload(): Promise<void> {
  await unregisterServiceWorkers();
  await clearBrowserCaches();
  if (typeof window !== 'undefined' && typeof window.location?.reload === 'function') {
    window.location.reload();
  }
}
