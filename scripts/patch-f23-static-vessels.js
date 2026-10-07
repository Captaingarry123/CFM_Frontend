const fs = require('fs');

function patchPanelHtml(html, tbodyId) {
  return html.replace(
    /<tbody(?:\s[^>]*)?>[\s\S]*?<\/tbody>/,
    `<tbody id="${tbodyId}"><tr><td colspan="20" style="text-align:center;padding:16px;color:var(--text2)">Loading live vessel register…</td></tr></tbody>`
  );
}

function patchScreen(file, screenId, panelId, tbodyId, extraHtmlFn) {
  const j = JSON.parse(fs.readFileSync(file, 'utf8'));
  const screen = j[screenId];
  if (!screen?.panels) {
    console.log('skip', screenId);
    return;
  }
  const panel = screen.panels.find((p) => p.id === panelId);
  if (!panel) {
    console.log('no panel', panelId);
    return;
  }
  let html = panel.html;
  if (extraHtmlFn) html = extraHtmlFn(html);
  panel.html = patchPanelHtml(html, tbodyId);
  fs.writeFileSync(file, JSON.stringify(j));
  console.log('patched', file, screenId, panelId);
}

const supt = 'c:/Projects/Charter Fleet Merine/Crewdex_Frontend/src/pages/crewingSuperintendent/portalScreensStructured.json';
patchScreen(supt, 's-onboard', 'ob-0', 'supt-fleet-overview-tbody', (html) =>
  html.replace(
    'Fleet Crew Report</button> <button class="tbtn gold"',
    'Fleet Crew Report</button> <button class="tbtn blue"><i class="fa-solid fa-clipboard-list"></i> Schedule Inspection</button> <button class="tbtn gold"'
  )
);

const officer = 'c:/Projects/Charter Fleet Merine/Crewdex_Frontend/src/pages/crewingOfficer/portalScreensStructured.json';
patchScreen(officer, 's-vessellist', 'vsl-0', 'co-vessel-list-tbody');
patchScreen(officer, 's-vessellinks', 'vln-0', 'ca-vessel-comms-tbody');
console.log('done');
