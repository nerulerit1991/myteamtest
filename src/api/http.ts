import axios, { AxiosError } from 'axios';

const DEFAULT_API_BASE_URL = 'https://dummyjson.com';
const REQUEST_TIMEOUT_MS = 10_000;

/*========== RESOLVE BASE URL ==========*/
/** Uses VITE_API_BASE_URL when it is a valid HTTPS URL, otherwise the public default. */
const resolveBaseUrl = (): string => {
  const fromEnv = import.meta.env.VITE_API_BASE_URL;
  return typeof fromEnv === 'string' && fromEnv.startsWith('https://') ? fromEnv : DEFAULT_API_BASE_URL;
};
/*========== END RESOLVE BASE URL ==========*/

/** Shared Axios instance; API modules use this, components never call Axios directly. */
export const http = axios.create({
  baseURL: resolveBaseUrl(),
  timeout: REQUEST_TIMEOUT_MS,
  headers: { Accept: 'application/json' },
});

/** Error with a user-friendly message only (no stack traces or response bodies). */
export class ApiError extends Error {
  readonly status: number | null;

  constructor(message: string, status: number | null) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/*========== TO API ERROR ==========*/
const toApiError = (error: unknown): ApiError => {
  if (error instanceof AxiosError) {
    const status = error.response?.status ?? null;
    if (status === null) return new ApiError('We could not reach the server. Please check your connection.', null);
    if (status === 404) return new ApiError('The requested item was not found.', status);
    return new ApiError('Something went wrong on our side. Please try again later.', status);
  }
  return new ApiError('Something went wrong. Please try again.', null);
};
/*========== END TO API ERROR ==========*/

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
);
