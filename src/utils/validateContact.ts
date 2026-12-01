import type { ContactFormData, ContactFormErrors } from '../types/contact';

export const FIRST_NAME_MAX_LENGTH = 50;
export const EMAIL_MAX_LENGTH = 254;
export const BIRTHDAY_MIN = '1900-01-01';

const NAME_PATTERN = /^\p{L}[\p{L}\s'.-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ISO_DATE_PATTERN = /^(\d{4})-(\d{2})-(\d{2})$/;

/*========== TO LOCAL ISO DATE ==========*/
export const toLocalIsoDate = (date: Date): string => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
/*========== END TO LOCAL ISO DATE ==========*/

/*========== IS VALID ISO DATE ==========*/
export const isValidIsoDate = (value: string): boolean => {
  const match = ISO_DATE_PATTERN.exec(value);
  if (!match) return false;

  const [, year, month, day] = match.map(Number);
  const date = new Date(Date.UTC(year, month - 1, day));
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
};
/*========== END IS VALID ISO DATE ==========*/

/*========== VALIDATE FIRST NAME ==========*/
const validateFirstName = (value: string): string | undefined => {
  const firstName = value.trim();
  if (!firstName) return 'Please enter your first name.';
  if (firstName.length > FIRST_NAME_MAX_LENGTH) {
    return `First name must be ${FIRST_NAME_MAX_LENGTH} characters or fewer.`;
  }
  if (!NAME_PATTERN.test(firstName)) {
    return 'First name can only contain letters, spaces, hyphens, apostrophes and periods.';
  }
  return undefined;
};
/*========== END VALIDATE FIRST NAME ==========*/

/*========== VALIDATE EMAIL ==========*/
const validateEmail = (value: string): string | undefined => {
  const email = value.trim();
  if (!email) return 'Please enter your email address.';
  if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    return 'Please enter a valid email address, e.g. name@example.com.';
  }
  return undefined;
};
/*========== END VALIDATE EMAIL ==========*/

/*========== VALIDATE BIRTHDAY ==========*/
const validateBirthday = (value: string, today: Date): string | undefined => {
  if (!value) return 'Please enter your birthday.';
  if (!isValidIsoDate(value)) return 'Please enter a valid date.';
  // ISO dates compare correctly as strings.
  if (value > toLocalIsoDate(today)) return 'Birthday cannot be in the future.';
  if (value < BIRTHDAY_MIN) return 'Please enter a birthday from 1900 onwards.';
  return undefined;
};
/*========== END VALIDATE BIRTHDAY ==========*/

/*========== VALIDATE CONTACT ==========*/
export const validateContact = (
  data: ContactFormData,
  today: Date = new Date(),
): ContactFormErrors => {
  const errors: ContactFormErrors = {};

  const firstNameError = validateFirstName(data.firstName);
  const emailError = validateEmail(data.email);
  const birthdayError = validateBirthday(data.birthday, today);

  if (firstNameError) errors.firstName = firstNameError;
  if (emailError) errors.email = emailError;
  if (birthdayError) errors.birthday = birthdayError;

  return errors;
};
/*========== END VALIDATE CONTACT ==========*/
