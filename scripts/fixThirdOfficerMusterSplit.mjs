import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const screensDir = path.join(__dirname, '../src/pages/vessel/crewPortals/components/ThirdOfficerPortal/screens');
const musterPath = path.join(screensDir, 'MusterListScreen.jsx');
const src = fs.readFileSync(musterPath, 'utf8');

const splitMarker = '              <div className={`screen${portalHandlers.activeScreen === \'s-aialerts\'';
const splitIdx = src.indexOf(splitMarker);
if (splitIdx < 0) throw new Error('split marker not found');

const musterBody = src.slice(0, splitIdx).replace(/\s*<\/div>\s*$/, '');
const tail = src.slice(splitIdx);

function extractScreenBody(screenId, content) {
  const openRe = new RegExp(`id="${screenId}"[^>]*>\\s*`);
  const openMatch = content.match(openRe);
  if (!openMatch) throw new Error(`open not found: ${screenId}`);
  let body = content.slice(content.indexOf(openMatch[0]) + openMatch[0].length);
  body = body.replace(/\s*<\/div>\s*(?=<div className=\{`screen|$)/, '');
  return body.trim();
}

const aiBody = extractScreenBody('s-aialerts', tail);
const settingsStart = tail.indexOf("id=\"s-settings\"");
const settingsTail = tail.slice(settingsStart - 50);
const setBody = extractScreenBody('s-settings', settingsTail);

const wrap = (name, body) => `import React from 'react';

const ${name} = () => (
  <>
${body}
  </>
);

export default ${name};
`;

fs.writeFileSync(musterPath, `${musterBody}\n  </>\n);\n\nexport default MusterListScreen;\n`);
fs.writeFileSync(path.join(screensDir, 'AiAlertsScreen.jsx'), wrap('AiAlertsScreen', aiBody));
fs.writeFileSync(path.join(screensDir, 'SettingsScreen.jsx'), wrap('SettingsScreen', setBody));
console.log('Split MusterList -> AiAlerts + Settings');
