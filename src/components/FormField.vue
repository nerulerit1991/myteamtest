<script setup lang="ts">
import { computed } from 'vue';

interface Props {
  id: string;
  label: string;
  name: string;
  type?: 'text' | 'email' | 'date';
  autocomplete?: string;
  min?: string;
  max?: string;
  maxlength?: number;
  error?: string;
}

const props = withDefaults(defineProps<Props>(), {
  type: 'text',
  autocomplete: undefined,
  min: undefined,
  max: undefined,
  maxlength: undefined,
  error: undefined,
});

const model = defineModel<string>({ required: true });

const errorId = computed(() => `${props.id}-error`);
</script>

<template>
  <div class="form-field">
    <label :for="id" class="form-field__label">{{ label }}</label>
    <input
      :id="id"
      v-model="model"
      :name="name"
      :type="type"
      :autocomplete="autocomplete"
      :min="min"
      :max="max"
      :maxlength="maxlength"
      :aria-invalid="error ? 'true' : undefined"
      :aria-describedby="error ? errorId : undefined"
      aria-required="true"
      class="form-field__input"
      :class="{ 'form-field__input--invalid': error }"
    />
    <p v-if="error" :id="errorId" class="form-field__error">{{ error }}</p>
  </div>
</template>
