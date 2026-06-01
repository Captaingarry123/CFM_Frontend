/* eslint-disable */
// One-shot: replace the inline Vessel Familiarization Form (evl-1) with a
// simple empty-state CTA that opens the popup.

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

const placeholder = `
<div class="co-empty-state" style="text-align:center;padding:48px 24px;border:1px dashed rgba(255,255,255,0.15);border-radius:12px;background:rgba(255,255,255,0.02)">
<div style="font-size:42px;color:var(--brand);margin-bottom:12px"><i class="fa-solid fa-clipboard-check"></i></div>
<h3 style="margin:0 0 8px;font-size:18px">Vessel Familiarization Form</h3>
<p style="margin:0 0 20px;color:var(--muted);max-width:540px;margin-left:auto;margin-right:auto">Click the button below to start a new ISM Code 6.3 / STCW A-I/14 vessel familiarization record for a joining crew member.</p>
<button class="tbtn tbtn-primary" data-open-modal="modal-vessel-familiarization"><i class="fa-solid fa-plus"></i> New Familiarization</button>
</div>
`.trim();

screen.panels[1].html = placeholder;

fs.writeFileSync(STRUCT_JSON_PATH, JSON.stringify(struct, null, 0));
console.log('evl-1 panel replaced with empty-state CTA.');
console.log(screen.panels[1].html);
