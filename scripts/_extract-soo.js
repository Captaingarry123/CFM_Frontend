const fs = require('fs');
const d = JSON.parse(fs.readFileSync('src/pages/crewingOfficer/portalScreens.json', 'utf8'));
const html = d['s-signonoff'];
const extract = (id) => {
  const marker = `id="${id}"`;
  const start = html.indexOf(marker);
  if (start < 0) return `NOT FOUND ${id}`;
  const next = html.indexOf('<div class="tp"', start + marker.length);
  return html.substring(start, next > 0 ? next : html.length);
};
console.log('=== SOO-1 ===\n', extract('soo-1'));
console.log('\n=== SOO-2 ===\n', extract('soo-2'));
