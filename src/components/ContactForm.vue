<script setup lang="ts">
import { nextTick, reactive, ref } from 'vue';
import FormField from './FormField.vue';
import type { ContactField, ContactFormData, ContactFormErrors } from '../types/contact';
import {
  BIRTHDAY_MIN,
  EMAIL_MAX_LENGTH,
  FIRST_NAME_MAX_LENGTH,
  toLocalIsoDate,
  validateContact,
} from '../utils/validateContact';

const FIELD_ORDER: ContactField[] = ['firstName', 'email', 'birthday'];

const createEmptyForm = (): ContactFormData => ({ firstName: '', email: '', birthday: '' });

const form = reactive<ContactFormData>(createEmptyForm());
const errors = ref<ContactFormErrors>({});
const isSubmitted = ref(false);
const today = toLocalIsoDate(new Date());

/*========== FOCUS FIRST INVALID FIELD ==========*/
const focusFirstInvalidField = async (): Promise<void> => {
  await nextTick();
  const firstInvalid = FIELD_ORDER.find((field) => errors.value[field]);
  if (firstInvalid) document.getElementById(`contact-${firstInvalid}`)?.focus();
};
/*========== END FOCUS FIRST INVALID FIELD ==========*/

/*========== HANDLE SUBMIT ==========*/
const handleSubmit = async (): Promise<void> => {
  isSubmitted.value = false;
  errors.value = validateContact(form);

  if (Object.keys(errors.value).length > 0) {
    await focusFirstInvalidField();
    return;
  }

  // No contact API is defined for this ticket yet; plug the request in here
  // (through the shared Axios instance) once the endpoint exists.
  Object.assign(form, createEmptyForm());
  isSubmitted.value = true;
};
/*========== END HANDLE SUBMIT ==========*/
</script>

<template>
  <form class="contact-form" novalidate aria-label="Contact form" @submit.prevent="handleSubmit">
    <FormField
      id="contact-firstName"
      v-model="form.firstName"
      name="firstName"
      label="First name"
      autocomplete="given-name"
      :maxlength="FIRST_NAME_MAX_LENGTH"
      :error="errors.firstName"
    />
    <FormField
      id="contact-email"
      v-model="form.email"
      name="email"
      type="email"
      label="Email"
      autocomplete="email"
      :maxlength="EMAIL_MAX_LENGTH"
      :error="errors.email"
    />
    <FormField
      id="contact-birthday"
      v-model="form.birthday"
      name="birthday"
      type="date"
      label="Birthday"
      autocomplete="bday"
      :min="BIRTHDAY_MIN"
      :max="today"
      :error="errors.birthday"
    />

    <button type="submit" class="contact-form__submit">Submit</button>

    <p class="contact-form__status" role="status">
      <template v-if="isSubmitted">Thank you! Your message has been received.</template>
    </p>
  </form>
</template>
