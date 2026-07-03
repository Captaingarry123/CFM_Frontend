import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const componentsDir = path.join(__dirname, '../src/pages/vessel/crewPortals/components');

const PORTAL_CONFIGS = [
  {
    file: 'MasterPortal/MasterPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: 'Master',
    isMaster: true
  },
  {
    file: 'ChiefOfficerPortal/ChiefOfficerPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: 'Chief Officer'
  },
  {
    file: 'ChiefEngineerPortal/ChiefEngineerPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: 'Chief Engineer'
  },
  {
    file: 'SecondOfficerPortal/SecondOfficerPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: '2nd Officer'
  },
  {
    file: 'ThirdOfficerPortal/ThirdOfficerPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: '3rd Officer'
  },
  {
    file: 'SecondEngineerPortal/SecondEngineerPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: '2nd Engineer'
  },
  {
    file: 'ThirdEngineerPortal/ThirdEngineerPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: '3rd Engineer'
  },
  {
    file: 'ETOPortal/ETOPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: 'ETO'
  },
  {
    file: 'ABOSPortal/ABOSPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: 'AB'
  },
  {
    file: 'BosunPortal/BosunPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: 'Bosun'
  },
  {
    file: 'CookStewardPortal/CookStewardPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: 'Cook / Steward'
  },
  {
    file: 'OilerWiperPortal/OilerWiperPortalMainArea.js',
    importPath: '../PortalRestHoursScreen',
    crewRank: 'Oiler / Wiper'
  }
];

const START_MARKER = "activeScreen === 's-resthours' ? ' active' : ''}`} id=\"s-resthours\">";

function findScreenBlockBounds(lines) {
  let startLine = -1;
  for (let i = 0; i < lines.length; i += 1) {
    if (lines[i].includes(START_MARKER)) {
      startLine = i;
      break;
    }
  }
  if (startLine < 0) return null;

  let depth = 0;
  for (let i = startLine; i < lines.length; i += 1) {
    const line = lines[i];
    const opens = (line.match(/<div\b/g) || []).length;
    const closes = (line.match(/<\/div>/g) || []).length;
    depth += opens - closes;
    if (i > startLine && depth === 0) {
      return { startLine, endLine: i };
    }
  }
  return null;
}

function buildReplacement(config) {
  const masterProp = config.isMaster ? '\n        isMaster' : '';
  return `<PortalRestHoursScreen
        portalHandlers={portalHandlers}
        sessionInfo={sessionInfo}
        crewRank="${config.crewRank}"${masterProp}
      />`;
}

function ensureImport(content, importPath) {
  const importLine = `import PortalRestHoursScreen from '${importPath}';`;
  if (content.includes(importLine)) return content;
  const reactImportMatch = content.match(/^import React[^\n]*\n/m);
  if (reactImportMatch) {
    const insertAt = reactImportMatch.index + reactImportMatch[0].length;
    return `${content.slice(0, insertAt)}${importLine}\n${content.slice(insertAt)}`;
  }
  return `${importLine}\n${content}`;
}

let updated = 0;
let skipped = 0;

for (const config of PORTAL_CONFIGS) {
  const filePath = path.join(componentsDir, config.file);
  const original = fs.readFileSync(filePath, 'utf8');
  const lines = original.split('\n');
  const bounds = findScreenBlockBounds(lines);

  if (!bounds) {
    console.warn(`SKIP (no block): ${config.file}`);
    skipped += 1;
    continue;
  }

  const replacementLines = buildReplacement(config).split('\n');
  const nextLines = [
    ...lines.slice(0, bounds.startLine),
    ...replacementLines,
    ...lines.slice(bounds.endLine + 1)
  ];
  let nextContent = nextLines.join('\n');
  nextContent = ensureImport(nextContent, config.importPath);

  if (nextContent !== original) {
    fs.writeFileSync(filePath, nextContent, 'utf8');
    console.log(`UPDATED ${config.file} (lines ${bounds.startLine + 1}-${bounds.endLine + 1})`);
    updated += 1;
  } else {
    console.log(`UNCHANGED ${config.file}`);
  }
}

console.log(`\nDone: ${updated} updated, ${skipped} skipped.`);
