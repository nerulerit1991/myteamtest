<script setup lang="ts">
import ContactForm from '../components/ContactForm.vue';
</script>

<template>
  <main class="contact-page">
    <section class="contact-page__section" aria-labelledby="contact-page-title">
      <div class="container">
        <div class="row">
          <div class="column contact-page__intro">
            <h1 id="contact-page-title" class="contact-page__title">Contact us</h1>
            <p class="contact-page__lead">
              Have a question or a project in mind? Leave your details and our team will get back to you.
            </p>
          </div>
          <div class="column contact-page__form">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
