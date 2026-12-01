<script setup lang="ts">
defineProps<{
  eyebrow: string;
  title: string;
  subhead?: string;
}>();
</script>

<template>
  <!-- Plain black hero: no background image or scrim (team lead requirement). -->
  <section class="home-hero" aria-labelledby="home-hero-title">
    <div class="container container--wide">
      <div class="home-hero__copy">
        <p class="home-hero__eyebrow">{{ eyebrow }}</p>
        <h1 id="home-hero-title" class="home-hero__title">{{ title }}</h1>
        <p v-if="subhead" class="home-hero__subhead">{{ subhead }}</p>
      </div>
    </div>
  </section>
</template>
