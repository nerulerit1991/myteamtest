import type { TableItem } from '../types/tableItem';

/*========== GET NEXT ITEM ID ==========*/
export const getNextItemId = (items: readonly TableItem[]): number =>
  items.reduce((max, item) => Math.max(max, item.id), 0) + 1;
/*========== END GET NEXT ITEM ID ==========*/

/*========== CREATE ITEM ==========*/
export const createItem = (id: number): TableItem => ({
  id,
  title: `New item ${id}`,
  description: 'Newly added item.',
  category: 'Uncategorized',
});
/*========== END CREATE ITEM ==========*/

/*========== ADD ITEM AFTER ==========*/
// Returns a new list with a fresh item inserted right after the item with `afterId`
// (or at the end when `afterId` is null or not found).
export const addItemAfter = (items: readonly TableItem[], afterId: number | null): TableItem[] => {
  const newItem = createItem(getNextItemId(items));
  const index = afterId === null ? -1 : items.findIndex((item) => item.id === afterId);
  if (index === -1) return [...items, newItem];
  return [...items.slice(0, index + 1), newItem, ...items.slice(index + 1)];
};
/*========== END ADD ITEM AFTER ==========*/

/*========== REMOVE ITEM ==========*/
export const removeItem = (items: readonly TableItem[], id: number): TableItem[] =>
  items.filter((item) => item.id !== id);
/*========== END REMOVE ITEM ==========*/
