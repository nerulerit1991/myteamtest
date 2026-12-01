import axios, { isAxiosError, isCancel } from 'axios';

const DEFAULT_API_BASE_URL = 'https://dummyjson.com';
const REQUEST_TIMEOUT_MS = 10_000;

/** Error with a message that is safe to show to users. */
export class ApiError extends Error {
  readonly status?: number;

  constructor(message: string, status?: number) {
    super(message);
    this.name = 'ApiError';
    this.status = status;
  }
}

/*========== TO API ERROR ==========*/
/** Maps any request failure to a friendly message; never exposes internal details. */
export const toApiError = (error: unknown): ApiError => {
  if (error instanceof ApiError) return error;
  if (isCancel(error)) return new ApiError('The request was cancelled.');

  if (isAxiosError(error)) {
    const status = error.response?.status;
    if (!error.response) {
      return new ApiError('We could not reach the server. Please check your connection and try again.');
    }
    if (status === 404) return new ApiError('The requested item could not be found.', status);
    if (status !== undefined && status >= 500) {
      return new ApiError('The server is having trouble right now. Please try again later.', status);
    }
    return new ApiError('Something went wrong with your request. Please try again.', status);
  }

  return new ApiError('Something went wrong. Please try again.');
};
/*========== END TO API ERROR ==========*/

/** Shared Axios instance: every API module goes through this. */
const http = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || DEFAULT_API_BASE_URL,
  timeout: REQUEST_TIMEOUT_MS,
  headers: { Accept: 'application/json' },
});

http.interceptors.response.use(
  (response) => response,
  (error: unknown) => Promise.reject(toApiError(error)),
);

export default http;
