/**
 * Extract CSS + seed data from CrewDex_Job_Manager_11.html into React modules.
 *
 * Usage: node scripts/extractTechDexPms.mjs [path-to-html]
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultHtml = 'C:/Users/karti/Downloads/CrewDex_Job_Manager_11.html';
const htmlPath = process.argv[2] || defaultHtml;
const outDir = path.resolve(__dirname, '../src/pages/vessel/techdexPms');

if (!fs.existsSync(htmlPath)) {
  console.error('HTML file not found:', htmlPath);
  process.exit(1);
}

fs.mkdirSync(outDir, { recursive: true });
fs.mkdirSync(path.join(outDir, 'data'), { recursive: true });
fs.mkdirSync(path.join(outDir, 'legacy'), { recursive: true });

const dataVarNames = [
  'SFI_DATA',
  'TODAY',
  'DEPTS',
  'DEPTLABEL',
  'TYPES',
  'STATUSES',
  'NAV',
  'JOBS',
  'DD',
  'DDITEMS',
  'SPARES',
  'HISTORY',
  'DEFECTS',
  'VESSEL_CERTS',
  'INSPECTIONS',
  'REQUISITIONS',
  'PO_ORDERS',
  'PERMITS',
  'VESSEL',
  'NOTIFICATIONS',
  'DAILY_RECORDS',
  'EQUIP_HOURS',
  'MAINT_PLANS'
];

const raw = fs.readFileSync(htmlPath, 'utf8');

const styleMatch = raw.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) throw new Error('No <style> block found');
let css = styleMatch[1];

function scopeCss(block) {
  return block
    .replace(/:root/g, '.tdp-shell')
    .replace(/\*(\s*\{)/g, '.tdp-shell *$1')
    .replace(/body(\s*\{)/g, '.tdp-shell$1')
    .replace(/(^|})([^{@}]+)\{/g, (match, before, selectors) => {
      const scoped = selectors
        .split(',')
        .map((s) => {
          const t = s.trim();
          if (!t || t.startsWith('.tdp-shell') || t.startsWith('@')) return t;
          return `.tdp-shell ${t}`;
        })
        .join(', ');
      return `${before}${scoped}{`;
    });
}

css = scopeCss(
  css.replace(
    /body\{[^}]+\}/,
    ".tdp-shell{font-family:'Segoe UI',system-ui,sans-serif;background:var(--bg);color:var(--text);height:100vh;display:flex;flex-direction:column;overflow:hidden;font-size:13px;position:fixed;inset:0;z-index:100}"
  )
);

fs.writeFileSync(path.join(outDir, 'TechDexPms.css'), css, 'utf8');

const scripts = [...raw.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
const mainScript = scripts.find((s) => s.includes('var SFI_DATA='));
if (!mainScript) throw new Error('Main PMS script block not found');

function fileNameForVar(name) {
  if (name === 'SFI_DATA') return 'sfiData';
  return name
    .toLowerCase()
    .replace(/_([a-z])/g, (_, c) => c.toUpperCase());
}

function extractVarBlock(source, name) {
  const marker = `var ${name}=`;
  const start = source.indexOf(marker);
  if (start < 0) return null;
  let i = start + marker.length;
  let depth = 0;
  let inString = false;
  let stringChar = '';
  let escaped = false;
  while (i < source.length) {
    const ch = source[i];
    if (inString) {
      if (escaped) {
        escaped = false;
      } else if (ch === '\\') {
        escaped = true;
      } else if (ch === stringChar) {
        inString = false;
        stringChar = '';
      }
      i += 1;
      continue;
    }
    if (ch === '"' || ch === "'" || ch === '`') {
      inString = true;
      stringChar = ch;
      i += 1;
      continue;
    }
    if (ch === '[' || ch === '{' || ch === '(') depth += 1;
    if (ch === ']' || ch === '}' || ch === ')') depth -= 1;
    if (depth === 0 && ch === ';') {
      return source.slice(start + marker.length, i).trim();
    }
    i += 1;
  }
  return null;
}

const dataExports = [];
for (const name of dataVarNames) {
  const value = extractVarBlock(mainScript, name);
  if (value == null) {
    console.warn('Could not extract', name);
    continue;
  }
  const fileName = fileNameForVar(name);
  const content = `/** Auto-extracted from CrewDex_Job_Manager_11.html */\nexport const ${name} = ${value};\n`;
  fs.writeFileSync(path.join(outDir, 'data', `${fileName}.js`), content, 'utf8');
  dataExports.push(name);
}

const logicStart = mainScript.indexOf('function assignedBy');
const logicEnd = mainScript.lastIndexOf('try{buildNav');
if (logicStart >= 0 && logicEnd > logicStart) {
  const logic = mainScript
    .slice(logicStart, logicEnd)
    .replace(/\bvar\b/g, 'let')
    .replace(/document\.getElementById\([^)]+\)\.value/g, '/* dom */')
    .trim();
  fs.writeFileSync(
    path.join(outDir, 'legacy', 'rawLogicSnippet.js'),
  `/** Reference snippet — port to React hooks/components */\n${logic.slice(0, 50000)}\n`,
    'utf8'
  );
}

const indexContent = `${dataExports
  .map((n) => `export { ${n} } from './${fileNameForVar(n)}.js';`)
  .join('\n')}\n`;
fs.writeFileSync(path.join(outDir, 'data', 'index.js'), indexContent, 'utf8');

console.log('Extracted TechDex PMS assets to', outDir);
console.log('CSS +', dataExports.length, 'data modules');
