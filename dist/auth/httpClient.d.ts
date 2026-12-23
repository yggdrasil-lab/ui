import { AuthFetchOptions } from './sessionExpiry';
/**
 * Error thrown for non-2xx HTTP responses returned by JsonApiClient.
 */
export declare class HttpApiError extends Error {
    readonly status: number;
    readonly detail: string;
    readonly url?: string;
    readonly body?: unknown;
    constructor(status: number, detail: string, options?: {
        url?: string;
        body?: unknown;
        message?: string;
    });
}
/**
 * Type guard to check if an unknown error is an HttpApiError.
 */
export declare function isHttpApiError(error: unknown): error is HttpApiError;
/**
 * Extracts a human-readable error message from FastAPI error payloads,
 * Pydantic 422 validation arrays, standard message/error objects, or plain strings.
 */
export declare function extractFastApiErrorDetail(payload: unknown, fallback?: string): string;
export interface JsonApiClientConfig {
    baseUrl?: string;
    defaultHeaders?: HeadersInit;
    credentials?: RequestCredentials;
    checkSessionExpiry?: boolean;
    checkSpaFallthrough?: boolean;
}
export interface JsonRequestOptions extends Omit<AuthFetchOptions, 'body'> {
    body?: BodyInit | Record<string, unknown> | unknown[] | null;
}
export interface JsonApiClient {
    request<T>(path: string, options?: JsonRequestOptions): Promise<T>;
    get<T>(path: string, options?: Omit<JsonRequestOptions, 'method' | 'body'>): Promise<T>;
    post<T>(path: string, body?: JsonRequestOptions['body'], options?: Omit<JsonRequestOptions, 'method' | 'body'>): Promise<T>;
    put<T>(path: string, body?: JsonRequestOptions['body'], options?: Omit<JsonRequestOptions, 'method' | 'body'>): Promise<T>;
    patch<T>(path: string, body?: JsonRequestOptions['body'], options?: Omit<JsonRequestOptions, 'method' | 'body'>): Promise<T>;
    delete<T>(path: string, options?: Omit<JsonRequestOptions, 'method'>): Promise<T>;
}
/**
 * Creates a typed JSON API client built on authFetch with FastAPI error detail parsing,
 * FormData header safety, and Authentik/SPA-fallthrough protection.
 */
export declare function createJsonApiClient(config?: JsonApiClientConfig): JsonApiClient;
