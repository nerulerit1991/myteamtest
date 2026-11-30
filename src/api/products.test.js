import { describe, it, expect, vi, beforeEach } from 'vitest';
import httpClient from './httpClient';
import { fetchProducts, addProduct, deleteProduct } from './products';

// Hoisted by Vitest above the imports, so no real HTTP client (or axios) is loaded.
vi.mock('./httpClient', () => ({
  default: { get: vi.fn(), post: vi.fn(), delete: vi.fn() },
}));

describe('products API', () => {
  beforeEach(() => {
    vi.clearAllMocks();
  });

  it('requests /products and returns normalized products', async () => {
    httpClient.get.mockResolvedValue({
      data: { products: [{ id: 1, title: 'Mascara', description: 'Desc', category: 'beauty' }, { id: 'bad' }] },
    });

    const result = await fetchProducts({ limit: 10 });

    expect(httpClient.get).toHaveBeenCalledWith('/products', {
      params: { limit: 10, select: 'title,description,category' },
      signal: undefined,
    });
    expect(result).toEqual([{ id: 1, title: 'Mascara', description: 'Desc', category: 'beauty' }]);
  });

  it('returns an empty list when the response has no products array', async () => {
    httpClient.get.mockResolvedValue({ data: {} });
    expect(await fetchProducts()).toEqual([]);
  });

  it('posts a new product to /products/add', async () => {
    httpClient.post.mockResolvedValue({ data: { id: 195, title: 'A', description: 'B', category: 'c' } });
    const result = await addProduct({ title: 'A', description: 'B', category: 'c' });
    expect(httpClient.post).toHaveBeenCalledWith('/products/add', { title: 'A', description: 'B', category: 'c' });
    expect(result).toEqual({ id: 195, title: 'A', description: 'B', category: 'c' });
  });

  it('deletes a product by encoded id', async () => {
    httpClient.delete.mockResolvedValue({ data: { id: 1, isDeleted: true } });
    await deleteProduct(1);
    expect(httpClient.delete).toHaveBeenCalledWith('/products/1');
  });
});
