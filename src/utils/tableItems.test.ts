import { describe, expect, it } from 'vitest';
import { addItemAfter, createItem, getNextItemId, removeItem } from './tableItems';
import type { TableItem } from '../types/tableItem';

const items: TableItem[] = [
  { id: 1, title: 'A', description: 'First', category: 'X' },
  { id: 5, title: 'B', description: 'Second', category: 'Y' },
];

describe('getNextItemId', () => {
  it('returns max id + 1, or 1 for an empty list', () => {
    expect(getNextItemId(items)).toBe(6);
    expect(getNextItemId([])).toBe(1);
  });
});

describe('addItemAfter', () => {
  it('inserts a new item right after the given row', () => {
    const result = addItemAfter(items, 1);
    expect(result.map((item) => item.id)).toEqual([1, 6, 5]);
    expect(result[1]).toEqual(createItem(6));
  });

  it('appends when the row is not found and does not mutate the input', () => {
    const result = addItemAfter(items, 99);
    expect(result.map((item) => item.id)).toEqual([1, 5, 6]);
    expect(items).toHaveLength(2);
  });

  it('appends when afterId is null', () => {
    expect(addItemAfter(items, null).map((item) => item.id)).toEqual([1, 5, 6]);
  });
});

describe('removeItem', () => {
  it('removes only the matching item', () => {
    expect(removeItem(items, 1).map((item) => item.id)).toEqual([5]);
    expect(removeItem(items, 99)).toHaveLength(2);
  });
});
