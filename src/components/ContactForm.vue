<script setup>
import BaseButton from './BaseButton.vue';
import FormField from './FormField.vue';
import { useContactForm } from '../composables/useContactForm';
import {
  EMAIL_MAX_LENGTH,
  FIRST_NAME_MAX_LENGTH,
  MIN_BIRTHDAY,
  toIsoDate,
} from '../utils/validateContactForm';

const { values, errors, isSubmitting, submitError, successMessage, validateField, submit } = useContactForm();

const today = toIsoDate();
</script>

<template>
  <form class="contact-form" novalidate data-contact-form @submit.prevent="submit">
    <p v-if="successMessage" class="contact-form__alert contact-form__alert--success" role="status">
      {{ successMessage }}
    </p>
    <p v-if="submitError" class="contact-form__alert contact-form__alert--error" role="alert">
      {{ submitError }}
    </p>

    <FormField
      id="contact-first-name"
      v-model="values.firstName"
      label="First name"
      autocomplete="given-name"
      :maxlength="FIRST_NAME_MAX_LENGTH"
      required
      :error="errors.firstName"
      @blur="validateField('firstName')"
    />

    <FormField
      id="contact-email"
      v-model="values.email"
      label="Email"
      type="email"
      autocomplete="email"
      inputmode="email"
      :maxlength="EMAIL_MAX_LENGTH"
      required
      :error="errors.email"
      @blur="validateField('email')"
    />

    <FormField
      id="contact-birthday"
      v-model="values.birthday"
      label="Birthday"
      type="date"
      autocomplete="bday"
      :min="MIN_BIRTHDAY"
      :max="today"
      required
      :error="errors.birthday"
      @blur="validateField('birthday')"
    />

    <BaseButton type="submit" variant="primary" class="contact-form__submit" :disabled="isSubmitting">
      {{ isSubmitting ? 'Submitting…' : 'Submit' }}
    </BaseButton>
  </form>
</template>
