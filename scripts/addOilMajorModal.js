/* eslint-disable */
// One-shot:
//  1. Wrap the Oil Major Evaluation form (evl-4) into a popup modal.
//  2. Add a header action button (purple) that only shows on the
//     "Oil Major Evaluation" tab and opens the modal.
//  3. Replace the inline form in evl-4 with a small empty-state CTA.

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
const MODALS_JSON_PATH = path.resolve(
  __dirname,
  '..',
  'src',
  'pages',
  'crewingOfficer',
  'portalModals.json'
);

const struct = JSON.parse(fs.readFileSync(STRUCT_JSON_PATH, 'utf8'));
const modals = JSON.parse(fs.readFileSync(MODALS_JSON_PATH, 'utf8'));

const screen = struct['s-evaluation'];

const panel4 = screen.panels[4].html;
const formBody = panel4
  .replace(
    /\s*<div style="margin-top:15px"><button class="tbtn tbtn-primary">[\s\S]*?<\/div>\s*$/,
    ''
  )
  .trim();

const modalId = 'modal-oil-major-evaluation';
modals[modalId] = `
<div class="co-modal-content">
<div class="co-modal-header"><h3><i class="fa-solid fa-oil-well" style="color:#E65100"></i> New Oil Major Evaluation — Pre-Vetting Readiness</h3><button type="button" class="co-modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button></div>
<div class="co-modal-body">${formBody}</div>
<div class="co-modal-footer"><button class="tbtn tbtn-primary"><i class="fa-solid fa-save"></i> Save Oil Major Evaluation</button> <button class="tbtn purple"><i class="fa-solid fa-paper-plane"></i> Submit to Superintendent for Approval</button> <button type="button" class="tbtn co-modal-cancel">Cancel</button></div>
</div>
`.trim();

const headerButton = `<button class="tbtn purple" data-open-modal="${modalId}" data-show-on-tab="4"><i class="fa-solid fa-plus"></i> New Oil Major Eval</button>`;

screen.header = screen.header.replace(
  /(<button class="tbtn orange" data-open-modal="modal-offshore-dp-familiarization" data-show-on-tab="2">[\s\S]*?<\/button>)/,
  `$1 ${headerButton}`
);

screen.panels[4].html = `
<div class="co-empty-state" style="text-align:center;padding:48px 24px;border:1px dashed rgba(255,255,255,0.15);border-radius:12px;background:rgba(255,255,255,0.02)">
<div style="font-size:42px;color:#E65100;margin-bottom:12px"><i class="fa-solid fa-oil-well"></i></div>
<h3 style="margin:0 0 8px;font-size:18px">Oil Major Evaluation — Pre-Vetting Readiness</h3>
<p style="margin:0 0 20px;color:var(--muted);max-width:560px;margin-left:auto;margin-right:auto">Oil major terminals (ADNOC, Saudi Aramco, Shell, BP, IMCA) require documented competency evaluations for senior officers before vessel acceptance. SIRE 2.0 / CDI auditors check these.</p>
<button class="tbtn purple" data-open-modal="${modalId}"><i class="fa-solid fa-plus"></i> New Oil Major Evaluation</button>
</div>
`.trim();

fs.writeFileSync(STRUCT_JSON_PATH, JSON.stringify(struct, null, 0));
fs.writeFileSync(MODALS_JSON_PATH, JSON.stringify(modals, null, 0));

console.log('Added modal:', modalId, '(length', modals[modalId].length, ')');
console.log('\nUpdated header:\n' + screen.header);
console.log('\nNew evl-4 panel:\n' + screen.panels[4].html);
