<template>
  <form class="contact-form" novalidate data-contact-form @submit.prevent="submit">
    <label class="contact-form__label" for="contact-email">Email</label>
    <div class="contact-form__controls">
      <input
        id="contact-email"
        v-model="email"
        class="contact-form__input"
        type="email"
        name="email"
        autocomplete="email"
        inputmode="email"
        placeholder="name@example.com"
        maxlength="254"
        required
        :aria-invalid="hasValidationError ? 'true' : 'false'"
        aria-describedby="contact-form-status"
      />
      <button class="contact-form__button" type="submit" :disabled="isSubmitting" :aria-busy="isSubmitting">
        {{ isSubmitting ? 'Sending…' : 'Send' }}
      </button>
    </div>
    <!-- Reserved space for validation / success / error messages (API integration ticket) -->
    <p
      id="contact-form-status"
      :class="['contact-form__status', status.type && `contact-form__status--${status.type}`]"
      role="status"
      aria-live="polite"
    >
      {{ status.message }}
    </p>
  </form>
</template>

<script setup>
import { useContactForm } from '../composables/useContactForm.js';

const props = defineProps({
  // Async function ({ email }) => Promise; provided by the API integration
  submitHandler: {
    type: Function,
    default: null,
  },
});

const { email, isSubmitting, status, hasValidationError, submit } = useContactForm(props.submitHandler);
</script>
