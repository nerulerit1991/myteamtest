<script setup lang="ts">
defineProps<{
  eyebrow?: string;
  title: string;
  lead: string;
}>();
</script>

<template>
  <section class="home-hero" aria-labelledby="home-hero-title">
    <div class="container">
      <div class="row">
        <div class="column home-hero__content">
          <p v-if="eyebrow" class="home-hero__eyebrow">{{ eyebrow }}</p>
          <h1 id="home-hero-title" class="home-hero__title">{{ title }}</h1>
          <p class="home-hero__lead">{{ lead }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
