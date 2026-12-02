import { onBeforeUnmount, onMounted, ref } from 'vue';
import { fetchProducts } from '../api/products';
import type { Product } from '../types/product';

/*========== USE PRODUCTS ==========*/
/** Loads products on mount and exposes local add / delete actions for the homepage table. */
export const useProducts = () => {
  const products = ref<Product[]>([]);
  const isLoading = ref(false);
  const errorMessage = ref('');

  // Rows added locally get negative ids so they never clash with API ids.
  let nextLocalId = -1;
  let controller: AbortController | null = null;

  /*========== LOAD PRODUCTS ==========*/
  const loadProducts = async (): Promise<void> => {
    if (isLoading.value) return;

    const request = new AbortController();
    controller = request;
    isLoading.value = true;
    errorMessage.value = '';

    try {
      products.value = await fetchProducts(request.signal);
    } catch (error) {
      if (request.signal.aborted) return;
      errorMessage.value = error instanceof Error ? error.message : 'Unable to load products.';
    } finally {
      isLoading.value = false;
    }
  };
  /*========== END LOAD PRODUCTS ==========*/

  /*========== ADD PRODUCT ==========*/
  /** Inserts a copy of the given row right below it. */
  const addProduct = (source: Product): void => {
    const index = products.value.findIndex((product) => product.id === source.id);
    if (index === -1) return;

    const copy: Product = { ...source, id: nextLocalId-- };
    products.value.splice(index + 1, 0, copy);
  };
  /*========== END ADD PRODUCT ==========*/

  /*========== DELETE PRODUCT ==========*/
  const deleteProduct = (id: number): void => {
    products.value = products.value.filter((product) => product.id !== id);
  };
  /*========== END DELETE PRODUCT ==========*/

  onMounted(loadProducts);
  onBeforeUnmount(() => controller?.abort());

  return { products, isLoading, errorMessage, loadProducts, addProduct, deleteProduct };
};
/*========== END USE PRODUCTS ==========*/
