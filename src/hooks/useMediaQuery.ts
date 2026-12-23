import { useEffect, useState } from 'react';

export const DESKTOP_MEDIA_QUERY = '(min-width: 1024px)';

function getMediaQueryList(query: string): MediaQueryList | null {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return null;
  }
  return window.matchMedia(query);
}

/**
 * SSR- and JSDOM-safe hook subscribing to a CSS media query via window.matchMedia.
 * Supports both modern addEventListener('change') and legacy addListener/removeListener.
 */
export function useMediaQuery(query: string, fallback = false): boolean {
  const [matches, setMatches] = useState<boolean>(
    () => getMediaQueryList(query)?.matches ?? fallback
  );

  useEffect(() => {
    const mediaQueryList = getMediaQueryList(query);
    if (!mediaQueryList) {
      setMatches(fallback);
      return;
    }

    setMatches(mediaQueryList.matches);
    const onChange = (event: MediaQueryListEvent) => {
      setMatches(event.matches);
    };

    if (typeof mediaQueryList.addEventListener === 'function') {
      mediaQueryList.addEventListener('change', onChange);
      return () => {
        mediaQueryList.removeEventListener('change', onChange);
      };
    }

    if (typeof mediaQueryList.addListener === 'function') {
      mediaQueryList.addListener(onChange);
      return () => {
        mediaQueryList.removeListener(onChange);
      };
    }

    return undefined;
  }, [query, fallback]);

  return matches;
}

/**
 * Convenience hook tracking the canonical desktop breakpoint (min-width: 1024px).
 */
export function useIsDesktop(fallback = false): boolean {
  return useMediaQuery(DESKTOP_MEDIA_QUERY, fallback);
}
