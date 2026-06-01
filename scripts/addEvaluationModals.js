/* eslint-disable */
// One-shot: wrap the Vessel Familiarization and Competency Assessment forms
// into popup modals, and rewire the header buttons to open them instead of
// switching tabs.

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

// --- 1. Re-tag the header buttons to open modals instead of switching tabs ---
screen.header = screen.header
  .replace(
    /<button class="tbtn tbtn-primary" data-switch-tab="1" data-show-on-tab="1">/,
    '<button class="tbtn tbtn-primary" data-open-modal="modal-vessel-familiarization" data-show-on-tab="1">'
  )
  .replace(
    /<button class="tbtn tbtn-warning" data-switch-tab="3" data-show-on-tab="3">/,
    '<button class="tbtn tbtn-warning" data-open-modal="modal-competency-assessment" data-show-on-tab="3">'
  );

// --- 2. Build the modal bodies from the existing panel HTML ---
const panel1 = screen.panels[1].html;
const panel3 = screen.panels[3].html;

// Strip the existing in-panel save/draft button block at the end of the form,
// because the modal supplies its own footer with Save / Cancel actions.
const stripTrailingSaveRow = (html) =>
  html
    .replace(
      /\s*<div style="margin-top:15px"><button class="tbtn tbtn-primary">[\s\S]*?<\/div>\s*$/,
      ''
    )
    .trim();

const vesselBody = stripTrailingSaveRow(panel1);
const competencyBody = stripTrailingSaveRow(panel3);

const buildModal = ({ id, icon, title, body, saveLabel }) => `
<div class="co-modal-content">
<div class="co-modal-header"><h3><i class="${icon}" style="color:var(--brand)"></i> ${title}</h3><button type="button" class="co-modal-close" aria-label="Close"><i class="fa-solid fa-xmark"></i></button></div>
<div class="co-modal-body">${body}</div>
<div class="co-modal-footer"><button class="tbtn tbtn-primary"><i class="fa-solid fa-save"></i> ${saveLabel}</button> <button type="button" class="tbtn co-modal-cancel">Cancel</button></div>
</div>
`.trim();

modals['modal-vessel-familiarization'] = buildModal({
  id: 'modal-vessel-familiarization',
  icon: 'fa-solid fa-clipboard-check',
  title: 'New Vessel Familiarization (ISM Code 6.3)',
  body: vesselBody,
  saveLabel: 'Save Familiarization Record',
});

modals['modal-competency-assessment'] = buildModal({
  id: 'modal-competency-assessment',
  icon: 'fa-solid fa-clipboard-list',
  title: 'New Competency Assessment — Senior Officers',
  body: competencyBody,
  saveLabel: 'Save Assessment',
});

fs.writeFileSync(STRUCT_JSON_PATH, JSON.stringify(struct, null, 0));
fs.writeFileSync(MODALS_JSON_PATH, JSON.stringify(modals, null, 0));

console.log('Updated header buttons.');
console.log('Added modals:', [
  'modal-vessel-familiarization',
  'modal-competency-assessment',
]);
console.log('vessel modal length:', modals['modal-vessel-familiarization'].length);
console.log('competency modal length:', modals['modal-competency-assessment'].length);
