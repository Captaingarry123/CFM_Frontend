/**
 * Light fixes for generated MainArea files (className, attributes only).
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

function lightFix(filePath) {
  let src = fs.readFileSync(filePath, 'utf8');
  src = src.replace(
    /className=\{\`\$\{`(\w+)\$\{([^}]+)\}`\}`\}/g,
    'className={`$1${$2}`}'
  );
  src = src.replace(/<\/?root>\s*/g, '');
  src = src.replace(/\breadonly\b/g, 'readOnly');
  src = src.replace(/<input([^>/]*)\schecked(\s*\/?>)/g, '<input$1 defaultChecked$2');
  fs.writeFileSync(filePath, src, 'utf8');
}

const target = process.argv[2];
if (target) {
  lightFix(path.resolve(target));
} else {
  const root = path.resolve(__dirname, '../src/pages/vessel/crewPortals/components');
  for (const dir of fs.readdirSync(root)) {
    const f = path.join(root, dir, `${dir}MainArea.js`);
    if (fs.existsSync(f)) lightFix(f);
  }
}
