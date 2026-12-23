import React, { useState } from 'react';
import { Smartphone } from 'lucide-react';
import { AlertBanner } from '../primitives/AlertBanner';
import { Button } from '../primitives/Button';

/**
 * Returns true when an iOS Safari/WebKit user is viewing the app outside standalone mode
 * and has not dismissed the install banner.
 */
export function shouldShowIosInstallBanner(
  userAgent: string,
  isStandalone: boolean,
  dismissed: boolean
): boolean {
  if (isStandalone || dismissed) return false;
  return /iPhone|iPad|iPod/i.test(userAgent) && /AppleWebKit/i.test(userAgent);
}

function readIsStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const nav = window.navigator as Navigator & { standalone?: boolean };
  if (nav.standalone === true) return true;
  if (typeof window.matchMedia === 'function') {
    return window.matchMedia('(display-mode: standalone)').matches;
  }
  return false;
}

function readDismissed(storageKey: string): boolean {
  try {
    if (typeof window === 'undefined' || !window.localStorage) return false;
    return window.localStorage.getItem(storageKey) === 'true';
  } catch {
    return false;
  }
}

function writeDismissed(storageKey: string): void {
  try {
    if (typeof window !== 'undefined' && window.localStorage) {
      window.localStorage.setItem(storageKey, 'true');
    }
  } catch {
    // Ignore storage failures in private browsing mode
  }
}

export interface IosInstallBannerProps {
  appName: string;
  storageKey: string;
  title?: string;
  description?: string;
  forceVisible?: boolean;
  className?: string;
}

const DEFAULT_DESCRIPTION =
  'Tap Share then Add to Home Screen so iOS keeps your offline data and session storage longer.';

/**
 * Dismissible banner nudging iOS Safari users to install the PWA to their Home Screen
 * so WebKit preserves offline storage and session cookies longer.
 */
export const IosInstallBanner: React.FC<IosInstallBannerProps> = ({
  appName,
  storageKey,
  title,
  description = DEFAULT_DESCRIPTION,
  forceVisible = false,
  className = '',
}) => {
  const [dismissed, setDismissed] = useState<boolean>(() =>
    forceVisible ? false : readDismissed(storageKey)
  );
  const userAgent = typeof navigator !== 'undefined' ? navigator.userAgent : '';
  const visible =
    !dismissed &&
    (forceVisible || shouldShowIosInstallBanner(userAgent, readIsStandalone(), false));

  if (!visible) return null;

  const handleDismiss = () => {
    setDismissed(true);
    if (!forceVisible) writeDismissed(storageKey);
  };

  return (
    <AlertBanner
      variant="info"
      title={title ?? `Install ${appName} on iPhone or iPad`}
      className={className}
      icon={<Smartphone className="w-4 h-4 text-sky-300" />}
      action={
        <Button variant="ghost" size="xs" className="min-h-[44px] sm:min-h-[34px]" onClick={handleDismiss}>
          Dismiss
        </Button>
      }
    >
      {description}
    </AlertBanner>
  );
};
