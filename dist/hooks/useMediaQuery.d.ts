export declare const DESKTOP_MEDIA_QUERY = "(min-width: 1024px)";
/**
 * SSR- and JSDOM-safe hook subscribing to a CSS media query via window.matchMedia.
 * Supports both modern addEventListener('change') and legacy addListener/removeListener.
 */
export declare function useMediaQuery(query: string, fallback?: boolean): boolean;
/**
 * Convenience hook tracking the canonical desktop breakpoint (min-width: 1024px).
 */
export declare function useIsDesktop(fallback?: boolean): boolean;
