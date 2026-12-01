<script setup lang="ts">
import type { ProductRow } from '../types/product';
import { formatCategory } from '../utils/normalizeProducts';

defineProps<{
  rows: ProductRow[];
  pendingKeys: ReadonlySet<string>;
  isLoading: boolean;
}>();

const emit = defineEmits<{
  add: [row: ProductRow];
  delete: [row: ProductRow];
}>();
</script>

<template>
  <div class="product-table" role="region" aria-labelledby="product-table-caption" tabindex="0">
    <table class="product-table__table" :aria-busy="isLoading">
      <caption id="product-table-caption" class="product-table__caption">Products</caption>
      <thead>
        <tr>
          <th scope="col" class="product-table__heading">Title</th>
          <th scope="col" class="product-table__heading">Description</th>
          <th scope="col" class="product-table__heading">Category</th>
          <th scope="col" class="product-table__heading product-table__heading--action">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr v-if="isLoading && rows.length === 0">
          <td colspan="4" class="product-table__message">Loading products…</td>
        </tr>
        <tr v-else-if="rows.length === 0">
          <td colspan="4" class="product-table__message">No products to show.</td>
        </tr>
        <template v-else>
          <tr v-for="row in rows" :key="row.rowKey" class="product-table__row" :data-product-id="row.id">
            <th :id="`${row.rowKey}-title`" scope="row" class="product-table__cell product-table__cell--title">
              {{ row.title }}
            </th>
            <td class="product-table__cell product-table__cell--description">{{ row.description }}</td>
            <td class="product-table__cell">{{ formatCategory(row.category) }}</td>
            <td class="product-table__cell product-table__cell--action">
              <div class="product-table__actions">
                <button
                  type="button"
                  class="product-table__button product-table__button--add"
                  data-action="add"
                  :disabled="pendingKeys.has(row.rowKey)"
                  :aria-describedby="`${row.rowKey}-title`"
                  @click="emit('add', row)"
                >
                  Add
                </button>
                <button
                  type="button"
                  class="product-table__button product-table__button--delete"
                  data-action="delete"
                  :disabled="pendingKeys.has(row.rowKey)"
                  :aria-describedby="`${row.rowKey}-title`"
                  @click="emit('delete', row)"
                >
                  Delete
                </button>
              </div>
            </td>
          </tr>
        </template>
      </tbody>
    </table>
  </div>
</template>
