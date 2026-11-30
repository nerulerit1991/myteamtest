const FALLBACK_MESSAGE = 'Something went wrong. Please try again.';

/*========== GET ERROR MESSAGE ==========*/
// Maps any error (Axios or otherwise) to a user-friendly message without exposing internals.
export const getErrorMessage = (error) => {
  if (typeof error?.userMessage === 'string' && error.userMessage) return error.userMessage;

  const status = error?.response?.status;
  if (status === 404) return 'The requested item could not be found.';
  if (status >= 500) return 'The server is unavailable right now. Please try again later.';
  if (status) return 'The request could not be completed. Please try again.';
  if (error?.request) return 'Unable to reach the server. Please check your connection and try again.';

  return FALLBACK_MESSAGE;
};
/*========== END GET ERROR MESSAGE ==========*/
