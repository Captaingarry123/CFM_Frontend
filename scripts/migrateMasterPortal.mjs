import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const portalDir = path.join(root, 'src/pages/vessel/crewPortals/components/MasterPortal');
const srcPath = path.join(portalDir, 'MasterPortalMainArea.js');
const outDir = path.join(portalDir, 'screens');

const SCREEN_MAP = {
  's-dashboard': 'DashboardScreen',
  's-crewonboard': 'CrewOnBoardScreen',
  's-crewprofile': 'CrewProfileScreen',
  's-watchschedule': 'WatchScheduleScreen',
  's-musterlist': 'MusterListScreen',
  's-cabins': 'CabinsScreen',
  's-crewchange': 'CrewChangeScreen',
  's-familiarization': 'FamiliarizationScreen',
  's-appraisal': 'AppraisalScreen',
  's-emergency': 'EmergencyScreen',
  's-ism': 'IsmScreen',
  's-drills': 'DrillsScreen',
  's-ptw': 'PtwScreen',
  's-risk': 'RiskScreen',
  's-incidents': 'IncidentsScreen',
  's-psc': 'PscScreen',
  's-sire': 'SireScreen',
  's-deficiency': 'DeficiencyScreen',
  's-voyage': 'VoyageScreen',
  's-portops': 'PortOpsScreen',
  's-noon': 'NoonScreen',
  's-shipcerts': 'ShipCertsScreen',
  's-crewdocs': 'CrewDocsScreen',
  's-officiallog': 'OfficialLogScreen',
  's-orders': 'OrdersScreen',
  's-marpol': 'MarpolScreen',
  's-medical': 'MedicalScreen',
  's-welfare': 'WelfareScreen',
  's-grievance': 'GrievanceScreen',
  's-shorecomm': 'ShoreCommScreen',
  's-suptlink': 'SuptLinkScreen',
  's-dpalink': 'DpaLinkScreen',
  's-crewinglink': 'CrewingLinkScreen',
  's-circulars': 'CircularsScreen',
  's-pms': 'PmsOverviewScreen',
  's-stores': 'StoresScreen',
  's-budget': 'BudgetScreen',
  's-monthlyreport': 'MonthlyReportScreen',
  's-voyagereport': 'VoyageReportScreen',
  's-aialerts': 'AiAlertsScreen',
  's-aiassist': 'AiAssistScreen',
  's-settings': 'SettingsScreen',
  's-auditlog': 'AuditLogScreen',
};

const src = fs.readFileSync(srcPath, 'utf8');
const lines = src.split('\n');

function findLine(pattern, from = 0) {
  for (let i = from; i < lines.length; i++) {
    if (pattern.test(lines[i])) return i;
  }
  return -1;
}

const screenStarts = Object.keys(SCREEN_MAP)
  .map((id) => ({ id, line: findLine(new RegExp(`activeScreen === '${id}'`)) }))
  .filter((s) => s.line >= 0)
  .sort((a, b) => a.line - b.line);

const modalStart = findLine(/id="modal-message"/);
if (modalStart < 0) throw new Error('Modal start not found');

const boundaryLines = [
  ...screenStarts.map((s) => s.line),
  findLine(/<PortalRestHoursScreen/),
  modalStart,
]
  .filter((n) => n >= 0)
  .sort((a, b) => a - b);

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

const ${name} = ${
    withHandlers
      ? `({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  return (
    <>
${body}
    </>
  );
};`
      : `() => (
  <>
${body}
  </>
);`
  }

export default ${name};
`;

  fs.writeFileSync(path.join(outDir, `${name}.jsx`), component);
  console.log(`Wrote ${name}.jsx`);
});

fs.writeFileSync(
  path.join(outDir, 'index.js'),
  `${Object.values(SCREEN_MAP).map((n) => `export { default as ${n} } from './${n}';`).join('\n')}\n`
);

const modalEnd = findLine(/^export default MasterPortalMainArea/);
const modalChunk = lines.slice(modalStart - 1, modalEnd).join('\n');
let modalsBody = modalChunk
  .replace(/portalHandlers\.activeModal/g, 'activeModal')
  .replace(/portalHandlers\.onCloseModal/g, 'onCloseModal')
  .replace(/\s*<\/div>\s*\);\s*$/, '');

fs.writeFileSync(
  path.join(portalDir, 'MasterPortalModals.jsx'),
  `import React from 'react';
\nconst MasterPortalModals = ({ activeModal, onCloseModal }) => (\n  <>\n${modalsBody}\n  </>\n);\n\nexport default MasterPortalModals;\n`
);

fs.mkdirSync(path.join(portalDir, 'data'), { recursive: true });
fs.writeFileSync(
  path.join(portalDir, 'data/masterPortalData.js'),
  '/** Static mock data for Master portal — extend as screens adopt shared components. */\n'
);

console.log('Done. Screens:', screenStarts.length);

