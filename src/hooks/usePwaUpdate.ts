import { useCallback, useEffect, useRef, useState, type MutableRefObject } from 'react';
import { clearBrowserCaches, resetClientCacheAndReload } from '../utils/cacheReset';

export const SW_UPDATE_POLL_INTERVAL_MS = 60 * 60 * 1000;

export interface UsePwaUpdateOptions {
  pollIntervalMs?: number;
  externalNeedRefresh?: boolean;
  onExternalNeedRefreshChange?: (needRefresh: boolean) => void;
  updateServiceWorker?: (reloadPage?: boolean) => Promise<void> | void;
  registration?: ServiceWorkerRegistration | null;
  clearCachesOnMount?: boolean;
  clearCachesOnApply?: boolean;
  preserveCachePrefixes?: string[];
}

export interface UsePwaUpdateResult {
  needRefresh: boolean;
  checkingForUpdate: boolean;
  updateCheckMessage: string | null;
  checkForUpdates: () => Promise<void>;
  applyUpdate: () => Promise<void>;
  dismissUpdate: () => void;
  hardReset: () => Promise<void>;
}

function waitForWorkerSettled(worker: ServiceWorker): Promise<void> {
  return new Promise<void>((resolve) => {
    const onStateChange = () => {
      if (
        worker.state === 'installed' ||
        worker.state === 'activated' ||
        worker.state === 'redundant'
      ) {
        worker.removeEventListener('statechange', onStateChange);
        resolve();
      }
    };
    worker.addEventListener('statechange', onStateChange);
  });
}

async function inspectRegistrationForUpdate(
  reg: ServiceWorkerRegistration,
  onNeedRefresh: () => void
): Promise<boolean> {
  await reg.update();
  if (reg.waiting) {
    onNeedRefresh();
    return true;
  }
  if (reg.installing) {
    await waitForWorkerSettled(reg.installing);
    if (reg.waiting) {
      onNeedRefresh();
      return true;
    }
  }
  return false;
}

function useTransientUpdateMessage() {
  const timerRef = useRef<number | undefined>(undefined);
  const [message, setMessage] = useState<string | null>(null);

  const showMessage = useCallback((msg: string) => {
    setMessage(msg);
    if (typeof window === 'undefined') return;
    if (timerRef.current !== undefined) {
      window.clearTimeout(timerRef.current);
    }
    timerRef.current = window.setTimeout(() => setMessage(null), 3500);
  }, []);

  const clearTimer = useCallback(() => {
    if (timerRef.current !== undefined && typeof window !== 'undefined') {
      window.clearTimeout(timerRef.current);
    }
  }, []);

  return { message, setMessage, showMessage, clearTimer };
}

function useSwRegistration(
  externalRegistration: ServiceWorkerRegistration | null | undefined,
  onWaitingFound: () => void
) {
  const registrationRef = useRef<ServiceWorkerRegistration | undefined>(
    externalRegistration ?? undefined
  );

  useEffect(() => {
    if (!externalRegistration) return;
    registrationRef.current = externalRegistration;
    if (externalRegistration.waiting) {
      onWaitingFound();
    }
  }, [externalRegistration, onWaitingFound]);

  const getRegistration = useCallback(async (): Promise<ServiceWorkerRegistration | undefined> => {
    if (registrationRef.current) {
      return registrationRef.current;
    }
    if (typeof navigator !== 'undefined' && 'serviceWorker' in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (reg) {
        registrationRef.current = reg;
        return reg;
      }
    }
    return undefined;
  }, []);

  return { getRegistration };
}

interface UseSwPollEffectOptions {
  clearCachesOnMount: boolean;
  preserveCachePrefixesRef: MutableRefObject<string[] | undefined>;
  triggerSilentUpdateCheck: () => Promise<void>;
  pollIntervalMs: number;
  clearTimer: () => void;
}

function useSwPollEffect({
  clearCachesOnMount,
  preserveCachePrefixesRef,
  triggerSilentUpdateCheck,
  pollIntervalMs,
  clearTimer,
}: UseSwPollEffectOptions): void {
  useEffect(() => {
    if (typeof window === 'undefined' || typeof document === 'undefined') return;
    if (clearCachesOnMount === true) {
      void clearBrowserCaches({ preservePrefixes: preserveCachePrefixesRef.current });
    }
    void triggerSilentUpdateCheck();

    const onVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        void triggerSilentUpdateCheck();
      }
    };

    document.addEventListener('visibilitychange', onVisibilityChange);
    const intervalId = window.setInterval(() => void triggerSilentUpdateCheck(), pollIntervalMs);

    return () => {
      document.removeEventListener('visibilitychange', onVisibilityChange);
      window.clearInterval(intervalId);
      clearTimer();
    };
  }, [clearCachesOnMount, preserveCachePrefixesRef, triggerSilentUpdateCheck, pollIntervalMs, clearTimer]);
}

function useControllerChangeReload(updateRequestedRef: MutableRefObject<boolean>): void {
  useEffect(() => {
    if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;
    let refreshing = false;
    const hadController = navigator.serviceWorker.controller !== null;
    const onControllerChange = () => {
      if ((!updateRequestedRef.current && !hadController) || refreshing) return;
      refreshing = true;
      window.location.reload();
    };
    navigator.serviceWorker.addEventListener('controllerchange', onControllerChange);
    return () => {
      navigator.serviceWorker.removeEventListener('controllerchange', onControllerChange);
    };
  }, [updateRequestedRef]);
}

function useUpdateActions(options: {
  getRegistration: () => Promise<ServiceWorkerRegistration | undefined>;
  onNeedRefresh: () => void;
  setCheckingForUpdate: (val: boolean) => void;
  setMessage: (msg: string | null) => void;
  showMessage: (msg: string) => void;
  clearCachesOnApply: boolean;
  preserveCachePrefixesRef: MutableRefObject<string[] | undefined>;
  updateRequestedRef: MutableRefObject<boolean>;
  updateServiceWorker?: (reloadPage?: boolean) => Promise<void> | void;
}) {
  const {
    getRegistration,
    onNeedRefresh,
    setCheckingForUpdate,
    setMessage,
    showMessage,
    clearCachesOnApply,
    preserveCachePrefixesRef,
    updateRequestedRef,
    updateServiceWorker,
  } = options;

  const triggerSilentUpdateCheck = useCallback(async () => {
    try {
      const reg = await getRegistration();
      if (reg) await inspectRegistrationForUpdate(reg, onNeedRefresh);
    } catch {
      // Ignore transient network errors during background/foreground SW checks
    }
  }, [getRegistration, onNeedRefresh]);

  const checkForUpdates = useCallback(async () => {
    setCheckingForUpdate(true);
    setMessage(null);
    try {
      const reg = await getRegistration();
      if (!reg) {
        showMessage('Up to date');
        return;
      }
      const found = await inspectRegistrationForUpdate(reg, onNeedRefresh);
      showMessage(found ? 'Update ready' : 'Up to date');
    } catch {
      showMessage('Update check failed');
    } finally {
      setCheckingForUpdate(false);
    }
  }, [getRegistration, onNeedRefresh, setCheckingForUpdate, setMessage, showMessage]);

  const applyUpdate = useCallback(async () => {
    updateRequestedRef.current = true;
    if (clearCachesOnApply !== false) {
      await clearBrowserCaches({ preservePrefixes: preserveCachePrefixesRef.current });
    }
    const reg = await getRegistration();
    reg?.waiting?.postMessage({ type: 'SKIP_WAITING' });
    if (updateServiceWorker) {
      await updateServiceWorker(true);
    } else if (typeof window !== 'undefined') {
      window.location.reload();
    }
  }, [clearCachesOnApply, getRegistration, preserveCachePrefixesRef, updateRequestedRef, updateServiceWorker]);

  return { triggerSilentUpdateCheck, checkForUpdates, applyUpdate };
}

export function usePwaUpdate(options: UsePwaUpdateOptions = {}): UsePwaUpdateResult {
  const {
    pollIntervalMs = SW_UPDATE_POLL_INTERVAL_MS,
    externalNeedRefresh,
    onExternalNeedRefreshChange,
    updateServiceWorker,
    registration: externalRegistration,
    clearCachesOnMount = false,
    clearCachesOnApply = true,
    preserveCachePrefixes,
  } = options;

  const preserveCachePrefixesRef = useRef<string[] | undefined>(preserveCachePrefixes);
  preserveCachePrefixesRef.current = preserveCachePrefixes;
  const updateRequestedRef = useRef<boolean>(false);
  const [internalNeedRefresh, setInternalNeedRefresh] = useState<boolean>(false);
  const [checkingForUpdate, setCheckingForUpdate] = useState<boolean>(false);
  const { message: updateCheckMessage, setMessage, showMessage, clearTimer } = useTransientUpdateMessage();

  const setNeedRefresh = useCallback(
    (next: boolean) => {
      setInternalNeedRefresh(next);
      onExternalNeedRefreshChange?.(next);
    },
    [onExternalNeedRefreshChange]
  );
  const onNeedRefresh = useCallback(() => setNeedRefresh(true), [setNeedRefresh]);
  const { getRegistration } = useSwRegistration(externalRegistration, onNeedRefresh);

  const { triggerSilentUpdateCheck, checkForUpdates, applyUpdate } = useUpdateActions({
    getRegistration,
    onNeedRefresh,
    setCheckingForUpdate,
    setMessage,
    showMessage,
    clearCachesOnApply,
    preserveCachePrefixesRef,
    updateRequestedRef,
    updateServiceWorker,
  });

  useSwPollEffect({
    clearCachesOnMount,
    preserveCachePrefixesRef,
    triggerSilentUpdateCheck,
    pollIntervalMs,
    clearTimer,
  });
  useControllerChangeReload(updateRequestedRef);

  const dismissUpdate = useCallback(() => setNeedRefresh(false), [setNeedRefresh]);
  const hardReset = useCallback(async () => resetClientCacheAndReload(), []);

  return {
    needRefresh: externalNeedRefresh ?? internalNeedRefresh,
    checkingForUpdate,
    updateCheckMessage,
    checkForUpdates,
    applyUpdate,
    dismissUpdate,
    hardReset,
  };
}
