<template>
  <section id="services" class="section section--muted services-section" aria-labelledby="services-heading">
    <div class="container">
      <p class="section__eyebrow">Services</p>
      <h2 id="services-heading" class="section__heading">What we do</h2>
      <ul class="services-section__list">
        <li v-for="service in services" :key="service.id">
          <ServiceCard :title="service.title" :description="service.description" />
        </li>
      </ul>
    </div>
  </section>
</template>

<script setup>
import ServiceCard from './ServiceCard.vue';

defineProps({
  services: {
    type: Array,
    required: true,
  },
});
</script>
