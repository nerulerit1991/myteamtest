import { describe, it, expect } from 'vitest';
import { normalizeProduct } from './normalizeProduct';

describe('normalizeProduct', () => {
  it('keeps only the fields the UI needs', () => {
    const raw = { id: 1, title: ' Mascara ', description: 'Long lasting', category: 'beauty', price: 9.99 };
    expect(normalizeProduct(raw)).toEqual({
      id: 1,
      title: 'Mascara',
      description: 'Long lasting',
      category: 'beauty',
    });
  });

  it('replaces non-string fields with empty strings', () => {
    expect(normalizeProduct({ id: 2, title: 42, description: null })).toEqual({
      id: 2,
      title: '',
      description: '',
      category: '',
    });
  });

  it('rejects invalid input', () => {
    expect(normalizeProduct(null)).toBeNull();
    expect(normalizeProduct('product')).toBeNull();
    expect(normalizeProduct({ id: 'abc' })).toBeNull();
    expect(normalizeProduct({ id: -1 })).toBeNull();
  });
});
