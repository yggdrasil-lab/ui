import { authFetch, type AuthFetchOptions } from './sessionExpiry';

/**
 * Error thrown for non-2xx HTTP responses returned by JsonApiClient.
 */
export class HttpApiError extends Error {
  readonly status: number;
  readonly detail: string;
  readonly url?: string;
  readonly body?: unknown;

  constructor(
    status: number,
    detail: string,
    options?: { url?: string; body?: unknown; message?: string }
  ) {
    super(options?.message ?? detail);
    this.name = 'HttpApiError';
    this.status = status;
    this.detail = detail;
    this.url = options?.url;
    this.body = options?.body;

    Object.setPrototypeOf(this, new.target.prototype);
  }
}

/**
 * Type guard to check if an unknown error is an HttpApiError.
 */
export function isHttpApiError(error: unknown): error is HttpApiError {
  return (
    error instanceof HttpApiError ||
    (error instanceof Error && error.name === 'HttpApiError')
  );
}

function formatValidationEntry(entry: unknown): string | null {
  if (!entry || typeof entry !== 'object') {
    return null;
  }
  const item = entry as { loc?: unknown; msg?: unknown };
  if (typeof item.msg !== 'string' || !item.msg.trim()) {
    return null;
  }
  const msg = item.msg.trim();
  if (Array.isArray(item.loc) && item.loc.length > 0) {
    const loc = item.loc.map((part) => String(part)).filter(Boolean).join('.');
    return loc ? `${loc}: ${msg}` : msg;
  }
  return msg;
}

function formatValidationList(items: unknown[]): string | null {
  const formatted = items
    .map(formatValidationEntry)
    .filter((line): line is string => line !== null);
  return formatted.length > 0 ? formatted.join('; ') : null;
}

/**
 * Extracts a human-readable error message from FastAPI error payloads,
 * Pydantic 422 validation arrays, standard message/error objects, or plain strings.
 */
export function extractFastApiErrorDetail(
  payload: unknown,
  fallback = 'Request failed'
): string {
  if (typeof payload === 'string') {
    const trimmed = payload.trim();
    return trimmed || fallback;
  }

  if (!payload || typeof payload !== 'object') {
    return fallback;
  }

  const record = payload as Record<string, unknown>;
  if (typeof record.detail === 'string' && record.detail.trim()) {
    return record.detail.trim();
  }
  if (Array.isArray(record.detail)) {
    const validationSummary = formatValidationList(record.detail);
    if (validationSummary) {
      return validationSummary;
    }
  }
  if (typeof record.message === 'string' && record.message.trim()) {
    return record.message.trim();
  }
  if (typeof record.error === 'string' && record.error.trim()) {
    return record.error.trim();
  }

  return fallback;
}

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
  post<T>(
    path: string,
    body?: JsonRequestOptions['body'],
    options?: Omit<JsonRequestOptions, 'method' | 'body'>
  ): Promise<T>;
  put<T>(
    path: string,
    body?: JsonRequestOptions['body'],
    options?: Omit<JsonRequestOptions, 'method' | 'body'>
  ): Promise<T>;
  patch<T>(
    path: string,
    body?: JsonRequestOptions['body'],
    options?: Omit<JsonRequestOptions, 'method' | 'body'>
  ): Promise<T>;
  delete<T>(path: string, options?: Omit<JsonRequestOptions, 'method'>): Promise<T>;
}

function joinRequestUrl(baseUrl: string, path: string): string {
  if (!baseUrl || /^https?:\/\//i.test(path)) {
    return path;
  }
  const cleanBase = baseUrl.replace(/\/+$/, '');
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${cleanBase}${cleanPath}`;
}

function isFormDataBody(body: unknown): body is FormData {
  return typeof FormData !== 'undefined' && body instanceof FormData;
}

function isRawBodyInit(body: unknown): body is BodyInit {
  if (typeof body === 'string') return true;
  if (typeof Blob !== 'undefined' && body instanceof Blob) return true;
  if (typeof URLSearchParams !== 'undefined' && body instanceof URLSearchParams) return true;
  if (typeof ArrayBuffer !== 'undefined' && (body instanceof ArrayBuffer || ArrayBuffer.isView(body))) {
    return true;
  }
  if (typeof ReadableStream !== 'undefined' && body instanceof ReadableStream) return true;
  return isFormDataBody(body);
}

function prepareRequestInit(
  config: JsonApiClientConfig,
  options: JsonRequestOptions
): AuthFetchOptions {
  const { body, headers: reqHeaders, ...rest } = options;
  const headers = new Headers(config.defaultHeaders);

  if (reqHeaders) {
    new Headers(reqHeaders).forEach((value, key) => {
      headers.set(key, value);
    });
  }

  let preparedBody: BodyInit | undefined;
  if (body !== undefined && body !== null) {
    if (isFormDataBody(body)) {
      preparedBody = body;
      headers.delete('Content-Type');
    } else if (isRawBodyInit(body)) {
      preparedBody = body;
    } else {
      preparedBody = JSON.stringify(body);
      if (!headers.has('Content-Type')) {
        headers.set('Content-Type', 'application/json');
      }
    }
  }

  return {
    credentials: config.credentials,
    checkSessionExpiry: config.checkSessionExpiry ?? true,
    checkSpaFallthrough: config.checkSpaFallthrough ?? true,
    ...rest,
    headers,
    body: preparedBody,
  };
}

function parseJsonOrText(text: string, contentType: string): unknown {
  const trimmed = text.trim();
  if (!trimmed) {
    return undefined;
  }
  const looksJson =
    contentType.includes('json') || trimmed.startsWith('{') || trimmed.startsWith('[');
  if (!looksJson) {
    return text;
  }
  try {
    return JSON.parse(trimmed) as unknown;
  } catch {
    return text;
  }
}

async function parseErrorResponse(response: Response): Promise<HttpApiError> {
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  let body: unknown;
  try {
    const raw = await response.text();
    body = parseJsonOrText(raw, contentType);
  } catch {
    body = undefined;
  }
  const fallback = response.statusText || `HTTP ${response.status}`;
  const detail = extractFastApiErrorDetail(body, fallback);
  return new HttpApiError(response.status, detail, {
    url: response.url,
    body,
  });
}

async function parseSuccessResponse<T>(response: Response): Promise<T> {
  if (response.status === 204 || response.status === 205) {
    return undefined as T;
  }
  const text = await response.text();
  if (!text.trim()) {
    return undefined as T;
  }
  const contentType = (response.headers.get('content-type') || '').toLowerCase();
  if (contentType.includes('json') || !contentType) {
    return JSON.parse(text) as T;
  }
  return text as unknown as T;
}

/**
 * Creates a typed JSON API client built on authFetch with FastAPI error detail parsing,
 * FormData header safety, and Authentik/SPA-fallthrough protection.
 */
export function createJsonApiClient(config: JsonApiClientConfig = {}): JsonApiClient {
  const baseUrl = config.baseUrl ?? '';

  const request = async <T>(path: string, options: JsonRequestOptions = {}): Promise<T> => {
    const url = joinRequestUrl(baseUrl, path);
    const init = prepareRequestInit(config, options);
    const response = await authFetch(url, init);

    if (!response.ok) {
      throw await parseErrorResponse(response);
    }

    return parseSuccessResponse<T>(response);
  };

  return {
    request,
    get: <T>(path: string, options?: Omit<JsonRequestOptions, 'method' | 'body'>) =>
      request<T>(path, { ...options, method: 'GET' }),
    post: <T>(
      path: string,
      body?: JsonRequestOptions['body'],
      options?: Omit<JsonRequestOptions, 'method' | 'body'>
    ) => request<T>(path, { ...options, method: 'POST', body }),
    put: <T>(
      path: string,
      body?: JsonRequestOptions['body'],
      options?: Omit<JsonRequestOptions, 'method' | 'body'>
    ) => request<T>(path, { ...options, method: 'PUT', body }),
    patch: <T>(
      path: string,
      body?: JsonRequestOptions['body'],
      options?: Omit<JsonRequestOptions, 'method' | 'body'>
    ) => request<T>(path, { ...options, method: 'PATCH', body }),
    delete: <T>(path: string, options?: Omit<JsonRequestOptions, 'method'>) =>
      request<T>(path, { ...options, method: 'DELETE' }),
  };
}
