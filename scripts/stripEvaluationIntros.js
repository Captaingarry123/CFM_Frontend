/* eslint-disable */
// One-shot script: strip the leading h4 heading and intro `info-bar` from
// each Familiarization & Eval panel (evl-0 through evl-4). The History tab
// (evl-5) is left untouched.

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
const screen = struct['s-evaluation'];
if (!screen) throw new Error('s-evaluation not found');

const stripLeadingIntro = (html) => {
  let out = html;
  // Drop a leading <h4>...</h4> if present (only the first one, sitting at
  // the very top of the panel).
  out = out.replace(/^\s*<h4\b[^>]*>[\s\S]*?<\/h4>\s*/, '');
  // Drop the leading info-bar block.
  out = out.replace(/^\s*<div class="info-bar"[^>]*>[\s\S]*?<\/div>\s*/, '');
  return out;
};

[0, 1, 2, 3, 4].forEach((i) => {
  const panel = screen.panels[i];
  const before = panel.html.length;
  panel.html = stripLeadingIntro(panel.html);
  console.log(`evl-${i}: ${before} -> ${panel.html.length} chars`);
});

fs.writeFileSync(STRUCT_JSON_PATH, JSON.stringify(struct, null, 0));
console.log('Done.');
