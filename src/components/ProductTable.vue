<script setup lang="ts">
import AppButton from './AppButton.vue';
import type { ProductRow } from '../types/product';

defineProps<{
  rows: ProductRow[];
  caption: string;
  isPending: (key: string) => boolean;
}>();

defineEmits<{
  add: [row: ProductRow];
  delete: [row: ProductRow];
}>();
</script>

<template>
  <table class="product-table" data-testid="product-table">
    <caption class="visually-hidden">{{ caption }}</caption>
    <thead class="product-table__head">
      <tr class="product-table__row">
        <th scope="col" class="product-table__heading">Title</th>
        <th scope="col" class="product-table__heading">Description</th>
        <th scope="col" class="product-table__heading">Category</th>
        <th scope="col" class="product-table__heading product-table__heading--action">Action</th>
      </tr>
    </thead>
    <tbody class="product-table__body">
      <tr v-for="row in rows" :key="row.key" class="product-table__row" :data-product-id="row.id">
        <td class="product-table__cell product-table__cell--title" data-label="Title">{{ row.title }}</td>
        <td class="product-table__cell" data-label="Description">{{ row.description }}</td>
        <td class="product-table__cell product-table__cell--category" data-label="Category">{{ row.category }}</td>
        <td class="product-table__cell product-table__cell--action" data-label="Action">
          <div class="product-table__actions">
            <AppButton
              variant="primary"
              :disabled="isPending(row.key)"
              :aria-label="`Add ${row.title}`"
              @click="$emit('add', row)"
            >
              Add
            </AppButton>
            <AppButton
              variant="secondary"
              :disabled="isPending(row.key)"
              :aria-label="`Delete ${row.title}`"
              @click="$emit('delete', row)"
            >
              Delete
            </AppButton>
          </div>
        </td>
      </tr>
    </tbody>
  </table>
</template>
