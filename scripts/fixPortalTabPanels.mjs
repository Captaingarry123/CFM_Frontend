/**
 * Fix crew portal tab panels by aligning tp panel indices with tab button order.
 * Tab buttons use 0-based onTab(group, idx); tp panels must use matching id="{group}-{idx}".
 *
 * Usage: node scripts/fixPortalTabPanels.mjs
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const componentsDir = path.resolve(__dirname, '../src/pages/vessel/crewPortals/components');

const TB_GROUP = /onTab\('([^']+)',\s*(\d+)\)/;
const TP_GROUP = /activeTabs\['([^']+)'\]/;

function isTabsOpen(line) {
  return line.includes('className="tabs"') || line.includes("className={`tabs");
}

function isTpOpen(line) {
  return line.includes('className={`tp${(portalHandlers.activeTabs[');
}

function isSectionBoundary(line) {
  return (
    isTabsOpen(line) ||
    line.includes('className={`screen') ||
    (line.includes('className="card"') && line.includes('<div'))
  );
}

function buildTpLine(indent, group, idx) {
  return `${indent}<div className={\`tp\${(portalHandlers.activeTabs['${group}'] ?? 0) === ${idx} ? ' active' : ''}\`} id="${group}-${idx}">`;
}

function fixFile(filePath) {
  const lines = fs.readFileSync(filePath, 'utf8').split('\n');
  let fixCount = 0;
  let i = 0;

  while (i < lines.length) {
    if (!isTabsOpen(lines[i])) {
      i += 1;
      continue;
    }

    const tabGroups = [];
    let j = i + 1;
    while (j < lines.length && !/^\s*<\/div>\s*$/.test(lines[j])) {
      const tbMatch = lines[j].match(TB_GROUP);
      if (tbMatch) tabGroups.push({ group: tbMatch[1], idx: Number(tbMatch[2]) });
      j += 1;
    }

    if (!tabGroups.length) {
      i += 1;
      continue;
    }

    const group = tabGroups[0].group;
    const expectedIndices = tabGroups.map((t) => t.idx);
    if (!expectedIndices.every((idx, n) => idx === n)) {
      i += 1;
      continue;
    }

    const panelLines = [];
    let k = j + 1;
    while (k < lines.length && panelLines.length < expectedIndices.length) {
      if (isSectionBoundary(lines[k]) && panelLines.length > 0) break;
      if (isTpOpen(lines[k])) {
        const tpGroup = lines[k].match(TP_GROUP)?.[1];
        if (tpGroup === group) panelLines.push(k);
        else if (panelLines.length > 0) break;
      }
      k += 1;
    }

    if (panelLines.length !== expectedIndices.length) {
      i = j + 1;
      continue;
    }

    let changed = false;
    panelLines.forEach((lineIdx, panelIdx) => {
      const indent = lines[lineIdx].match(/^(\s*)/)[1];
      const next = buildTpLine(indent, group, panelIdx);
      if (lines[lineIdx] !== next) {
        lines[lineIdx] = next;
        changed = true;
      }
    });

    if (changed) fixCount += 1;
    i = j + 1;
  }

  if (fixCount) fs.writeFileSync(filePath, lines.join('\n'), 'utf8');
  return fixCount;
}

const mainAreaFiles = fs
  .readdirSync(componentsDir, { withFileTypes: true })
  .filter((d) => d.isDirectory())
  .map((d) => path.join(componentsDir, d.name, `${d.name}MainArea.js`))
  .filter((f) => fs.existsSync(f));

let totalGroups = 0;
for (const file of mainAreaFiles) {
  const count = fixFile(file);
  if (count) {
    console.log(`${path.basename(file)}: realigned ${count} tab section(s)`);
    totalGroups += count;
  }
}

console.log(`Done. Realigned ${totalGroups} tab section(s) across ${mainAreaFiles.length} portal files.`);
