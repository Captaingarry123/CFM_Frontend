/* eslint-disable */
// One-shot:
//  1. Wrap the Offshore / DP Familiarization form (evl-2) into a popup modal.
//  2. Add a header action button (orange) that only shows on the
//     "Offshore / DP Familiarization" tab and opens the modal.
//  3. Replace the inline form in evl-2 with a small empty-state CTA.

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

// --- 1. Pull the existing evl-2 panel HTML, drop the trailing save button row ---
const panel2 = screen.panels[2].html;
const formBody = panel2
  .replace(
    /\s*<div style="margin-top:15px"><button class="tbtn tbtn-primary">[\s\S]*?<\/div>\s*$/,
    ''
  )
  .trim();

// --- 2. Build the modal ---
const modalId = 'modal-offshore-dp-familiarization';
modals[modalId] = `
<div class="co-modal-content">
<div class="co-modal-header"><h3><i class="fa-solid fa-oil-well" style="color:#E65100"></i> New DP / Offshore Familiarization (IMCA M 117)</h3><button type="button" class="co-modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button></div>
<div class="co-modal-body">${formBody}</div>
<div class="co-modal-footer"><button class="tbtn tbtn-primary"><i class="fa-solid fa-save"></i> Save DP / Offshore Familiarization</button> <button type="button" class="tbtn co-modal-cancel">Cancel</button></div>
</div>
`.trim();

// --- 3. Add the header button (orange, only visible on tab 2) ---
const headerButton = `<button class="tbtn orange" data-open-modal="${modalId}" data-show-on-tab="2"><i class="fa-solid fa-plus"></i> New DP / Offshore</button>`;

// Insert the new button into the existing .ca actions container, after the
// New Assessment button.
screen.header = screen.header.replace(
  /(<button class="tbtn tbtn-warning" data-open-modal="modal-competency-assessment" data-show-on-tab="3">[\s\S]*?<\/button>)/,
  `$1 ${headerButton}`
);

// --- 4. Replace evl-2 panel with empty-state CTA ---
screen.panels[2].html = `
<div class="co-empty-state" style="text-align:center;padding:48px 24px;border:1px dashed rgba(255,255,255,0.15);border-radius:12px;background:rgba(255,255,255,0.02)">
<div style="font-size:42px;color:#E65100;margin-bottom:12px"><i class="fa-solid fa-oil-well"></i></div>
<h3 style="margin:0 0 8px;font-size:18px">Offshore / DP Platform Familiarization</h3>
<p style="margin:0 0 20px;color:var(--muted);max-width:560px;margin-left:auto;margin-right:auto">Required for offshore vessels (AHTS, PSV, MODU, FPSO, Jack-up) per IMCA M 117 / oil major requirements. Click below to start a new DP / Offshore familiarization record.</p>
<button class="tbtn orange" data-open-modal="${modalId}"><i class="fa-solid fa-plus"></i> New DP / Offshore Familiarization</button>
</div>
`.trim();

fs.writeFileSync(STRUCT_JSON_PATH, JSON.stringify(struct, null, 0));
fs.writeFileSync(MODALS_JSON_PATH, JSON.stringify(modals, null, 0));

console.log('Added modal:', modalId, '(length', modals[modalId].length, ')');
console.log('\nUpdated header:\n' + screen.header);
console.log('\nNew evl-2 panel:\n' + screen.panels[2].html);
