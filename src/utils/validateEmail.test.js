import { describe, it, expect } from 'vitest';
import { validateEmail } from './validateEmail.js';

describe('validateEmail', () => {
  it('returns an error for empty input', () => {
    expect(validateEmail('')).not.toBe('');
    expect(validateEmail('   ')).not.toBe('');
    expect(validateEmail(undefined)).not.toBe('');
  });

  it('returns an error for malformed emails', () => {
    ['plainaddress', 'a@b', 'a@b.c', 'a b@example.com', '@example.com', 'a@@example.com'].forEach((value) => {
      expect(validateEmail(value)).not.toBe('');
    });
  });

  it('accepts valid emails (trimmed)', () => {
    expect(validateEmail('name@example.com')).toBe('');
    expect(validateEmail('  first.last+tag@sub.example.ph  ')).toBe('');
  });

  it('rejects emails longer than 254 characters', () => {
    expect(validateEmail(`${'a'.repeat(250)}@example.com`)).not.toBe('');
  });
});
