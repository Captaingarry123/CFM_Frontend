/**
 * Fix common UTF-8 mojibake (e.g. â€" instead of –) and normalize dash characters for display.
 */
const MOJIBAKE_REPLACEMENTS = [
  [/â€[\u0093\u201c"]/g, '\u2013'], // en-dash
  [/â€[\u0094\u201d]/g, '\u2014'], // em-dash
  [/â€™/g, "'"],
  [/â€œ/g, '"'],
  [/â€\u009d/g, '"'],
  [/Ã—/g, '\u00d7'],
  [/Ã©/g, 'e'],
  [/Ã¨/g, 'e'],
  [/Ã /g, 'A'],
  [/â\./g, ''],
  [/\uFFFD/g, '-'],
];

export function sanitizeDisplayText(value) {
  if (value == null || value === '') return value;
  let text = String(value);
  MOJIBAKE_REPLACEMENTS.forEach(([pattern, replacement]) => {
    text = text.replace(pattern, replacement);
  });
  return text.replace(/\s+/g, ' ').trim();
}

/** Parse dropdown labels like "R. Patel – 2/O (Contract: 01-Sep)" into parts. */
export function parseSignerOptionLabel(raw = '') {
  const text = sanitizeDisplayText(raw);
  if (!text) return { name: '', rank: '', meta: '' };

  const parenMatch = text.match(/^(.+?)\s*[(\uff08]([^)\uff09]+)[)\uff09]\s*$/);
  const meta = parenMatch ? sanitizeDisplayText(parenMatch[2]) : '';
  const head = parenMatch ? parenMatch[1].trim() : text;

  const dashMatch = head.match(/^(.+?)\s*[\u2013\u2014-]\s*(.+)$/);
  if (dashMatch) {
    return {
      name: sanitizeDisplayText(dashMatch[1]),
      rank: sanitizeDisplayText(dashMatch[2]),
      meta,
    };
  }

  return { name: text, rank: '', meta };
}

export function normalizeSignerEntry(rawName = '', rankFromForm = '') {
  const cleaned = sanitizeDisplayText(String(rawName || '').trim());
  if (!cleaned) return null;
  const parsed = parseSignerOptionLabel(cleaned);
  const name = parsed.name || cleaned;
  const rank = sanitizeDisplayText(rankFromForm || parsed.rank || '');
  return rank ? { name, rank } : { name };
}
