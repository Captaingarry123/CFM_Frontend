export function formatKpiBadge(value) {
  if (value == null) return null;
  if (typeof value === 'number') {
    if (value <= 0) return null;
    return value > 99 ? '99+' : String(value);
  }
  return value;
}

export function resolveKpiSidebarBadge() {
  return null;
}
