<script setup>
import BaseButton from './BaseButton.vue';

const props = defineProps({
  products: {
    type: Array,
    required: true,
  },
  pendingKeys: {
    type: Array,
    default: () => [],
  },
  caption: {
    type: String,
    default: 'Product list',
  },
});

const emit = defineEmits(['add', 'delete']);

const columns = [
  { key: 'title', label: 'Title' },
  { key: 'description', label: 'Description' },
  { key: 'category', label: 'Category' },
];

/*========== IS ROW PENDING ==========*/
const isRowPending = (key) => props.pendingKeys.includes(key);
/*========== END IS ROW PENDING ==========*/
</script>

<template>
  <div class="product-table">
    <table class="product-table__table">
      <caption class="product-table__caption">{{ caption }}</caption>
      <thead class="product-table__head">
        <tr>
          <th
            v-for="column in columns"
            :key="column.key"
            scope="col"
            class="product-table__heading"
            :class="`product-table__heading--${column.key}`"
          >
            {{ column.label }}
          </th>
          <th scope="col" class="product-table__heading product-table__heading--action">Action</th>
        </tr>
      </thead>
      <tbody>
        <tr
          v-for="product in products"
          :key="product.key"
          class="product-table__row"
          :data-product-id="product.id"
        >
          <td
            v-for="column in columns"
            :key="column.key"
            class="product-table__cell"
            :class="`product-table__${column.key}`"
            :data-label="column.label"
          >
            {{ product[column.key] }}
          </td>
          <td class="product-table__cell product-table__action" data-label="Action">
            <div class="product-table__actions">
              <BaseButton
                variant="primary"
                :disabled="isRowPending(product.key)"
                :aria-label="`Add ${product.title}`"
                data-action="add"
                @click="emit('add', product)"
              >
                Add
              </BaseButton>
              <BaseButton
                variant="danger"
                :disabled="isRowPending(product.key)"
                :aria-label="`Delete ${product.title}`"
                data-action="delete"
                @click="emit('delete', product)"
              >
                Delete
              </BaseButton>
            </div>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
