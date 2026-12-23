const AUTHENTIK_AUTH_URL_PATTERNS = [
  '/outpost.goauthentik.io/',
  '/flows/executor/',
  '/application/o/authorize/',
];

/**
 * Error thrown when an Authentik forward-auth session expiry or redirect is detected.
 */
export class SessionExpiredError extends Error {
  readonly status?: number;
  readonly contentType?: string;
  readonly url?: string;

  constructor(
    message = 'Authentik session expired',
    options?: { status?: number; contentType?: string; url?: string }
  ) {
    super(message);
    this.name = 'SessionExpiredError';
    this.status = options?.status;
    this.contentType = options?.contentType;
    this.url = options?.url;

    // Maintain proper prototype chain across transpilation targets
    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Type guard to check if an unknown error is a SessionExpiredError.
 */
export function isSessionExpiredError(error: unknown): error is SessionExpiredError {
  return (
    error instanceof SessionExpiredError ||
    (error instanceof Error && error.name === 'SessionExpiredError')
  );
}

/**
 * Error thrown when an API endpoint returns an unexpected HTML payload
 * (e.g. SPA fallback or reverse proxy routing error) without an Authentik redirect.
 */
export class ApiRoutingError extends Error {
  readonly status?: number;
  readonly contentType?: string;
  readonly url?: string;

  constructor(
    message = 'Unexpected HTML response from API endpoint',
    options?: { status?: number; contentType?: string; url?: string }
  ) {
    super(message);
    this.name = 'ApiRoutingError';
    this.status = options?.status;
    this.contentType = options?.contentType;
    this.url = options?.url;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Type guard to check if an unknown error is an ApiRoutingError.
 */
export function isApiRoutingError(error: unknown): error is ApiRoutingError {
  return (
    error instanceof ApiRoutingError ||
    (error instanceof Error && error.name === 'ApiRoutingError')
  );
}

/**
 * Returns true when the URL matches known Authentik outpost, flow, or OIDC authorize paths.
 */
export function isAuthentikAuthUrl(url: string): boolean {
  if (!url) return false;
  return AUTHENTIK_AUTH_URL_PATTERNS.some((pattern) => url.includes(pattern));
}

/**
 * Safely determines whether a URL points to a different origin than window.location.origin.
 * Returns false when window.location.origin is unavailable or the URL cannot be parsed.
 */
export function isCrossOriginUrl(url: string): boolean {
  if (!url || typeof window === 'undefined' || !window.location?.origin) {
    return false;
  }
  try {
    return new URL(url, window.location.origin).origin !== window.location.origin;
  } catch {
    return false;
  }
}

/**
 * Returns true when a Response indicates an Authentik forward-auth expiry or redirect:
 * 401/403, 3xx, an Authentik auth URL, or a redirect with empty/auth/cross-origin/HTML target.
 */
export function isAuthentikRedirectResponse(response: Response): boolean {
  const status = response.status;
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  const url = response.url || '';

  if (status === 401 || status === 403) {
    return true;
  }

  if (status >= 300 && status < 400) {
    return true;
  }

  if (isAuthentikAuthUrl(url)) {
    return true;
  }

  if (response.redirected) {
    return (
      !url ||
      isAuthentikAuthUrl(url) ||
      isCrossOriginUrl(url) ||
      contentType.includes('text/html')
    );
  }

  return false;
}

/**
 * Returns true when a Response returns text/html without looking like an Authentik redirect.
 */
export function isUnexpectedHtmlResponse(response: Response): boolean {
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  return !isAuthentikRedirectResponse(response) && contentType.includes('text/html');
}

/**
 * Inspects a Fetch API Response to determine if an Authentik forward-auth session
 * has expired or been intercepted.
 */
export function isSessionExpiredResponse(response: Response): boolean {
  return isAuthentikRedirectResponse(response);
}

export interface AssertApiResponseOptions {
  /**
   * Throw SessionExpiredError when an Authentik expiry/redirect response is detected.
   * Default: true
   */
  checkSessionExpiry?: boolean;
  /**
   * Throw ApiRoutingError when an unredirected unexpected HTML response is detected.
   * Default: true
   */
  checkSpaFallthrough?: boolean;
}

/**
 * Validates that an API Response is neither an expired Authentik session
 * nor an unexpected SPA/HTML fallthrough response.
 */
export function assertApiResponse(
  response: Response,
  options: AssertApiResponseOptions = {}
): void {
  const { checkSessionExpiry = true, checkSpaFallthrough = true } = options;
  const contentType = response.headers.get('content-type') || '';

  if (checkSessionExpiry && isAuthentikRedirectResponse(response)) {
    throw new SessionExpiredError(
      `Authentik session expired (status: ${response.status}, content-type: ${contentType})`,
      {
        status: response.status,
        contentType,
        url: response.url,
      }
    );
  }

  if (checkSpaFallthrough && isUnexpectedHtmlResponse(response)) {
    throw new ApiRoutingError(
      `Unexpected HTML response from API endpoint (status: ${response.status}, content-type: ${contentType})`,
      {
        status: response.status,
        contentType,
        url: response.url,
      }
    );
  }
}

/**
 * Asserts that a Response is neither an expired Authentik session nor an unexpected HTML fallthrough.
 * Throws SessionExpiredError on Authentik redirects/auth failures and ApiRoutingError on HTML fallthrough.
 */
export function assertSessionNotExpired(response: Response): void {
  assertApiResponse(response, { checkSessionExpiry: true, checkSpaFallthrough: true });
}

export interface AuthFetchOptions extends RequestInit {
  /**
   * If true, throws SessionExpiredError on detected session expiry.
   * Default: true
   */
  checkSessionExpiry?: boolean;
  /**
   * If true, throws ApiRoutingError on unredirected unexpected HTML responses.
   * Default: true
   */
  checkSpaFallthrough?: boolean;
}

/**
 * Drop-in fetch wrapper that enforces cache: 'no-store' (preventing iOS Safari PWA caching),
 * detects Authentik forward-auth session expiration, and flags unexpected HTML API fallthroughs.
 */
export async function authFetch(
  input: RequestInfo | URL,
  init?: AuthFetchOptions
): Promise<Response> {
  const {
    checkSessionExpiry = true,
    checkSpaFallthrough = true,
    ...fetchInit
  } = init || {};

  const response = await fetch(input, {
    // Default to 'no-store' to ensure WebKit/iOS Safari standalone PWAs never serve stale cache
    cache: 'no-store',
    ...fetchInit,
  });

  if (checkSessionExpiry || checkSpaFallthrough) {
    assertApiResponse(response, { checkSessionExpiry, checkSpaFallthrough });
  }

  return response;
}
