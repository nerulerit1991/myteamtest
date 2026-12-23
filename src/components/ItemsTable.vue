<script setup lang="ts">
import type { TableItem } from '../types/tableItem';

defineProps<{
  items: TableItem[];
  caption: string;
}>();

const emit = defineEmits<{
  add: [afterId: number | null];
  delete: [id: number];
}>();
</script>

<template>
  <div class="items-table" role="region" :aria-label="caption" tabindex="0">
    <table class="items-table__table">
      <caption class="items-table__caption">{{ caption }}</caption>
      <thead class="items-table__head">
        <tr>
          <th scope="col" class="items-table__heading">Title</th>
          <th scope="col" class="items-table__heading">Description</th>
          <th scope="col" class="items-table__heading">Category</th>
          <th scope="col" class="items-table__heading">Action</th>
        </tr>
      </thead>
      <tbody class="items-table__body">
        <tr v-for="item in items" :key="item.id" class="items-table__row">
          <td class="items-table__cell items-table__cell--title" data-label="Title">{{ item.title }}</td>
          <td class="items-table__cell" data-label="Description">{{ item.description }}</td>
          <td class="items-table__cell items-table__cell--nowrap" data-label="Category">{{ item.category }}</td>
          <td class="items-table__cell items-table__cell--nowrap" data-label="Action">
            <div class="items-table__actions">
              <button
                type="button"
                class="items-table__button items-table__button--add"
                :aria-label="`Add item after ${item.title}`"
                @click="emit('add', item.id)"
              >
                Add
              </button>
              <button
                type="button"
                class="items-table__button items-table__button--delete"
                :aria-label="`Delete ${item.title}`"
                @click="emit('delete', item.id)"
              >
                Delete
              </button>
            </div>
          </td>
        </tr>
        <tr v-if="items.length === 0" class="items-table__row">
          <td class="items-table__cell items-table__cell--empty" colspan="3">No items yet.</td>
          <td class="items-table__cell items-table__cell--nowrap" data-label="Action">
            <button
              type="button"
              class="items-table__button items-table__button--add"
              aria-label="Add a new item"
              @click="emit('add', null)"
            >
              Add
            </button>
          </td>
        </tr>
      </tbody>
    </table>
  </div>
</template>
