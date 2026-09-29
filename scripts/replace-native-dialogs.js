/**
 * One-time helper: replace window.confirm / window.alert with portal dialogs.
 * Run: node scripts/replace-native-dialogs.js
 */
const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');
const APP_DIALOG = path.join(SRC, 'utils', 'appDialog.js');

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

function relImport(fromFile) {
  let rel = path.relative(path.dirname(fromFile), APP_DIALOG).replace(/\\/g, '/');
  if (!rel.startsWith('.')) rel = `./${rel}`;
  return rel.replace(/\.js$/, '');
}

function ensureImport(source, fromFile, names) {
  const importLine = `import { ${names.join(', ')} } from '${relImport(fromFile)}';`;
  if (source.includes(importLine)) return source;
  if (names.every((name) => source.includes(`import {`) && source.includes(name))) return source;

  const lines = source.split('\n');
  let insertAt = 0;
  for (let i = 0; i < lines.length; i += 1) {
    if (/^import .+/.test(lines[i])) insertAt = i + 1;
  }
  lines.splice(insertAt, 0, importLine);
  return lines.join('\n');
}

function ensureToastImport(source) {
  if (source.includes("from 'react-hot-toast'") || source.includes('from "react-hot-toast"')) {
    return source;
  }
  const lines = source.split('\n');
  let insertAt = 0;
  for (let i = 0; i < lines.length; i += 1) {
    if (/^import .+/.test(lines[i])) insertAt = i + 1;
  }
  lines.splice(insertAt, 0, "import toast from 'react-hot-toast';");
  return lines.join('\n');
}

function patchFile(file) {
  let source = fs.readFileSync(file, 'utf8');
  const original = source;
  const usesConfirm = /window\.confirm\s*\(/.test(source);
  const usesAlert = /window\.alert\s*\(/.test(source) || /(?<![.\w])alert\s*\(/.test(source);

  if (!usesConfirm && !usesAlert) return false;
  if (file.includes('replace-native-dialogs.js') || file.includes('appDialog.js') || file.includes('ConfirmProvider.js')) {
    return false;
  }

  if (usesConfirm) {
    source = source.replace(/window\.confirm\s*\(/g, 'await appConfirm(');
    source = ensureImport(source, file, ['appConfirm']);
  }

  if (usesAlert) {
    source = source.replace(/window\.alert\s*\(/g, 'toast(');
    source = source.replace(/(?<![.\w])alert\s*\(/g, 'toast(');
    source = ensureToastImport(source);
  }

  if (source !== original) {
    fs.writeFileSync(file, source, 'utf8');
    return true;
  }
  return false;
}

const files = walk(SRC);
let count = 0;
for (const file of files) {
  if (patchFile(file)) {
    count += 1;
    console.log('patched', path.relative(SRC, file));
  }
}
console.log(`Done. Patched ${count} files.`);
