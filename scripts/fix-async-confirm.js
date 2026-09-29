const fs = require('fs');
const path = require('path');

const SRC = path.join(__dirname, '..', 'src');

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

function addAsyncBeforeFunctionLine(line) {
  if (line.includes('async')) return line;

  if (/^\s*(?:export\s+)?(?:const|let|var)\s+\w+\s*=\s*\(/.test(line)) {
    return line.replace(
      /^(\s*(?:export\s+)?(?:const|let|var)\s+\w+\s*=\s*)\(/,
      '$1async ('
    );
  }

  if (/^\s*(?:export\s+)?function\s+\w+\s*\(/.test(line)) {
    return line.replace(
      /^(\s*(?:export\s+)?)(function\s+\w+\s*\()/,
      '$1async $2'
    );
  }

  if (/=>\s*\{/.test(line) && /\([^)]*\)\s*=>/.test(line)) {
    return line.replace(/\)\s*=>\s*\{/, ') async => {').replace(/=\s*\(/, '= async (');
  }

  return line;
}

function patchAsync(source) {
  if (!source.includes('await appConfirm')) return source;

  const lines = source.split('\n');
  const confirmLines = lines
    .map((line, idx) => ({ line, idx }))
    .filter(({ line }) => line.includes('await appConfirm'))
    .map(({ idx }) => idx);

  const changed = new Set();

  for (const lineIdx of confirmLines) {
    for (let i = lineIdx; i >= 0; i -= 1) {
      const line = lines[i];
      const isFnStart =
        /^\s*(?:export\s+)?(?:const|let|var)\s+\w+\s*=\s*(?:async\s*)?\(/.test(line)
        || /^\s*(?:export\s+)?(?:async\s+)?function\s+\w+\s*\(/.test(line)
        || (/\([^)]*\)\s*=>\s*\{/.test(line) && !/^\s*\/\//.test(line));

      if (isFnStart) {
        const next = addAsyncBeforeFunctionLine(line);
        if (next !== line) {
          lines[i] = next;
          changed.add(i);
        }
        break;
      }
    }
  }

  return changed.size ? lines.join('\n') : source;
}

let count = 0;
for (const file of walk(SRC)) {
  const original = fs.readFileSync(file, 'utf8');
  const patched = patchAsync(original);
  if (patched !== original) {
    fs.writeFileSync(file, patched, 'utf8');
    count += 1;
    console.log('async-fixed', path.relative(SRC, file));
  }
}
console.log(`Done. ${count} files updated.`);
