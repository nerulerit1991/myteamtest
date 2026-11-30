<script setup>
import { computed } from 'vue';

const props = defineProps({
  id: { type: String, required: true },
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  error: { type: String, default: '' },
  hint: { type: String, default: '' },
});

defineOptions({ inheritAttrs: false });

defineEmits(['blur']);

const model = defineModel({ type: String, default: '' });

const hintId = computed(() => (props.hint ? `${props.id}-hint` : ''));
const errorId = computed(() => (props.error ? `${props.id}-error` : ''));
const describedBy = computed(() => [hintId.value, errorId.value].filter(Boolean).join(' ') || undefined);
</script>

<template>
  <div class="form-field" :class="{ 'form-field--invalid': error }">
    <label class="form-field__label" :for="id">{{ label }}</label>
    <p v-if="hint" :id="hintId" class="form-field__hint">{{ hint }}</p>
    <input
      :id="id"
      v-model="model"
      class="form-field__input"
      :type="type"
      :name="id"
      :aria-invalid="error ? 'true' : 'false'"
      :aria-describedby="describedBy"
      v-bind="$attrs"
      @blur="$emit('blur')"
    />
    <p v-if="error" :id="errorId" class="form-field__error">{{ error }}</p>
  </div>
</template>
