export function parseIsoDate(iso) {
  const parts = String(iso).split('-');
  return new Date(+parts[0], +parts[1] - 1, +parts[2]);
}

export function toIsoDate(dt) {
  return `${dt.getFullYear()}-${String(dt.getMonth() + 1).padStart(2, '0')}-${String(dt.getDate()).padStart(2, '0')}`;
}

export function addDays(iso, days) {
  const x = parseIsoDate(iso);
  x.setDate(x.getDate() + days);
  return toIsoDate(x);
}

export function fmtDue(iso) {
  const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  const p = parseIsoDate(iso);
  return `${p.getDate()} ${months[p.getMonth()]} ${p.getFullYear()}`;
}

export function cap(value) {
  const s = String(value || '');
  return s ? s.charAt(0).toUpperCase() + s.slice(1) : '';
}
