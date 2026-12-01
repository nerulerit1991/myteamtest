import type { Product } from '../types/product';

/*========== IS RECORD ==========*/
const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null;
/*========== END IS RECORD ==========*/

/*========== READ STRING ==========*/
const readString = (value: unknown): string => (typeof value === 'string' ? value.trim() : '');
/*========== END READ STRING ==========*/

/*========== NORMALIZE PRODUCT ==========*/
/**
 * Turns one untrusted API item into a `Product`, or `null` when it lacks a valid id or title.
 */
export const normalizeProduct = (value: unknown): Product | null => {
  if (!isRecord(value)) return null;

  const { id } = value;
  const title = readString(value.title);
  if (typeof id !== 'number' || !Number.isInteger(id) || id < 0 || title === '') return null;

  return {
    id,
    title,
    description: readString(value.description),
    category: readString(value.category),
  };
};
/*========== END NORMALIZE PRODUCT ==========*/

/*========== NORMALIZE PRODUCTS ==========*/
/** Keeps only the valid items of an untrusted API list. */
export const normalizeProducts = (values: unknown): Product[] =>
  Array.isArray(values)
    ? values.map(normalizeProduct).filter((product): product is Product => product !== null)
    : [];
/*========== END NORMALIZE PRODUCTS ==========*/
