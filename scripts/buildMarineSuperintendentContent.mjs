import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const dataPath = path.join(root, 'src/pages/MarineSuperintendentPortalData.js');
const outDir = path.join(root, 'src/pages/marineSuperintendent');
const src = fs.readFileSync(dataPath, 'utf8');

function extractBalanced(source, openIdx, openChar, closeChar) {
  let depth = 0;
  for (let i = openIdx; i < source.length; i += 1) {
    const ch = source[i];
    if (ch === openChar) depth += 1;
    if (ch === closeChar) {
      depth -= 1;
      if (depth === 0) return source.slice(openIdx, i + 1);
    }
  }
  return '';
}

function parseCall(source, fnName) {
  const needle = `${fnName}(`;
  const idx = source.indexOf(needle);
  if (idx === -1) return null;
  const argsStart = idx + needle.length - 1;
  const args = extractBalanced(source, argsStart, '(', ')');
  if (!args) return null;
  try {
    // eslint-disable-next-line no-eval
    return eval(`(${args})`);
  } catch {
    return null;
  }
}

function splitContentBody(body) {
  const blocks = [];
  let i = 0;

  while (i < body.length) {
    const tokenStart = body.indexOf('${', i);
    if (tokenStart === -1) {
      const html = body.slice(i).trim();
      if (html) blocks.push({ type: 'html', value: html });
      break;
    }

    const html = body.slice(i, tokenStart).trim();
    if (html) blocks.push({ type: 'html', value: html });

    const exprStart = tokenStart + 2;
    let depth = 1;
    let j = exprStart;
    while (j < body.length && depth > 0) {
      if (body[j] === '{') depth += 1;
      if (body[j] === '}') depth -= 1;
      j += 1;
    }
    const expr = body.slice(exprStart, j - 1).trim();

    if (expr.startsWith('reviewPanel(')) {
      const props = parseCall(expr, 'reviewPanel');
      if (props) blocks.push({ type: 'review', value: props });
    } else if (expr.startsWith('historyTable(')) {
      const entries = parseCall(expr, 'historyTable');
      if (entries) blocks.push({ type: 'history', value: entries });
    } else {
      blocks.push({ type: 'html', value: `\${${expr}}` });
    }

    i = j;
  }

  return blocks;
}

const mapStart = src.indexOf('export const CONTENT_MAP={');
const mapEnd = src.lastIndexOf('};');
const mapBody = src.slice(mapStart + 'export const CONTENT_MAP='.length, mapEnd + 1);

const entries = [];
const entryRe = /'([^']+)':\(\)=>(`[\s\S]*?`|'(?:\\'|[^'])*')(?=,\s*'|\s*\};)/g;
let match;
while ((match = entryRe.exec(mapBody)) !== null) {
  const key = match[1];
  let raw = match[0];
  const arrowIdx = raw.indexOf('=>');
  let body = raw.slice(arrowIdx + 2).trim();
  if (body.startsWith('`') && body.endsWith('`')) {
    body = body.slice(1, -1);
  } else if (body.startsWith("'") && body.endsWith("'")) {
    body = body.slice(1, -1).replace(/\\'/g, "'");
  }
  entries.push({ key, blocks: splitContentBody(body) });
}

const modulesStart = src.indexOf('export const MODULES=[');
const modulesEnd = src.indexOf('];', modulesStart) + 2;
const vesselsStart = src.indexOf('export const VESSELS=[');
const vesselsEnd = src.indexOf('];', vesselsStart) + 2;

const modulesJs = `${src.slice(modulesStart, modulesEnd)}\n`;
const vesselsJs = `${src.slice(vesselsStart, vesselsEnd)}\n`;

fs.mkdirSync(path.join(outDir, 'content'), { recursive: true });
fs.writeFileSync(path.join(outDir, 'content', 'modules.js'), modulesJs);
fs.writeFileSync(path.join(outDir, 'content', 'vessels.js'), vesselsJs);
fs.writeFileSync(path.join(outDir, 'content', 'contentBlocks.json'), JSON.stringify(entries));

const mapObject = entries.reduce((acc, entry) => {
  acc[entry.key] = entry.blocks;
  return acc;
}, {});

fs.writeFileSync(
  path.join(outDir, 'content', 'contentBlocks.js'),
  `/* Auto-generated — do not edit by hand */\nexport const CONTENT_BLOCKS = ${JSON.stringify(mapObject)};\n`
);

console.log(`Generated ${entries.length} tab content entries`);
