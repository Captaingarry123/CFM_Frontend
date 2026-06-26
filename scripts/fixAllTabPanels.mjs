/**
 * Fix tab panel active-state indexing across all crew portal MainArea files.
 * Panel id suffix (e.g. "as-2") must match activeTabs index (=== 2), not off-by-one.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const componentsDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals/components'
);

const pattern =
  /className=\{`tp\$\{\(portalHandlers\.activeTabs\['([^']+)'\] \?\? (?:undefined|0)\) === (-?\d+) \? ' active' : ''\}`\} id="([a-z0-9]+)-(\d+)"/g;

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let count = 0;

  content = content.replace(pattern, (_match, group, _oldIdx, _prefix, panelIdx) => {
    count += 1;
    return (
      "className={`tp${(portalHandlers.activeTabs['" +
      group +
      "'] ?? 0) === " +
      panelIdx +
      " ? ' active' : ''}`} id=\"" +
      group +
      "-" +
      panelIdx +
      '"'
    );
  });

  if (count > 0) {
    fs.writeFileSync(filePath, content, 'utf8');
  }

  return count;
}

const files = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .flatMap((entry) => {
    if (!entry.isDirectory()) return [];
    const mainArea = path.join(componentsDir, entry.name, `${entry.name}MainArea.js`);
    return fs.existsSync(mainArea) ? [mainArea] : [];
  });

let total = 0;
for (const file of files) {
  const count = fixFile(file);
  if (count > 0) {
    console.log(`${path.basename(file)}: fixed ${count} tab panels`);
    total += count;
  }
}

console.log(`Done. Fixed ${total} tab panels across ${files.length} MainArea files.`);
