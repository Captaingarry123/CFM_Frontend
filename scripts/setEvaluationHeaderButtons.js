/* eslint-disable */
// One-shot: tag the Familiarization & Eval header action buttons so they
// only render on their corresponding tab.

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

screen.header = screen.header
  .replace(
    /<button class="tbtn tbtn-primary" data-switch-tab="1">/,
    '<button class="tbtn tbtn-primary" data-switch-tab="1" data-show-on-tab="1">'
  )
  .replace(
    /<button class="tbtn tbtn-warning" data-switch-tab="3">/,
    '<button class="tbtn tbtn-warning" data-switch-tab="3" data-show-on-tab="3">'
  );

fs.writeFileSync(STRUCT_JSON_PATH, JSON.stringify(struct, null, 0));
console.log('Updated header:\n' + screen.header);
