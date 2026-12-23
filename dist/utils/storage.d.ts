/**
 * Requests persistent browser storage via navigator.storage.
 * Checks persisted() first when available, then invokes persist().
 * Returns false cleanly when unsupported or rejected.
 */
export declare function requestPersistentStorage(): Promise<boolean>;
