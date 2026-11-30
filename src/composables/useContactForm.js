import { reactive, ref } from 'vue';
import { submitContact } from '../api/contact';
import { getErrorMessage } from '../utils/getErrorMessage';
import { normalizeContactForm, validateContactForm } from '../utils/validateContactForm';

const createEmptyValues = () => ({ firstName: '', email: '', birthday: '' });

/*========== USE CONTACT FORM ==========*/
// Holds the contact form state, validation and submission (guards against duplicate submits).
export const useContactForm = () => {
  const values = reactive(createEmptyValues());
  const errors = ref({});
  const isSubmitting = ref(false);
  const submitError = ref('');
  const successMessage = ref('');

  /*========== VALIDATE FIELD ==========*/
  // Re-validates one field on blur; skips untouched empty fields so tabbing through doesn't flood errors.
  const validateField = (field) => {
    if (!values[field]?.trim() && !errors.value[field]) return;
    const { [field]: message } = validateContactForm(values);
    const { [field]: _removed, ...rest } = errors.value;
    errors.value = message ? { ...rest, [field]: message } : rest;
  };
  /*========== END VALIDATE FIELD ==========*/

  /*========== SUBMIT ==========*/
  const submit = async () => {
    if (isSubmitting.value) return false;

    submitError.value = '';
    successMessage.value = '';
    errors.value = validateContactForm(values);
    if (Object.keys(errors.value).length) return false;

    isSubmitting.value = true;
    try {
      const payload = normalizeContactForm(values);
      await submitContact(payload);
      successMessage.value = `Thank you, ${payload.firstName}! We received your details and will get in touch soon.`;
      Object.assign(values, createEmptyValues());
      return true;
    } catch (error) {
      submitError.value = getErrorMessage(error);
      return false;
    } finally {
      isSubmitting.value = false;
    }
  };
  /*========== END SUBMIT ==========*/

  return { values, errors, isSubmitting, submitError, successMessage, validateField, submit };
};
/*========== END USE CONTACT FORM ==========*/
