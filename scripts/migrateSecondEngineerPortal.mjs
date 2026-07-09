import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const portalDir = path.join(root, 'src/pages/vessel/crewPortals/components/SecondEngineerPortal');
const srcPath = path.join(portalDir, 'SecondEngineerPortalMainArea.js');
const outDir = path.join(portalDir, 'screens');

const SCREEN_MAP = {
  's-dash': 'DashboardScreen',
  's-pms': 'PmsScreen',
  's-workorders': 'WorkOrdersScreen',
  's-maintschedule': 'MaintScheduleScreen',
  's-workshop': 'WorkshopScreen',
  's-drydock': 'DryDockScreen',
  's-deficiency': 'DeficiencyScreen',
  's-condition': 'ConditionScreen',
  's-spareparts': 'SparePartsScreen',
  's-engstores': 'EngStoresScreen',
  's-requisitions': 'RequisitionsScreen',
  's-rob': 'RobScreen',
  's-engcrew': 'EngCrewScreen',
  's-watchschedule': 'WatchScheduleScreen',
  's-familiarization': 'FamiliarizationScreen',
  's-appraisal': 'AppraisalScreen',
  's-ism': 'IsmScreen',
  's-ptw': 'PtwScreen',
  's-risk': 'RiskScreen',
  's-incidents': 'IncidentsScreen',
  's-psc': 'PscScreen',
  's-emergency': 'EmergencyScreen',
  's-marpol': 'MarpolScreen',
  's-bunker': 'BunkerScreen',
  's-noon': 'NoonScreen',
  's-officiallog': 'OfficialLogScreen',
  's-monthlyreport': 'MonthlyReportScreen',
  's-shorecomm': 'ShoreCommScreen',
  's-suptlink': 'SuptLinkScreen',
  's-dpachannel': 'DpaChannelScreen',
  's-circulars': 'CircularsScreen',
  's-settings': 'SettingsScreen',
};

const src = fs.readFileSync(srcPath, 'utf8');
const lines = src.split('\n');

function findLine(pattern, from = 0) {
  for (let i = from; i < lines.length; i++) {
    if (pattern.test(lines[i])) return i;
  }
  return -1;
}

const screenIds = Object.keys(SCREEN_MAP);
const screenStarts = screenIds
  .map((id) => ({ id, line: findLine(new RegExp(`activeScreen === '${id}'`)) }))
  .filter((s) => s.line >= 0)
  .sort((a, b) => a.line - b.line);

const modalStart = findLine(/id="modal-confirm"/);
if (modalStart < 0) throw new Error('Modal start not found');

const boundaryLines = [
  ...screenStarts.map((s) => s.line),
  findLine(/<PortalRestHoursScreen/),
  findLine(/<SecondEngineerAiAlertsScreen/),
  findLine(/<PortalMyProfileScreen/),
  modalStart,
].filter((n) => n >= 0).sort((a, b) => a - b);

function getEndLine(startLine) {
  const next = boundaryLines.find((l) => l > startLine);
  return next ?? modalStart;
}

function extractScreenBody(startLine, endLine) {
  const chunk = lines.slice(startLine, endLine).join('\n');
  const openMatch = chunk.match(/id="[^"]+">\s*/);
  if (!openMatch) return chunk.trim();
  let body = chunk.slice(chunk.indexOf(openMatch[0]) + openMatch[0].length);
  body = body.replace(/\s*<\/div>\s*$/, '');
  return body.trim();
}

function needsHandlers(content) {
  return content.includes('portalHandlers.');
}

fs.mkdirSync(outDir, { recursive: true });

screenStarts.forEach((screen) => {
  const endLine = getEndLine(screen.line);
  let body = extractScreenBody(screen.line, endLine);
  if (body.includes('<PortalRestHoursScreen')) {
    body = body.replace(/<PortalRestHoursScreen[\s\S]*$/m, '').trim();
  }

  const name = SCREEN_MAP[screen.id];
  const withHandlers = needsHandlers(body);
  if (withHandlers) {
    body = body
      .replace(/portalHandlers\.activeTabs/g, 'activeTabs')
      .replace(/portalHandlers\.activeScreen/g, 'activeScreen')
      .replace(/portalHandlers\.activeModal/g, 'activeModal')
      .replace(/portalHandlers\.onTab/g, 'onTab')
      .replace(/portalHandlers\.onOpenModal/g, 'onOpenModal')
      .replace(/portalHandlers\.onCloseModal/g, 'onCloseModal')
      .replace(/portalHandlers\.onNav/g, 'onNav');
  }

  const component = `import React from 'react';

const ${name} = ${withHandlers ? `({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
${body}
    </>
  );
};` : `() => (
  <>
${body}
  </>
);`}

export default ${name};
`;

  fs.writeFileSync(path.join(outDir, `${name}.jsx`), component);
  console.log(`Wrote ${name}.jsx`);
});

const indexContent = `${Object.values(SCREEN_MAP)
  .map((name) => `export { default as ${name} } from './${name}';`)
  .join('\n')}\n`;
fs.writeFileSync(path.join(outDir, 'index.js'), indexContent);

const modalEnd = findLine(/^export default SecondEngineerPortalMainArea/);
const modalChunk = lines.slice(modalStart - 1, modalEnd).join('\n');
let modalsBody = modalChunk
  .replace(/portalHandlers\.activeModal/g, 'activeModal')
  .replace(/\s*<div className="modal-overlay" id="modal-overlay"><\/div>\s*$/, '');

const modalsComponent = `import React from 'react';

const SecondEngineerPortalModals = ({ activeModal }) => (
  <>
${modalsBody}
  </>
);

export default SecondEngineerPortalModals;
`;

fs.writeFileSync(path.join(portalDir, 'SecondEngineerPortalModals.jsx'), modalsComponent);

// Extract profile certificates for data file
const certMatch = src.match(/const SE_PROFILE_CERTIFICATES = (\[[\s\S]*?\]);/);
if (certMatch) {
  const dataDir = path.join(portalDir, 'data');
  fs.mkdirSync(dataDir, { recursive: true });
  fs.writeFileSync(
    path.join(dataDir, 'secondEngineerPortalData.js'),
    `export const SE_PROFILE_CERTIFICATES = ${certMatch[1]};\n`
  );
}

console.log('Done. Screens:', screenStarts.length);
