<script setup lang="ts">
import HomeHero from '../components/HomeHero.vue';
import ProductsTable from '../components/ProductsTable.vue';
import { useProducts } from '../composables/useProducts';

const { products, isLoading, errorMessage, loadProducts, addProduct, deleteProduct } = useProducts();
</script>

<template>
  <main class="home-page">
    <HomeHero
      eyebrow="Product catalogue"
      title="Sandbox Co."
      lead="Software development, system integration and business automation, built around your workflow."
    />

    <section class="home-page__section" aria-labelledby="home-products-title">
      <div class="container">
        <div class="row">
          <div class="column">
            <header class="home-page__header">
              <h2 id="home-products-title" class="home-page__heading">Product list</h2>
              <p v-if="!isLoading && !errorMessage" class="home-page__count" aria-live="polite">
                {{ products.length }} {{ products.length === 1 ? 'product' : 'products' }}
              </p>
            </header>
            <ProductsTable
              :products="products"
              :is-loading="isLoading"
              :error-message="errorMessage"
              @add="addProduct"
              @delete="deleteProduct"
              @retry="loadProducts"
            />
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
