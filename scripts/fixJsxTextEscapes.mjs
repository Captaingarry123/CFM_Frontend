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
  let src = fs.readFileSync(f, 'utf8');
  const before = src;
  // Only escape < in text-only JSX lines (no JSX tags on the line)
  src = src.replace(/^(\s+)([^<\n]+)$/gm, (line, indent, text) => {
    if (!text.includes('<')) return line;
    if (text.includes('className') || text.includes('onClick')) return line;
    const fixed = text.replace(/<(?=\s*\d)/g, '&lt;').replace(/<(?=\s*[a-zA-Z])/g, '&lt;');
    return indent + fixed;
  });
  if (src !== before) {
    fs.writeFileSync(f, src, 'utf8');
    console.log('Fixed', dir);
  }
}
