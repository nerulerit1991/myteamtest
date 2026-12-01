import { describe, expect, it } from 'vitest';
import { normalizeProduct, normalizeProducts } from './normalizeProduct';

describe('normalizeProduct', () => {
  it('keeps the fields used by the table', () => {
    expect(
      normalizeProduct({
        id: 1,
        title: ' Essence Mascara ',
        description: 'Volumising mascara.',
        category: 'beauty',
        price: 9.99,
      }),
    ).toEqual({ id: 1, title: 'Essence Mascara', description: 'Volumising mascara.', category: 'beauty' });
  });

  it('defaults missing optional text to an empty string', () => {
    expect(normalizeProduct({ id: 2, title: 'Perfume' })).toEqual({
      id: 2,
      title: 'Perfume',
      description: '',
      category: '',
    });
  });

  it('rejects items without a valid id or title', () => {
    expect(normalizeProduct(null)).toBeNull();
    expect(normalizeProduct('product')).toBeNull();
    expect(normalizeProduct({ id: '3', title: 'x' })).toBeNull();
    expect(normalizeProduct({ id: 1.5, title: 'x' })).toBeNull();
    expect(normalizeProduct({ id: 4, title: '   ' })).toBeNull();
  });
});

describe('normalizeProducts', () => {
  it('filters out invalid items', () => {
    expect(normalizeProducts([{ id: 1, title: 'A' }, { title: 'B' }, 42])).toHaveLength(1);
  });

  it('returns an empty list for non-array input', () => {
    expect(normalizeProducts(undefined)).toEqual([]);
    expect(normalizeProducts({ products: [] })).toEqual([]);
  });
});
