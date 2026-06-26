/**
 * Fix Second Engineer portal tab panels: panel id suffix must match activeTabs index.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const filePath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals/components/SecondEngineerPortal/SecondEngineerPortalMainArea.js'
);

let content = fs.readFileSync(filePath, 'utf8');

const pattern =
  /className=\{`tp\$\{\(portalHandlers\.activeTabs\['([^']+)'\] \?\? (?:undefined|0)\) === (-?\d+) \? ' active' : ''\}`\} id="([a-z]+)-(\d+)"/g;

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

fs.writeFileSync(filePath, content, 'utf8');
console.log(`Fixed ${count} tab panels in SecondEngineerPortalMainArea.js`);
