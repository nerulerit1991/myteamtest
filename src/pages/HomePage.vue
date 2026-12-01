<script setup lang="ts">
import { onMounted } from 'vue';
import HomeHero from '../components/HomeHero.vue';
import ProductTable from '../components/ProductTable.vue';
import { useProducts } from '../composables/useProducts';

const { rows, isLoading, errorMessage, pendingKeys, loadProducts, addRow, deleteRow } = useProducts();

onMounted(loadProducts);
</script>

<template>
  <main class="home-page">
    <HomeHero
      title="Sandbox Co."
      lead="Software development, system integration and business automation, built around your workflow."
    />

    <section class="home-page__section" aria-labelledby="home-products-title">
      <div class="container">
        <div class="row">
          <div class="column home-page__products">
            <h2 id="home-products-title" class="home-page__heading">Product list</h2>

            <div v-if="errorMessage" class="home-page__error" role="alert">
              <p>{{ errorMessage }}</p>
              <button
                v-if="rows.length === 0"
                type="button"
                class="home-page__retry"
                :disabled="isLoading"
                @click="loadProducts"
              >
                Try again
              </button>
            </div>

            <ProductTable
              :rows="rows"
              :pending-keys="pendingKeys"
              :is-loading="isLoading"
              @add="addRow"
              @delete="deleteRow"
            />
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
