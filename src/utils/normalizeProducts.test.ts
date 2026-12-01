import { describe, expect, it } from 'vitest';
import { formatCategory, normalizeProducts, toProduct } from './normalizeProducts';

describe('toProduct', () => {
  it('keeps only the fields the table needs', () => {
    expect(
      toProduct({ id: 1, title: ' Mascara ', description: 'Lash', category: 'beauty', price: 9.99 }),
    ).toEqual({ id: 1, title: 'Mascara', description: 'Lash', category: 'beauty' });
  });

  it('rejects items without a numeric id', () => {
    expect(toProduct({ id: '1', title: 'x' })).toBeNull();
    expect(toProduct(null)).toBeNull();
    expect(toProduct([1])).toBeNull();
  });

  it('defaults non-string fields to empty strings', () => {
    expect(toProduct({ id: 2, title: 5, description: null })).toEqual({
      id: 2,
      title: '',
      description: '',
      category: '',
    });
  });
});

describe('normalizeProducts', () => {
  it('returns valid products from the payload', () => {
    const payload = { products: [{ id: 1, title: 'A', description: 'B', category: 'c' }, { title: 'no id' }] };
    expect(normalizeProducts(payload)).toEqual([{ id: 1, title: 'A', description: 'B', category: 'c' }]);
  });

  it('returns an empty list for malformed payloads', () => {
    expect(normalizeProducts(undefined)).toEqual([]);
    expect(normalizeProducts({ products: 'nope' })).toEqual([]);
  });
});

describe('formatCategory', () => {
  it('turns slugs into readable labels', () => {
    expect(formatCategory('home-decoration')).toBe('Home decoration');
    expect(formatCategory('beauty')).toBe('Beauty');
    expect(formatCategory('')).toBe('');
  });
});
