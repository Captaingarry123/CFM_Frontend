export function toneClass(tone) {
  if (tone === 'rd' || tone === 'danger') return 'danger';
  if (tone === 'yl' || tone === 'gold') return 'gold';
  if (tone === 'gn' || tone === 'green') return 'green';
  if (tone === 'bl' || tone === 'blue') return 'blue';
  return 'gray';
}

export function statusBadgeClass(status) {
  const tone = status?.tone || 'gy';
  return `b b-${toneClass(tone)}`;
}
