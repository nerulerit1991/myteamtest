import type { Product } from '../types/product';

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;

/*========== PARSE PRODUCT ==========*/
/** Narrows one untrusted API item to a Product, or returns null when it is malformed. */
export const parseProduct = (item: unknown): Product | null => {
  if (!isRecord(item)) return null;

  const { id, title, description, category } = item;
  if (typeof id !== 'number' || !Number.isFinite(id)) return null;
  if (typeof title !== 'string' || title.trim() === '') return null;

  return {
    id,
    title: title.trim(),
    description: typeof description === 'string' ? description.trim() : '',
    category: typeof category === 'string' ? category.trim() : '',
  };
};
/*========== END PARSE PRODUCT ==========*/

/*========== PARSE PRODUCTS ==========*/
/** Extracts valid products from an untrusted `/products` response body, dropping malformed items. */
export const parseProducts = (body: unknown): Product[] => {
  if (!isRecord(body) || !Array.isArray(body.products)) {
    throw new Error('Unexpected products response');
  }

  return body.products
    .map((item) => parseProduct(item))
    .filter((product): product is Product => product !== null);
};
/*========== END PARSE PRODUCTS ==========*/
