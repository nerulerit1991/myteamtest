/*========== TO TEXT ==========*/
const toText = (value) => (typeof value === 'string' ? value.trim() : '');
/*========== END TO TEXT ==========*/

/*========== NORMALIZE PRODUCT ==========*/
// Validates an untrusted API product and keeps only the fields the UI renders.
export const normalizeProduct = (raw) => {
  if (!raw || typeof raw !== 'object') return null;

  const id = Number(raw.id);
  if (!Number.isInteger(id) || id <= 0) return null;

  return {
    id,
    title: toText(raw.title),
    description: toText(raw.description),
    category: toText(raw.category),
  };
};
/*========== END NORMALIZE PRODUCT ==========*/
