<script setup lang="ts">
defineProps<{
  title: string;
  lead: string;
}>();
</script>

<template>
  <section class="home-hero" aria-labelledby="home-hero-title">
    <div class="container">
      <div class="row">
        <div class="column home-hero__content">
          <h1 id="home-hero-title" class="home-hero__title">{{ title }}</h1>
          <p class="home-hero__lead">{{ lead }}</p>
        </div>
      </div>
    </div>
  </section>
</template>
