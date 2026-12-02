import axios, { type AxiosError } from 'axios';

// Public base URL (bundled into the front end). Falls back to the products API when no .env is present.
const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || 'https://dummyjson.com';

/** Shared Axios instance: every API module goes through this. */
const http = axios.create({
  baseURL: API_BASE_URL,
  timeout: 10000,
  headers: { Accept: 'application/json' },
});

/*========== NORMALIZE API ERROR ==========*/
// Replace low-level errors with a user-friendly message; never surface stack traces or response internals.
http.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    const message = error.response
      ? 'The server could not process the request. Please try again later.'
      : 'Unable to reach the server. Please check your connection and try again.';
    return Promise.reject(new Error(message));
  },
);
/*========== END NORMALIZE API ERROR ==========*/

export default http;
