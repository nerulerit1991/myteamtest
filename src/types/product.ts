/** A product as used by the UI (only the fields the homepage table needs). */
export interface Product {
  id: number;
  title: string;
  description: string;
  category: string;
}

/** Payload sent to the API when adding a product. */
export type ProductInput = Omit<Product, 'id'>;

/** A table row: a product plus a stable, unique key for rendering and pending state. */
export interface ProductRow extends Product {
  rowKey: string;
  /** True for rows created in this session (not persisted by the demo API). */
  isLocal: boolean;
}
