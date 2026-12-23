import { default as React } from 'react';
/**
 * Returns true when an iOS Safari/WebKit user is viewing the app outside standalone mode
 * and has not dismissed the install banner.
 */
export declare function shouldShowIosInstallBanner(userAgent: string, isStandalone: boolean, dismissed: boolean): boolean;
export interface IosInstallBannerProps {
    appName: string;
    storageKey: string;
    title?: string;
    description?: string;
    forceVisible?: boolean;
    className?: string;
}
/**
 * Dismissible banner nudging iOS Safari users to install the PWA to their Home Screen
 * so WebKit preserves offline storage and session cookies longer.
 */
export declare const IosInstallBanner: React.FC<IosInstallBannerProps>;
