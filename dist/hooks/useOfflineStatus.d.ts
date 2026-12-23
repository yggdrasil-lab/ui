/**
 * Reads navigator.onLine safely and returns true when the browser reports offline.
 * Returns false in environments without navigator.onLine.
 */
export declare function readNavigatorOffline(): boolean;
/**
 * Subscribes to window online/offline events and returns true while offline.
 */
export declare function useOfflineStatus(): boolean;
