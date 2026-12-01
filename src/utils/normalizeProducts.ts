import type { Product } from '../types/product';

/*========== IS RECORD ==========*/
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);
/*========== END IS RECORD ==========*/

/*========== TO TEXT ==========*/
const toText = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');
/*========== END TO TEXT ==========*/

/*========== TO PRODUCT ==========*/
/** Validates one untrusted API item; returns null when it has no usable id. */
export const toProduct = (value: unknown): Product | null => {
  if (!isRecord(value)) return null;

  const { id } = value;
  if (typeof id !== 'number' || !Number.isFinite(id)) return null;

  return {
    id,
    title: toText(value.title),
    description: toText(value.description),
    category: toText(value.category),
  };
};
/*========== END TO PRODUCT ==========*/

/*========== NORMALIZE PRODUCTS ==========*/
/** Extracts valid products from an untrusted `{ products: [...] }` API payload. */
export const normalizeProducts = (payload: unknown): Product[] => {
  if (!isRecord(payload) || !Array.isArray(payload.products)) return [];

  return payload.products
    .map(toProduct)
    .filter((product): product is Product => product !== null);
};
/*========== END NORMALIZE PRODUCTS ==========*/

/*========== FORMAT CATEGORY ==========*/
/** Turns an API slug such as "home-decoration" into "Home decoration". */
export const formatCategory = (slug: string): string => {
  const label = slug.replace(/[-_]+/g, ' ').trim();
  return label ? label.charAt(0).toUpperCase() + label.slice(1) : '';
};
/*========== END FORMAT CATEGORY ==========*/
