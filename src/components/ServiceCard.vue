<template>
  <article class="service-card">
    <h3 class="service-card__title">{{ title }}</h3>
    <p class="service-card__text">{{ description }}</p>
  </article>
</template>

<script setup>
defineProps({
  title: {
    type: String,
    required: true,
  },
  description: {
    type: String,
    required: true,
  },
});
</script>
