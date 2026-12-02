import { describe, expect, it } from 'vitest';
import { parseProduct, parseProducts } from './parseProducts';

const validItem = {
  id: 1,
  title: ' Essence Mascara ',
  description: 'Long lashes.',
  category: 'beauty',
  price: 9.99,
};

describe('parseProduct', () => {
  it('keeps only the table fields and trims strings', () => {
    expect(parseProduct(validItem)).toEqual({
      id: 1,
      title: 'Essence Mascara',
      description: 'Long lashes.',
      category: 'beauty',
    });
  });

  it('rejects items without a numeric id or a title', () => {
    expect(parseProduct({ ...validItem, id: '1' })).toBeNull();
    expect(parseProduct({ ...validItem, title: '  ' })).toBeNull();
    expect(parseProduct(null)).toBeNull();
  });

  it('defaults missing description and category to empty strings', () => {
    expect(parseProduct({ id: 2, title: 'Item' })).toEqual({
      id: 2,
      title: 'Item',
      description: '',
      category: '',
    });
  });
});

describe('parseProducts', () => {
  it('returns valid products and drops malformed ones', () => {
    const result = parseProducts({ products: [validItem, { id: 'x' }], total: 2, skip: 0, limit: 30 });
    expect(result).toHaveLength(1);
    expect(result[0]?.id).toBe(1);
  });

  it('throws on an unexpected body', () => {
    expect(() => parseProducts({})).toThrow();
    expect(() => parseProducts('oops')).toThrow();
  });
});
