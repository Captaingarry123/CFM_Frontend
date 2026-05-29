const fs = require('fs');
const path = require('path');

const structuredPath = path.join(__dirname, '../src/pages/crewingOfficer/portalScreensStructured.json');

const data = JSON.parse(fs.readFileSync(structuredPath, 'utf8'));

const signon = data['s-signonoff'];
const vacation = data['s-vacation'];

if (!signon || !vacation) {
  console.error('Missing s-signonoff or s-vacation screen');
  process.exit(1);
}

if (signon.tabs.some((tab) => tab.label === 'Currently on Leave')) {
  console.log('Vacation tabs already merged into s-signonoff — skipping.');
  process.exit(0);
}

const baseIndex = signon.tabs.length;

const vacationTabs = vacation.tabs.map((tab, i) => ({
  ...tab,
  group: 'soo',
  index: baseIndex + i,
  active: false,
}));

const vacationPanels = vacation.panels.map((panel, i) => ({
  ...panel,
  group: 'soo',
  id: `soo-${baseIndex + i}`,
  index: baseIndex + i,
  html: panel.html.replace(/\n<\/div>\n<\/div>\s*$/, ''),
}));

signon.tabs = [...signon.tabs, ...vacationTabs];
signon.panels = [...signon.panels, ...vacationPanels];

fs.writeFileSync(structuredPath, JSON.stringify(data, null, 0), 'utf8');

console.log('Merged vacation tabs into s-signonoff:');
console.log(
  signon.tabs.map((t) => `${t.index}: ${t.label}`).join('\n')
);
