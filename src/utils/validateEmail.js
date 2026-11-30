// Practical email pattern: local@domain.tld, no spaces, single "@"
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const EMAIL_MAX_LENGTH = 254;

/*========== VALIDATE EMAIL ==========*/
// Returns an error message string, or an empty string when the value is valid.
export const validateEmail = (value) => {
  const email = typeof value === 'string' ? value.trim() : '';

  if (!email) return 'Please enter your email address.';
  if (email.length > EMAIL_MAX_LENGTH || !EMAIL_PATTERN.test(email)) {
    return 'Please enter a valid email address, e.g. name@example.com.';
  }
  return '';
};
/*========== END VALIDATE EMAIL ==========*/
