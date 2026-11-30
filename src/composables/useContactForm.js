import { ref, computed } from 'vue';
import { validateEmail } from '../utils/validateEmail.js';

const DEFAULT_SUCCESS_MESSAGE = "Thanks! We'll be in touch soon.";
const DEFAULT_ERROR_MESSAGE = 'Something went wrong. Please try again later.';

/*========== USE CONTACT FORM ==========*/
// `submitHandler` (async, receives { email }) is supplied by the API integration ticket.
// It may resolve to a custom success message; any rejection shows a friendly error.
export const useContactForm = (submitHandler) => {
  const email = ref('');
  const isSubmitting = ref(false);
  const status = ref({ type: '', message: '' });

  const hasValidationError = computed(() => status.value.type === 'validation');

  /*========== SET STATUS ==========*/
  const setStatus = (type = '', message = '') => {
    status.value = { type, message };
  };
  /*========== END SET STATUS ==========*/

  /*========== SUBMIT ==========*/
  const submit = async () => {
    if (isSubmitting.value) return;

    const validationMessage = validateEmail(email.value);
    if (validationMessage) {
      setStatus('validation', validationMessage);
      return;
    }

    setStatus();
    if (typeof submitHandler !== 'function') return;

    isSubmitting.value = true;
    try {
      const successMessage = await submitHandler({ email: email.value.trim() });
      setStatus('success', typeof successMessage === 'string' && successMessage ? successMessage : DEFAULT_SUCCESS_MESSAGE);
      email.value = '';
    } catch {
      setStatus('error', DEFAULT_ERROR_MESSAGE);
    } finally {
      isSubmitting.value = false;
    }
  };
  /*========== END SUBMIT ==========*/

  return { email, isSubmitting, status, hasValidationError, setStatus, submit };
};
/*========== END USE CONTACT FORM ==========*/
