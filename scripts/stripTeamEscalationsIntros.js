/* eslint-disable */
// One-shot script: strip the leading `info-bar` description blocks from
// every panel of the Team & Escalations screens (Task Delegation,
// Team Monitor, Escalations, KPI Dashboard) in both the structured and
// flat portalScreens JSON files.

const fs = require('fs');
const path = require('path');

const SCREEN_IDS = ['s-taskdelegate', 's-teammonitor', 's-escalations', 's-kpi'];

const STRUCT_JSON_PATH = path.resolve(
  __dirname,
  '..',
  'src',
  'pages',
  'crewingOfficer',
  'portalScreensStructured.json'
);
const FLAT_JSON_PATH = path.resolve(
  __dirname,
  '..',
  'src',
  'pages',
  'crewingOfficer',
  'portalScreens.json'
);

const stripInfoBars = (html) =>
  html.replace(/\s*<div class="info-bar"[^>]*>[\s\S]*?<\/div>\s*/g, '\n');

// --- structured json ---
const struct = JSON.parse(fs.readFileSync(STRUCT_JSON_PATH, 'utf8'));
SCREEN_IDS.forEach((id) => {
  const screen = struct[id];
  if (!screen || !Array.isArray(screen.panels)) {
    console.log(`[struct] ${id}: no panels, skipped`);
    return;
  }
  screen.panels.forEach((panel, idx) => {
    if (!panel || typeof panel.html !== 'string') return;
    const before = panel.html.length;
    panel.html = stripInfoBars(panel.html);
    console.log(`[struct] ${id} panel #${idx}: ${before} -> ${panel.html.length} chars`);
  });
});
fs.writeFileSync(STRUCT_JSON_PATH, JSON.stringify(struct, null, 0));

// --- flat json ---
const flat = JSON.parse(fs.readFileSync(FLAT_JSON_PATH, 'utf8'));
SCREEN_IDS.forEach((id) => {
  const v = flat[id];
  if (typeof v !== 'string') {
    console.log(`[flat] ${id}: not a string, skipped`);
    return;
  }
  const before = v.length;
  flat[id] = stripInfoBars(v);
  console.log(`[flat] ${id}: ${before} -> ${flat[id].length} chars`);
});
fs.writeFileSync(FLAT_JSON_PATH, JSON.stringify(flat, null, 0));

console.log('Done.');
