<script setup>
import BaseButton from '../components/BaseButton.vue';
import ProductTable from '../components/ProductTable.vue';
import { useProducts } from '../composables/useProducts';

const { products, isLoading, error, actionError, pendingKeys, loadProducts, addRow, deleteRow } = useProducts({
  limit: 10,
});
</script>

<template>
  <section class="home-page" aria-labelledby="home-page-title">
    <div class="container">
      <div class="row">
        <div class="column">
          <header class="home-page__header">
            <h1 id="home-page-title" class="home-page__title">Products</h1>
            <p class="home-page__intro">
              Browse the product catalogue. Use Add to duplicate a product or Delete to remove it.
            </p>
          </header>

          <p v-if="isLoading" class="home-page__status" role="status">Loading products…</p>

          <div v-else-if="error" class="home-page__error" role="alert">
            <p class="home-page__error-text">{{ error }}</p>
            <BaseButton variant="primary" @click="loadProducts">Try again</BaseButton>
          </div>

          <template v-else>
            <p v-if="actionError" class="home-page__error" role="alert">{{ actionError }}</p>
            <p v-if="!products.length" class="home-page__status">No products to show.</p>
            <ProductTable
              v-else
              :products="products"
              :pending-keys="pendingKeys"
              @add="addRow"
              @delete="deleteRow"
            />
          </template>
        </div>
      </div>
    </div>
  </section>
</template>
