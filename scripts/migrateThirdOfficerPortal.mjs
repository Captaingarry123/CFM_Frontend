import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const srcPath = path.join(root, 'src/pages/vessel/crewPortals/components/ThirdOfficerPortal/ThirdOfficerPortalMainArea.js');
const outDir = path.join(root, 'src/pages/vessel/crewPortals/components/ThirdOfficerPortal/screens');

const SCREEN_MAP = {
  's-dash': 'DashboardScreen',
  's-pms': 'PmsScreen',
  's-drills': 'DrillsScreen',
  's-riskassess': 'RiskAssessScreen',
  's-ppe': 'PpeScreen',
  's-permits': 'PermitsScreen',
  's-isps': 'IspsScreen',
  's-securitylog': 'SecurityLogScreen',
  's-watchsched': 'WatchScheduleScreen',
  's-bridgelog': 'BridgeLogScreen',
  's-nightorders': 'NightOrdersScreen',
  's-marpol': 'MarpolScreen',
  's-enclosedspace': 'EnclosedSpaceScreen',
  's-certs': 'CertificatesScreen',
  's-familiarization': 'FamiliarizationScreen',
  's-appraisal': 'AppraisalScreen',
  's-deficiency': 'DeficiencyScreen',
  's-incidents': 'IncidentsScreen',
  's-dailyreport': 'DailyReportScreen',
  's-shorecomm': 'ShoreCommScreen',
  's-emergency': 'EmergencyScreen',
  's-musterlist': 'MusterListScreen',
};

const HANDLER_SCREENS = new Set([
  's-drills', 's-riskassess', 's-ppe', 's-permits', 's-isps',
  's-watchsched', 's-bridgelog', 's-marpol', 's-enclosedspace',
  's-deficiency', 's-incidents', 's-dailyreport', 's-shorecomm', 's-emergency',
]);

const src = fs.readFileSync(srcPath, 'utf8');
const lines = src.split('\n');

function findLine(pattern) {
  return lines.findIndex((l) => pattern.test(l));
}

const screenStarts = Object.keys(SCREEN_MAP).map((id) => ({
  id,
  line: findLine(new RegExp(`activeScreen === '${id}'`)),
})).filter((s) => s.line >= 0).sort((a, b) => a.line - b.line);

const modalStart = findLine(/id="m-confirm"/);
if (modalStart < 0) throw new Error('Modal start not found');

fs.mkdirSync(outDir, { recursive: true });

function extractScreenBody(startLine, endLine) {
  const chunk = lines.slice(startLine, endLine).join('\n');
  const openMatch = chunk.match(/id="[^"]+">\s*/);
  if (!openMatch) return chunk;
  let body = chunk.slice(chunk.indexOf(openMatch[0]) + openMatch[0].length);
  // Remove trailing screen closing div
  body = body.replace(/\s*<\/div>\s*$/, '');
  return body.trim();
}

screenStarts.forEach((screen, idx) => {
  const endLine = idx + 1 < screenStarts.length ? screenStarts[idx + 1].line : modalStart;
  const body = extractScreenBody(screen.line, endLine);
  const name = SCREEN_MAP[screen.id];
  const needsHandlers = HANDLER_SCREENS.has(screen.id);
  const propsDecl = needsHandlers
    ? '({ portalHandlers }) => {\n  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;'
    : '() => (';
  const propsUsage = needsHandlers
    ? `return (\n    ${body.replace(/portalHandlers\./g, '').replace(/portalHandlers/g, '')}`
    : body;

  let content = body;
  if (needsHandlers) {
    content = content
      .replace(/portalHandlers\.activeTabs/g, 'activeTabs')
      .replace(/portalHandlers\.onTab/g, 'onTab')
      .replace(/portalHandlers\.onOpenModal/g, 'onOpenModal')
      .replace(/portalHandlers\.onCloseModal/g, 'onCloseModal');
  }

  const component = `import React from 'react';

const ${name} = ${needsHandlers ? `({ portalHandlers }) => {
  const { activeTabs, onTab, onOpenModal, onCloseModal } = portalHandlers;

  return (
    <>
${content}
    </>
  );
};` : `() => (
  <>
${content}
  </>
);`}

export default ${name};
`;

  fs.writeFileSync(path.join(outDir, `${name}.jsx`), component);
  console.log(`Wrote ${name}.jsx`);
});

// index.js
const indexContent = Object.values(SCREEN_MAP)
  .map((name) => `export { default as ${name} } from './${name}';`)
  .join('\n') + '\n';
fs.writeFileSync(path.join(outDir, 'index.js'), indexContent);

// Extract modals section
const modalEnd = findLine(/^export default ThirdOfficerPortalMainArea/);
const modalChunk = lines.slice(modalStart - 1, modalEnd).join('\n');
fs.writeFileSync(
  path.join(root, 'src/pages/vessel/crewPortals/components/ThirdOfficerPortal/_modals_raw.txt'),
  modalChunk
);

// Generate modals component from raw extract
let modalsBody = modalChunk
  .replace(/^\s*<\/div>\s*\n/, '')
  .replace(/portalHandlers\.activeModal/g, 'activeModal')
  .replace(/\s*<\/div>\s*\);?\s*$/, '');

const modalsComponent = `import React from 'react';

const ThirdOfficerPortalModals = ({ activeModal }) => (
  <>
${modalsBody}
  </>
);

export default ThirdOfficerPortalModals;
`;

fs.writeFileSync(
  path.join(root, 'src/pages/vessel/crewPortals/components/ThirdOfficerPortal/ThirdOfficerPortalModals.jsx'),
  modalsComponent
);

console.log('Done. Screens:', screenStarts.length);
