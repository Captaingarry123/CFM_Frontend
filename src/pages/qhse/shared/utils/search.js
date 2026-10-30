/** Keep user-entered filter text as plain, bounded search data. */
export function sanitizeSearchQuery(value) {
  return String(value ?? "")
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/<[^>]*>/g, " ")
    .slice(0, 120);
}
