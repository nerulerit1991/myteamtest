<script setup lang="ts">
import { onMounted } from 'vue';
import HomeHero from '../components/HomeHero.vue';
import ProductTable from '../components/ProductTable.vue';
import { useProducts } from '../composables/useProducts';

const { rows, isLoading, loadError, isEmpty, statusMessage, isStatusError, isPending, load, add, remove } =
  useProducts();

onMounted(load);
</script>

<template>
  <main class="home-page">
    <HomeHero
      eyebrow="Product catalogue"
      title="Products"
      subhead="Browse the latest products, add new entries or remove the ones you no longer need."
    />

    <section class="home-page__section" aria-labelledby="home-page-products-heading">
      <div class="container container--wide">
        <header class="home-page__header">
          <h2 id="home-page-products-heading" class="home-page__heading">All products</h2>
        </header>

        <p
          class="home-page__status"
          :class="{ 'home-page__status--error': isStatusError }"
          role="status"
          aria-live="polite"
        >{{ statusMessage }}</p>

        <p v-if="isLoading" class="home-page__status" aria-busy="true">Loading products…</p>
        <p v-else-if="loadError" class="home-page__status home-page__status--error" role="alert">{{ loadError }}</p>

        <ProductTable
          :rows="rows"
          caption="Products with their title, description, category and actions"
          :is-pending="isPending"
          @add="add"
          @delete="remove"
        />
        <p v-if="isEmpty" class="product-table__empty">No products to show.</p>
      </div>
    </section>
  </main>
</template>
