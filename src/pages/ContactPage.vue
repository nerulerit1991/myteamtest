<script setup>
import ContactForm from '../components/ContactForm.vue';
</script>

<template>
  <section id="contact" class="contact-page" aria-labelledby="contact-page-title">
    <div class="container">
      <div class="row">
        <div class="column">
          <header class="contact-page__header">
            <h2 id="contact-page-title" class="contact-page__title">Contact us</h2>
            <p class="contact-page__intro">Leave your details and our team will get back to you.</p>
          </header>
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
</template>
