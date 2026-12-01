import { computed, ref } from 'vue';
import { addProduct, deleteProduct, fetchProducts } from '../api/products';
import { ApiError } from '../api/http';
import type { Product, ProductRow } from '../types/product';

/*========== TO ERROR MESSAGE ==========*/
const toErrorMessage = (error: unknown): string =>
  error instanceof ApiError ? error.message : 'Something went wrong. Please try again.';
/*========== END TO ERROR MESSAGE ==========*/

/*========== USE PRODUCTS ==========*/
/** Product list state for the homepage table: load, add and delete with per-row pending state. */
export const useProducts = () => {
  const rows = ref<ProductRow[]>([]);
  const isLoading = ref(false);
  const loadError = ref('');
  const statusMessage = ref('');
  const isStatusError = ref(false);
  const pendingKeys = ref<Set<string>>(new Set());
  let localCounter = 0;

  const isEmpty = computed(() => !isLoading.value && !loadError.value && rows.value.length === 0);

  /*========== TO ROW ==========*/
  const toRow = (product: Product, isLocal: boolean): ProductRow => ({
    ...product,
    isLocal,
    key: isLocal ? `local-${(localCounter += 1)}` : `product-${product.id}`,
  });
  /*========== END TO ROW ==========*/

  /*========== SET STATUS ==========*/
  const setStatus = (message: string, isError = false): void => {
    statusMessage.value = message;
    isStatusError.value = isError;
  };
  /*========== END SET STATUS ==========*/

  /*========== SET PENDING ==========*/
  const setPending = (key: string, pending: boolean): void => {
    const next = new Set(pendingKeys.value);
    if (pending) next.add(key);
    else next.delete(key);
    pendingKeys.value = next;
  };
  /*========== END SET PENDING ==========*/

  /*========== IS PENDING ==========*/
  const isPending = (key: string): boolean => pendingKeys.value.has(key);
  /*========== END IS PENDING ==========*/

  /*========== LOAD ==========*/
  const load = async (): Promise<void> => {
    if (isLoading.value) return;
    isLoading.value = true;
    loadError.value = '';
    try {
      const products = await fetchProducts();
      rows.value = products.map((product) => toRow(product, false));
    } catch (error) {
      loadError.value = toErrorMessage(error);
    } finally {
      isLoading.value = false;
    }
  };
  /*========== END LOAD ==========*/

  /*========== ADD ==========*/
  /** Adds a copy of the row (via POST /products/add) right below it. */
  const add = async (row: ProductRow): Promise<void> => {
    if (isPending(row.key)) return;
    setPending(row.key, true);
    try {
      const created = await addProduct({
        title: row.title,
        description: row.description,
        category: row.category,
      });
      const index = rows.value.findIndex((item) => item.key === row.key);
      const next = [...rows.value];
      next.splice(index + 1, 0, toRow(created, true));
      rows.value = next;
      setStatus(`"${created.title}" was added.`);
    } catch (error) {
      setStatus(toErrorMessage(error), true);
    } finally {
      setPending(row.key, false);
    }
  };
  /*========== END ADD ==========*/

  /*========== REMOVE ==========*/
  /** Deletes the row; rows added this session only exist locally, so they skip the request. */
  const remove = async (row: ProductRow): Promise<void> => {
    if (isPending(row.key)) return;
    setPending(row.key, true);
    try {
      if (!row.isLocal) await deleteProduct(row.id);
      rows.value = rows.value.filter((item) => item.key !== row.key);
      setStatus(`"${row.title}" was deleted.`);
    } catch (error) {
      setStatus(toErrorMessage(error), true);
    } finally {
      setPending(row.key, false);
    }
  };
  /*========== END REMOVE ==========*/

  return { rows, isLoading, loadError, isEmpty, statusMessage, isStatusError, isPending, load, add, remove };
};
/*========== END USE PRODUCTS ==========*/
