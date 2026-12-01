import http, { ApiError } from './http';
import type { Product, ProductInput } from '../types/product';
import { normalizeProducts, toProduct } from '../utils/normalizeProducts';

/** Ask the API only for the fields the table shows (smaller payload). */
const PRODUCT_FIELDS = 'id,title,description,category';
const DEFAULT_LIMIT = 10;

/*========== FETCH PRODUCTS ==========*/
/** GET https://dummyjson.com/products */
export const fetchProducts = async (limit: number = DEFAULT_LIMIT): Promise<Product[]> => {
  const { data } = await http.get<unknown>('/products', {
    params: { limit, select: PRODUCT_FIELDS },
  });
  return normalizeProducts(data);
};
/*========== END FETCH PRODUCTS ==========*/

/*========== ADD PRODUCT ==========*/
/** POST /products/add (the demo API simulates the insert and echoes the product back). */
export const addProduct = async (input: ProductInput): Promise<Product> => {
  const { data } = await http.post<unknown>('/products/add', input);
  const product = toProduct(data);
  if (!product) throw new ApiError('The product could not be added. Please try again.');
  return product;
};
/*========== END ADD PRODUCT ==========*/

/*========== DELETE PRODUCT ==========*/
/** DELETE /products/:id (simulated by the demo API). */
export const deleteProduct = async (id: number): Promise<void> => {
  await http.delete(`/products/${encodeURIComponent(String(id))}`);
};
/*========== END DELETE PRODUCT ==========*/
