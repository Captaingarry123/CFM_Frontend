/* eslint-disable */
// One-shot: drop the "Report New Incident" tab + its form panel from the
// Crew Incident Reports screen (s-incidents). Re-indexes the remaining tabs
// and panels so they stay sequential.

const fs = require('fs');
const path = require('path');
 
const STRUCT_JSON_PATH = path.resolve(
  __dirname,
  '..',
  'src',
  'pages',
  'crewingOfficer',
  'portalScreensStructured.json'
);

const struct = JSON.parse(fs.readFileSync(STRUCT_JSON_PATH, 'utf8'));
const screen = struct['s-incidents'];

// Keep every tab/panel except the one labelled "Report New Incident".
const keepTabs = screen.tabs.filter(
  (t) => !/report\s+new\s+incident/i.test(t.label)
);
const keepIds = new Set(
  screen.tabs
    .filter((t) => /report\s+new\s+incident/i.test(t.label))
    .map((t) => `inc-${t.index}`)
);
const keepPanels = screen.panels.filter((p) => !keepIds.has(p.id));

// Reassign sequential indices and matching panel ids.
const group = screen.tabs[0]?.group || 'inc';
screen.tabs = keepTabs.map((t, i) => ({
  group,
  index: i,
  label: t.label,
  active: i === 0,
}));
screen.panels = keepPanels.map((p, i) => ({
  group,
  index: i,
  id: `${group}-${i}`,
  active: i === 0,
  html: p.html,
}));
screen.defaultTabIndex = 0;

fs.writeFileSync(STRUCT_JSON_PATH, JSON.stringify(struct, null, 0));

console.log('Final tabs:');
screen.tabs.forEach((t) => console.log(' ', t.index, JSON.stringify(t.label)));
console.log('Final panels:');
screen.panels.forEach((p) => console.log(' ', p.index, p.id, 'len=' + p.html.length));
