import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const root = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals/components'
);

for (const dir of fs.readdirSync(root)) {
  const f = path.join(root, dir, `${dir}MainArea.js`);
  if (!fs.existsSync(f)) continue;
  let s = fs.readFileSync(f, 'utf8');
  const b = s;
  s = s.replace(/&lt;(\/?[A-Za-z])/g, '<$1');
  if (s !== b) {
    fs.writeFileSync(f, s, 'utf8');
    console.log('reverted', dir);
  }
}
