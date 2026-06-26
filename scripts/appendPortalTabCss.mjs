/**
 * Append card tab navigation CSS to portal stylesheets (if missing).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const portalsDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals'
);

const MARKER = '/* === Card tab navigation === */';

const targets = [
  { file: 'SecondOfficerPortal.css', shell: 'so-shell' },
  { file: 'ThirdEngineerPortal.css', shell: 'te-shell' },
  { file: 'ThirdOfficerPortal.css', shell: 'to-shell' },
  { file: 'BosunPortal.css', shell: 'bosun-shell' },
  { file: 'ABOSPortal.css', shell: 'abos-shell' },
  { file: 'OilerWiperPortal.css', shell: 'ow-shell' },
  { file: 'CookStewardPortal.css', shell: 'cook-shell' },
  { file: 'ChiefOfficerPortal.css', shell: 'co-shell' }
];

function tabCss(shell) {
  return `
${MARKER}
.${shell} .card .tabs {
  display: flex;
  flex-wrap: wrap;
  gap: 0;
  margin: 0 0 16px;
  padding: 0;
  border-bottom: 2px solid var(--border);
  background: transparent;
}
.${shell} .card .tb {
  padding: 10px 16px;
  border: none;
  background: none;
  cursor: pointer;
  font-size: 13px;
  font-weight: 500;
  color: var(--text2);
  border-bottom: 2px solid transparent;
  margin-bottom: -2px;
  transition: color 0.15s, border-color 0.15s, background 0.15s;
  white-space: nowrap;
  font-family: inherit;
}
.${shell} .card .tb:hover {
  color: var(--brand);
  background: var(--hover);
}
.${shell} .card .tb.active {
  color: var(--brand);
  border-bottom-color: var(--brand);
  font-weight: 600;
}
.${shell} .card .tp {
  display: none;
  padding-top: 4px;
}
.${shell} .card .tp.active {
  display: block;
}
`;
}

for (const { file, shell } of targets) {
  const filePath = path.join(portalsDir, file);
  let content = fs.readFileSync(filePath, 'utf8');
  if (content.includes(MARKER)) {
    console.log(`Skip ${file} (already has tab CSS)`);
    continue;
  }
  fs.writeFileSync(filePath, content + tabCss(shell), 'utf8');
  console.log(`Appended tab CSS to ${file}`);
}
