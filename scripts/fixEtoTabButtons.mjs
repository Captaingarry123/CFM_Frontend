/**
 * Fix broken ETO portal tab buttons (invalid className + missing onClick).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const filePath = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals/components/ETOPortal/ETOPortalMainArea.js'
);

let content = fs.readFileSync(filePath, 'utf8');

const pattern =
  /<button className="tb\$\{\(portalHandlers\. Tabs\['([^']+)'\] \?\? 0\) === (\d+) \? ' ' : ''\}" data-tabindex="(\d+)">/g;

let count = 0;
content = content.replace(pattern, (_match, group, idx) => {
  count += 1;
  return (
    `<button type="button" className={\`tb\${(portalHandlers.activeTabs['${group}'] ?? 0) === ${idx} ? ' active' : ''}\`} data-tabindex="${idx}" onClick={() => portalHandlers.onTab('${group}', ${idx})}>`
  );
});

fs.writeFileSync(filePath, content, 'utf8');
console.log(`Fixed ${count} tab buttons in ETOPortalMainArea.js`);
