import { describe, expect, it } from 'vitest';
import { isValidIsoDate, toLocalIsoDate, validateContact } from './validateContact';

const TODAY = new Date(2026, 11, 1); // 2026-12-01 local time

const validData = {
  firstName: 'Juan',
  email: 'juan@example.com',
  birthday: '1995-06-15',
};

describe('validateContact', () => {
  it('returns no errors for valid data', () => {
    expect(validateContact(validData, TODAY)).toEqual({});
  });

  it('requires every field', () => {
    const errors = validateContact({ firstName: '  ', email: '', birthday: '' }, TODAY);
    expect(Object.keys(errors).sort()).toEqual(['birthday', 'email', 'firstName']);
  });

  it('rejects names with digits or symbols and accepts accented names', () => {
    expect(validateContact({ ...validData, firstName: 'J0hn' }, TODAY).firstName).toBeDefined();
    expect(validateContact({ ...validData, firstName: '<b>x' }, TODAY).firstName).toBeDefined();
    expect(validateContact({ ...validData, firstName: "Ma. Niña O'Neil" }, TODAY).firstName).toBeUndefined();
  });

  it('rejects names longer than 50 characters', () => {
    expect(validateContact({ ...validData, firstName: 'a'.repeat(51) }, TODAY).firstName).toBeDefined();
  });

  it('rejects malformed emails', () => {
    expect(validateContact({ ...validData, email: 'juan@' }, TODAY).email).toBeDefined();
    expect(validateContact({ ...validData, email: 'juan example.com' }, TODAY).email).toBeDefined();
  });

  it('rejects future, too-old and impossible birthdays', () => {
    expect(validateContact({ ...validData, birthday: '2026-12-02' }, TODAY).birthday).toBeDefined();
    expect(validateContact({ ...validData, birthday: '1899-12-31' }, TODAY).birthday).toBeDefined();
    expect(validateContact({ ...validData, birthday: '2001-02-29' }, TODAY).birthday).toBeDefined();
    expect(validateContact({ ...validData, birthday: '2026-12-01' }, TODAY).birthday).toBeUndefined();
  });
});

describe('isValidIsoDate', () => {
  it('validates real calendar dates only', () => {
    expect(isValidIsoDate('2024-02-29')).toBe(true);
    expect(isValidIsoDate('2023-02-29')).toBe(false);
    expect(isValidIsoDate('2024-13-01')).toBe(false);
    expect(isValidIsoDate('01/02/2024')).toBe(false);
  });
});

describe('toLocalIsoDate', () => {
  it('formats a date as YYYY-MM-DD', () => {
    expect(toLocalIsoDate(new Date(2026, 0, 5))).toBe('2026-01-05');
  });
});
