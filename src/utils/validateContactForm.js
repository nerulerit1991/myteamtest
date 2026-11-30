export const FIRST_NAME_MAX_LENGTH = 50;
export const EMAIL_MAX_LENGTH = 254;
export const MIN_BIRTHDAY = '1900-01-01';

const NAME_PATTERN = /^[\p{L}][\p{L}\s'.-]*$/u;
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const ISO_DATE_PATTERN = /^\d{4}-\d{2}-\d{2}$/;

/*========== TO ISO DATE ==========*/
// Formats a Date as YYYY-MM-DD using local time (the format used by <input type="date">).
export const toIsoDate = (date = new Date()) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
};
/*========== END TO ISO DATE ==========*/

/*========== IS REAL DATE ==========*/
// Rejects well-formed but impossible dates such as 2025-02-30.
const isRealDate = (value) => {
  if (!ISO_DATE_PATTERN.test(value)) return false;
  const [year, month, day] = value.split('-').map(Number);
  const date = new Date(year, month - 1, day);
  return date.getFullYear() === year && date.getMonth() === month - 1 && date.getDate() === day;
};
/*========== END IS REAL DATE ==========*/

/*========== VALIDATE FIRST NAME ==========*/
const validateFirstName = (value) => {
  if (!value) return 'Please enter your first name.';
  if (value.length > FIRST_NAME_MAX_LENGTH) return `First name must be ${FIRST_NAME_MAX_LENGTH} characters or fewer.`;
  if (!NAME_PATTERN.test(value)) return 'First name can only contain letters, spaces, apostrophes, periods and hyphens.';
  return '';
};
/*========== END VALIDATE FIRST NAME ==========*/

/*========== VALIDATE EMAIL ==========*/
const validateEmail = (value) => {
  if (!value) return 'Please enter your email address.';
  if (value.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(value)) {
    return 'Please enter a valid email address, e.g. name@example.com.';
  }
  return '';
};
/*========== END VALIDATE EMAIL ==========*/

/*========== VALIDATE BIRTHDAY ==========*/
const validateBirthday = (value, today) => {
  if (!value) return 'Please enter your birthday.';
  if (!isRealDate(value)) return 'Please enter a valid date.';
  // ISO date strings compare correctly as plain strings.
  if (value > today) return 'Birthday cannot be in the future.';
  if (value < MIN_BIRTHDAY) return 'Please enter a birthday after 1900.';
  return '';
};
/*========== END VALIDATE BIRTHDAY ==========*/

/*========== NORMALIZE CONTACT FORM ==========*/
export const normalizeContactForm = ({ firstName = '', email = '', birthday = '' } = {}) => ({
  firstName: String(firstName).trim().replace(/\s+/g, ' '),
  email: String(email).trim().toLowerCase(),
  birthday: String(birthday).trim(),
});
/*========== END NORMALIZE CONTACT FORM ==========*/

/*========== VALIDATE CONTACT FORM ==========*/
// Returns an object of field -> message for every invalid field (empty object when valid).
export const validateContactForm = (values, { today = toIsoDate() } = {}) => {
  const { firstName, email, birthday } = normalizeContactForm(values);
  const errors = {
    firstName: validateFirstName(firstName),
    email: validateEmail(email),
    birthday: validateBirthday(birthday, today),
  };
  return Object.fromEntries(Object.entries(errors).filter(([, message]) => message));
};
/*========== END VALIDATE CONTACT FORM ==========*/
