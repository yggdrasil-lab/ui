/**
 * Requests persistent browser storage via navigator.storage.
 * Checks persisted() first when available, then invokes persist().
 * Returns false cleanly when unsupported or rejected.
 */
export async function requestPersistentStorage(): Promise<boolean> {
  if (typeof navigator === 'undefined' || !navigator.storage) {
    return false;
  }

  try {
    if (typeof navigator.storage.persisted === 'function') {
      const alreadyPersisted = await navigator.storage.persisted();
      if (alreadyPersisted) {
        return true;
      }
    }

    if (typeof navigator.storage.persist !== 'function') {
      return false;
    }

    return Boolean(await navigator.storage.persist());
  } catch {
    return false;
  }
}
