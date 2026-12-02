<script setup lang="ts">
import type { Product } from '../types/product';

defineProps<{
  products: Product[];
  isLoading: boolean;
  errorMessage: string;
}>();

const emit = defineEmits<{
  add: [product: Product];
  delete: [id: number];
  retry: [];
}>();
</script>

<template>
  <div class="products-table" :aria-busy="isLoading">
    <table class="products-table__table" data-products-table>
      <caption class="products-table__caption">Product list</caption>
      <colgroup>
        <col class="products-table__col products-table__col--title" />
        <col class="products-table__col products-table__col--description" />
        <col class="products-table__col products-table__col--category" />
        <col class="products-table__col products-table__col--action" />
      </colgroup>
      <thead class="products-table__thead">
        <tr>
          <th scope="col" class="products-table__head">Title</th>
          <th scope="col" class="products-table__head">Description</th>
          <th scope="col" class="products-table__head">Category</th>
          <th scope="col" class="products-table__head products-table__head--action">Action</th>
        </tr>
      </thead>
      <tbody class="products-table__body">
        <tr v-for="product in products" :key="product.id" class="products-table__row">
          <td class="products-table__cell products-table__cell--title" data-label="Title">
            {{ product.title }}
          </td>
          <td class="products-table__cell products-table__cell--description" data-label="Description">
            {{ product.description }}
          </td>
          <td class="products-table__cell products-table__cell--category" data-label="Category">
            <span class="products-table__badge">{{ product.category }}</span>
          </td>
          <td class="products-table__cell products-table__cell--action" data-label="Action">
            <div class="products-table__actions">
              <button
                type="button"
                class="products-table__button products-table__button--add"
                :aria-label="`Add ${product.title}`"
                @click="emit('add', product)"
              >
                Add
              </button>
              <button
                type="button"
                class="products-table__button products-table__button--delete"
                :aria-label="`Delete ${product.title}`"
                @click="emit('delete', product.id)"
              >
                Delete
              </button>
            </div>
          </td>
        </tr>

        <tr v-if="products.length === 0" class="products-table__row">
          <td colspan="4" class="products-table__message">
            <div class="products-table__message-body" role="status">
              <template v-if="isLoading">Loading products…</template>
              <template v-else-if="errorMessage">
                <span class="products-table__error">{{ errorMessage }}</span>
                <button type="button" class="products-table__button" @click="emit('retry')">Try again</button>
              </template>
              <template v-else>No products to show.</template>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
