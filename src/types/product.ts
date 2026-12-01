/** Product fields used on the homepage (subset of https://dummyjson.com/products). */
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
}

/** A product as shown in the table; `key` stays unique even for duplicated rows. */
export interface ProductRow extends Product {
  key: string;
  /** True for rows added in this session (dummyjson does not persist them). */
  isLocal: boolean;
}

/** Shape of GET /products. */
export interface ProductListResponse {
  products: unknown[];
  total: number;
  skip: number;
  limit: number;
}

export type ProductDraft = Omit<Product, 'id'>;
