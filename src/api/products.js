import httpClient from './httpClient';
import { normalizeProduct } from '../utils/normalizeProduct';

const PRODUCT_FIELDS = 'title,description,category';

/*========== FETCH PRODUCTS ==========*/
export const fetchProducts = async ({ limit = 10, signal } = {}) => {
  const { data } = await httpClient.get('/products', {
    params: { limit, select: PRODUCT_FIELDS },
    signal,
  });
  const items = Array.isArray(data?.products) ? data.products : [];
  return items.map(normalizeProduct).filter(Boolean);
};
/*========== END FETCH PRODUCTS ==========*/

/*========== ADD PRODUCT ==========*/
export const addProduct = async ({ title, description, category }) => {
  const { data } = await httpClient.post('/products/add', { title, description, category });
  return normalizeProduct(data);
};
/*========== END ADD PRODUCT ==========*/

/*========== DELETE PRODUCT ==========*/
export const deleteProduct = async (id) => {
  const { data } = await httpClient.delete(`/products/${encodeURIComponent(id)}`);
  return data;
};
/*========== END DELETE PRODUCT ==========*/
