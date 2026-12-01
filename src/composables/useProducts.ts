import { reactive, ref } from 'vue';
import { addProduct, deleteProduct, fetchProducts } from '../api/products';
import { toApiError } from '../api/http';
import type { Product, ProductRow } from '../types/product';

/*========== USE PRODUCTS ==========*/
/** Loads the homepage products and handles the table's Add / Delete actions. */
export const useProducts = () => {
  const rows = ref<ProductRow[]>([]);
  const isLoading = ref(false);
  const errorMessage = ref<string | null>(null);
  const pendingKeys = reactive(new Set<string>());
  let rowCounter = 0;

  /*========== TO ROW ==========*/
  const toRow = (product: Product, isLocal = false): ProductRow => {
    rowCounter += 1;
    return { ...product, rowKey: `product-${product.id}-${rowCounter}`, isLocal };
  };
  /*========== END TO ROW ==========*/

  /*========== RUN ROW ACTION ==========*/
  /** Runs one action per row at a time; the row's buttons stay disabled while it is pending. */
  const runRowAction = async (row: ProductRow, action: () => Promise<void>): Promise<void> => {
    if (pendingKeys.has(row.rowKey)) return;
    pendingKeys.add(row.rowKey);
    errorMessage.value = null;
    try {
      await action();
    } catch (error: unknown) {
      errorMessage.value = toApiError(error).message;
    } finally {
      pendingKeys.delete(row.rowKey);
    }
  };
  /*========== END RUN ROW ACTION ==========*/

  /*========== LOAD PRODUCTS ==========*/
  const loadProducts = async (): Promise<void> => {
    if (isLoading.value) return;
    isLoading.value = true;
    errorMessage.value = null;
    try {
      const products = await fetchProducts();
      rows.value = products.map((product) => toRow(product));
    } catch (error: unknown) {
      errorMessage.value = toApiError(error).message;
    } finally {
      isLoading.value = false;
    }
  };
  /*========== END LOAD PRODUCTS ==========*/

  /*========== ADD ROW ==========*/
  /** Adds a copy of the row (through the API) right below it. */
  const addRow = (row: ProductRow): Promise<void> =>
    runRowAction(row, async () => {
      const created = await addProduct({
        title: row.title,
        description: row.description,
        category: row.category,
      });
      const index = rows.value.findIndex((item) => item.rowKey === row.rowKey);
      rows.value.splice(index === -1 ? rows.value.length : index + 1, 0, toRow(created, true));
    });
  /*========== END ADD ROW ==========*/

  /*========== DELETE ROW ==========*/
  const deleteRow = (row: ProductRow): Promise<void> =>
    runRowAction(row, async () => {
      // Rows added in this session are not stored by the demo API, so only remote rows are deleted there.
      if (!row.isLocal) await deleteProduct(row.id);
      rows.value = rows.value.filter((item) => item.rowKey !== row.rowKey);
    });
  /*========== END DELETE ROW ==========*/

  return { rows, isLoading, errorMessage, pendingKeys, loadProducts, addRow, deleteRow };
};
/*========== END USE PRODUCTS ==========*/
