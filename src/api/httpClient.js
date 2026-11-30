import axios from 'axios';
import { getErrorMessage } from '../utils/getErrorMessage';

const DEFAULT_BASE_URL = 'https://dummyjson.com';

const httpClient = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL || DEFAULT_BASE_URL,
  timeout: 10000,
  headers: { 'Content-Type': 'application/json' },
});

// Attach a friendly message to every failed request; the original error is kept so callers can detect cancellation.
httpClient.interceptors.response.use(
  (response) => response,
  (error) => {
    if (!axios.isCancel(error)) error.userMessage = getErrorMessage(error);
    return Promise.reject(error);
  },
);

export default httpClient;
