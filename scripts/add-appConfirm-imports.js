const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');
const APP_DIALOG = path.join(SRC, 'utils', 'appDialog.js');

function relImport(fromFile) {
  let rel = path.relative(path.dirname(fromFile), APP_DIALOG).replace(/\\/g, '/');
  if (!rel.startsWith('.')) rel = `./${rel}`;
  return rel.replace(/\.js$/, '');
}

function walk(dir, files = []) {
  for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
    const full = path.join(dir, entry.name);
    if (entry.isDirectory()) {
      if (entry.name === 'node_modules') continue;
      walk(full, files);
    } else if (/\.(js|jsx)$/.test(entry.name)) {
      files.push(full);
    }
  }
  return files;
}

let count = 0;
for (const file of walk(SRC)) {
  let source = fs.readFileSync(file, 'utf8');
  if (!source.includes('await appConfirm')) continue;
  if (source.includes('appConfirm') && /from ['"].*appDialog['"]/.test(source)) continue;

  const importLine = `import { appConfirm } from '${relImport(file)}';`;
  const lines = source.split('\n');
  let insertAt = 0;
  for (let i = 0; i < lines.length; i += 1) {
    if (/^import .+/.test(lines[i])) insertAt = i + 1;
  }
  lines.splice(insertAt, 0, importLine);
  fs.writeFileSync(file, lines.join('\n'), 'utf8');
  count += 1;
  console.log('import-added', path.relative(SRC, file));
}
console.log(`Done. ${count} imports added.`);
