<template>
  <SiteHeader />
  <main id="top">
    <HeroSection />
    <ServicesSection :services="services" />
    <ContactSection />
  </main>
  <SiteFooter />
</template>

<script setup>
import SiteHeader from '../components/SiteHeader.vue';
import HeroSection from '../components/HeroSection.vue';
import ServicesSection from '../components/ServicesSection.vue';
import ContactSection from '../components/ContactSection.vue';
import SiteFooter from '../components/SiteFooter.vue';

const services = [
  { id: 'development', title: 'Software development', description: 'Web and mobile apps built for your business.' },
  { id: 'integration', title: 'System integration', description: 'Connect your tools and data into one workflow.' },
  { id: 'automation', title: 'Business automation', description: 'Automate repetitive tasks and save time.' },
];
</script>
