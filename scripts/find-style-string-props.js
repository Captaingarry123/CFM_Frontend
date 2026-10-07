const fs = require('fs');
const path = require('path');

function walk(dir, out = []) {
  for (const f of fs.readdirSync(dir)) {
    const p = path.join(dir, f);
    const st = fs.statSync(p);
    if (st.isDirectory() && f !== 'node_modules') walk(p, out);
    else if (/\.(jsx?|tsx?)$/.test(f)) out.push(p);
  }
  return out;
}

const root = path.join(__dirname, '..', 'src');
const hits = [];

for (const file of walk(root)) {
  const content = fs.readFileSync(file, 'utf8');
  const lines = content.split(/\r?\n/);
  lines.forEach((line, i) => {
    if (/style=\{['"][^'"]+['"]\}/.test(line)) {
      hits.push({ file, line: i + 1, text: line.trim(), kind: 'style-string-brace' });
    }
    if (/\bstyle="[^"]+"/.test(line) && !line.includes('innerHTML') && !line.includes('`')) {
      if (/<[A-Za-z]/.test(line) || line.trim().startsWith('style=')) {
        hits.push({ file, line: i + 1, text: line.trim(), kind: 'style-html-attr' });
      }
    }
  });
}

for (const h of hits) {
  console.log(`${h.kind}\t${h.file}:${h.line}\t${h.text}`);
}
console.log('TOTAL', hits.length);
