/**
 * Error thrown when an Authentik forward-auth session expiry or redirect is detected.
 */
export declare class SessionExpiredError extends Error {
    readonly status?: number;
    readonly contentType?: string;
    readonly url?: string;
    constructor(message?: string, options?: {
        status?: number;
        contentType?: string;
        url?: string;
    });
}
/**
 * Type guard to check if an unknown error is a SessionExpiredError.
 */
export declare function isSessionExpiredError(error: unknown): error is SessionExpiredError;
/**
 * Error thrown when an API endpoint returns an unexpected HTML payload
 * (e.g. SPA fallback or reverse proxy routing error) without an Authentik redirect.
 */
export declare class ApiRoutingError extends Error {
    readonly status?: number;
    readonly contentType?: string;
    readonly url?: string;
    constructor(message?: string, options?: {
        status?: number;
        contentType?: string;
        url?: string;
    });
}
/**
 * Type guard to check if an unknown error is an ApiRoutingError.
 */
export declare function isApiRoutingError(error: unknown): error is ApiRoutingError;
/**
 * Returns true when the URL matches known Authentik outpost, flow, or OIDC authorize paths.
 */
export declare function isAuthentikAuthUrl(url: string): boolean;
/**
 * Safely determines whether a URL points to a different origin than window.location.origin.
 * Returns false when window.location.origin is unavailable or the URL cannot be parsed.
 */
export declare function isCrossOriginUrl(url: string): boolean;
/**
 * Returns true when a Response indicates an Authentik forward-auth expiry or redirect:
 * 401/403, 3xx, an Authentik auth URL, or a redirect with empty/auth/cross-origin/HTML target.
 */
export declare function isAuthentikRedirectResponse(response: Response): boolean;
/**
 * Returns true when a Response returns text/html without looking like an Authentik redirect.
 */
export declare function isUnexpectedHtmlResponse(response: Response): boolean;
/**
 * Inspects a Fetch API Response to determine if an Authentik forward-auth session
 * has expired or been intercepted.
 */
export declare function isSessionExpiredResponse(response: Response): boolean;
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
export declare function assertApiResponse(response: Response, options?: AssertApiResponseOptions): void;
/**
 * Asserts that a Response is neither an expired Authentik session nor an unexpected HTML fallthrough.
 * Throws SessionExpiredError on Authentik redirects/auth failures and ApiRoutingError on HTML fallthrough.
 */
export declare function assertSessionNotExpired(response: Response): void;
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
export declare function authFetch(input: RequestInfo | URL, init?: AuthFetchOptions): Promise<Response>;
