import { describe, it, expect } from 'vitest';
import { validateContactForm, normalizeContactForm, toIsoDate } from './validateContactForm';

const TODAY = '2026-11-30';
const valid = { firstName: 'Maria', email: 'maria@example.com', birthday: '1995-06-12' };

describe('validateContactForm', () => {
  it('returns no errors for valid input', () => {
    expect(validateContactForm(valid, { today: TODAY })).toEqual({});
  });

  it('requires every field', () => {
    expect(validateContactForm({}, { today: TODAY })).toEqual({
      firstName: 'Please enter your first name.',
      email: 'Please enter your email address.',
      birthday: 'Please enter your birthday.',
    });
  });

  it('treats whitespace-only values as empty', () => {
    const errors = validateContactForm({ ...valid, firstName: '   ' }, { today: TODAY });
    expect(errors.firstName).toBe('Please enter your first name.');
  });

  it('rejects names with invalid characters or that are too long', () => {
    expect(validateContactForm({ ...valid, firstName: '<script>' }, { today: TODAY }).firstName).toBeTruthy();
    expect(validateContactForm({ ...valid, firstName: 'a'.repeat(51) }, { today: TODAY }).firstName).toBeTruthy();
    expect(validateContactForm({ ...valid, firstName: "Jean-Luc O'Neil" }, { today: TODAY })).toEqual({});
  });

  it('rejects invalid emails', () => {
    ['plain', 'a@b', 'a b@example.com', 'a@example.c'].forEach((email) => {
      expect(validateContactForm({ ...valid, email }, { today: TODAY }).email).toBeTruthy();
    });
  });

  it('rejects impossible, future and too-old birthdays', () => {
    expect(validateContactForm({ ...valid, birthday: '2025-02-30' }, { today: TODAY }).birthday).toBe(
      'Please enter a valid date.',
    );
    expect(validateContactForm({ ...valid, birthday: '2026-12-01' }, { today: TODAY }).birthday).toBe(
      'Birthday cannot be in the future.',
    );
    expect(validateContactForm({ ...valid, birthday: '1899-12-31' }, { today: TODAY }).birthday).toBe(
      'Please enter a birthday after 1900.',
    );
    expect(validateContactForm({ ...valid, birthday: TODAY }, { today: TODAY })).toEqual({});
  });
});

describe('normalizeContactForm', () => {
  it('trims values, collapses name spaces and lowercases the email', () => {
    expect(normalizeContactForm({ firstName: '  Ana   Marie ', email: ' Ana@Example.COM ', birthday: ' 2000-01-01 ' })).toEqual({
      firstName: 'Ana Marie',
      email: 'ana@example.com',
      birthday: '2000-01-01',
    });
  });
});

describe('toIsoDate', () => {
  it('formats a date as YYYY-MM-DD in local time', () => {
    expect(toIsoDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});
