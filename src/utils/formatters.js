/**
 * Format a numeric percentage safely so null/undefined/NaN never render as "null%".
 */
export function formatPct(value, fallback = '—', signed = false) {
  if (value === null || value === undefined || value === '') return fallback;
  const num = Number(value);
  if (!Number.isFinite(num)) return fallback;
  const prefix = signed && num > 0 ? '+' : '';
  return `${prefix}${num}%`;
}
