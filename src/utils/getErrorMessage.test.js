import { describe, it, expect } from 'vitest';
import { getErrorMessage } from './getErrorMessage';

describe('getErrorMessage', () => {
  it('prefers a message already attached by the HTTP client', () => {
    expect(getErrorMessage({ userMessage: 'Custom message' })).toBe('Custom message');
  });

  it('maps HTTP status codes to friendly messages', () => {
    expect(getErrorMessage({ response: { status: 404 } })).toBe('The requested item could not be found.');
    expect(getErrorMessage({ response: { status: 503 } })).toMatch(/server is unavailable/);
    expect(getErrorMessage({ response: { status: 400 } })).toMatch(/could not be completed/);
  });

  it('reports network failures', () => {
    expect(getErrorMessage({ request: {} })).toMatch(/Unable to reach the server/);
  });

  it('falls back to a generic message without leaking internals', () => {
    expect(getErrorMessage(new Error('TypeError: x is undefined'))).toBe('Something went wrong. Please try again.');
    expect(getErrorMessage(undefined)).toBe('Something went wrong. Please try again.');
  });
});
