import { http, ApiError } from './http';
import { normalizeProduct, normalizeProducts } from '../utils/normalizeProduct';
import type { Product, ProductDraft, ProductListResponse } from '../types/product';

const PRODUCT_FIELDS = 'title,description,category';

/*========== FETCH PRODUCTS ==========*/
/** GET https://dummyjson.com/products */
export const fetchProducts = async (limit = 10): Promise<Product[]> => {
  const { data } = await http.get<ProductListResponse>('/products', {
    params: { limit, select: PRODUCT_FIELDS },
  });
  return normalizeProducts(data?.products);
};
/*========== END FETCH PRODUCTS ==========*/

/*========== ADD PRODUCT ==========*/
/** POST https://dummyjson.com/products/add (simulated by dummyjson, not persisted). */
export const addProduct = async (draft: ProductDraft): Promise<Product> => {
  const { data } = await http.post<unknown>('/products/add', draft);
  const product = normalizeProduct(data);
  if (!product) throw new ApiError('The product could not be added. Please try again.', null);
  return product;
};
/*========== END ADD PRODUCT ==========*/

/*========== DELETE PRODUCT ==========*/
/** DELETE https://dummyjson.com/products/:id (simulated by dummyjson, not persisted). */
export const deleteProduct = async (id: number): Promise<void> => {
  await http.delete(`/products/${encodeURIComponent(String(id))}`);
};
/*========== END DELETE PRODUCT ==========*/
