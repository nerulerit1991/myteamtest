import { ref, onMounted, onBeforeUnmount } from 'vue';
import { fetchProducts, addProduct, deleteProduct } from '../api/products';
import { getErrorMessage } from '../utils/getErrorMessage';

/*========== USE PRODUCTS ==========*/
export const useProducts = ({ limit = 10 } = {}) => {
  const products = ref([]);
  const isLoading = ref(false);
  const error = ref('');
  const actionError = ref('');
  const pendingKeys = ref([]);
  let controller = null;
  let keyCounter = 0;

  /*========== TO ROW ==========*/
  // The API can return the same id for created items, so each row gets its own unique key.
  const toRow = (product, isLocal = false) => {
    keyCounter += 1;
    return { ...product, key: `product-row-${keyCounter}`, isLocal };
  };
  /*========== END TO ROW ==========*/

  /*========== SET PENDING ==========*/
  const setPending = (key, pending) => {
    pendingKeys.value = pending
      ? [...pendingKeys.value, key]
      : pendingKeys.value.filter((pendingKey) => pendingKey !== key);
  };
  /*========== END SET PENDING ==========*/

  /*========== IS PENDING ==========*/
  const isPending = (key) => pendingKeys.value.includes(key);
  /*========== END IS PENDING ==========*/

  /*========== LOAD PRODUCTS ==========*/
  const loadProducts = async () => {
    controller?.abort();
    const current = new AbortController();
    controller = current;
    isLoading.value = true;
    error.value = '';
    actionError.value = '';

    try {
      const items = await fetchProducts({ limit, signal: current.signal });
      products.value = items.map((item) => toRow(item));
    } catch (err) {
      if (err?.name === 'CanceledError') return;
      error.value = getErrorMessage(err);
    } finally {
      if (controller === current) isLoading.value = false;
    }
  };
  /*========== END LOAD PRODUCTS ==========*/

  /*========== ADD ROW ==========*/
  // Duplicates a product through the API and inserts it right after the source row.
  const addRow = async (row) => {
    if (!row || isPending(row.key)) return;
    setPending(row.key, true);
    actionError.value = '';

    try {
      const created = await addProduct({
        title: row.title,
        description: row.description,
        category: row.category,
      });
      if (!created) throw new Error('Invalid product response');

      const index = products.value.findIndex((item) => item.key === row.key);
      const next = [...products.value];
      next.splice(index === -1 ? next.length : index + 1, 0, toRow(created, true));
      products.value = next;
    } catch (err) {
      actionError.value = err?.userMessage ? err.userMessage : 'The product could not be added. Please try again.';
    } finally {
      setPending(row.key, false);
    }
  };
  /*========== END ADD ROW ==========*/

  /*========== DELETE ROW ==========*/
  // Rows created in this session do not exist on the server, so they are only removed locally.
  const deleteRow = async (row) => {
    if (!row || isPending(row.key)) return;
    setPending(row.key, true);
    actionError.value = '';

    try {
      if (!row.isLocal) await deleteProduct(row.id);
      products.value = products.value.filter((item) => item.key !== row.key);
    } catch (err) {
      actionError.value = err?.userMessage ? err.userMessage : 'The product could not be deleted. Please try again.';
    } finally {
      setPending(row.key, false);
    }
  };
  /*========== END DELETE ROW ==========*/

  onMounted(loadProducts);
  onBeforeUnmount(() => controller?.abort());

  return { products, isLoading, error, actionError, pendingKeys, loadProducts, addRow, deleteRow };
};
/*========== END USE PRODUCTS ==========*/
