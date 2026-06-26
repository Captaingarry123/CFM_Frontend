/**
 * Fix broken tab buttons: portalHandlers. Tabs → activeTabs + onClick.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const componentsDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals/components'
);

const pattern =
  /<button className="tb\$\{\(portalHandlers\. Tabs\['([^']+)'\] \?\? 0\) === (\d+) \? ' ' : ''\}" data-tabindex="(\d+)">/g;

function fixFile(filePath) {
  let content = fs.readFileSync(filePath, 'utf8');
  let count = 0;

  content = content.replace(pattern, (_match, group, idx) => {
    count += 1;
    return (
      `<button type="button" className={\`tb\${(portalHandlers.activeTabs['${group}'] ?? 0) === ${idx} ? ' active' : ''}\`} data-tabindex="${idx}" onClick={() => portalHandlers.onTab('${group}', ${idx})}>`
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
    console.log(`${path.basename(file)}: fixed ${count} tab buttons`);
    total += count;
  }
}
console.log(`Done. Fixed ${total} tab buttons.`);
