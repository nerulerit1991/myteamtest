import http from './http';
import type { Product } from '../types/product';
import { parseProducts } from '../utils/parseProducts';

/*========== FETCH PRODUCTS ==========*/
/** GET /products — returns the validated product list. */
export const fetchProducts = async (signal?: AbortSignal): Promise<Product[]> => {
  const { data } = await http.get<unknown>('/products', { signal });
  return parseProducts(data);
};
/*========== END FETCH PRODUCTS ==========*/
