<template>
  <section id="contact" class="section contact-section" aria-labelledby="contact-heading">
    <div class="container">
      <div class="row">
        <div class="column contact-section__intro">
          <p class="section__eyebrow">Contact us</p>
          <h2 id="contact-heading" class="section__heading">Get in touch</h2>
          <p class="section__lead">Leave your email and our team will get back to you.</p>
        </div>
        <div class="column">
          <ContactForm />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
import ContactForm from './ContactForm.vue';
</script>
