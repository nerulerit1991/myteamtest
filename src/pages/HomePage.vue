<script setup lang="ts">
import { ref } from 'vue';
import ItemsTable from '../components/ItemsTable.vue';
import type { TableItem } from '../types/tableItem';
import { addItemAfter, removeItem } from '../utils/tableItems';

const items = ref<TableItem[]>([
  { id: 1, title: 'Website redesign', description: 'Refresh the landing page layout and visuals.', category: 'Design' },
  { id: 2, title: 'API integration', description: 'Connect the contact form to the backend service.', category: 'Development' },
  { id: 3, title: 'SEO audit', description: 'Review page titles, meta tags and performance.', category: 'Marketing' },
]);

/*========== HANDLE ADD ==========*/
const handleAdd = (afterId: number | null) => {
  items.value = addItemAfter(items.value, afterId);
};
/*========== END HANDLE ADD ==========*/

/*========== HANDLE DELETE ==========*/
const handleDelete = (id: number) => {
  items.value = removeItem(items.value, id);
};
/*========== END HANDLE DELETE ==========*/
</script>

<template>
  <main class="home-page">
    <section class="home-page__section" aria-labelledby="home-page-title">
      <div class="container">
        <div class="row">
          <div class="column">
            <h1 id="home-page-title" class="home-page__title">Home</h1>
            <ItemsTable
              class="home-page__table"
              caption="Items list"
              :items="items"
              @add="handleAdd"
              @delete="handleDelete"
            />
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
