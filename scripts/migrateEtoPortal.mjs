import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const portalDir = path.join(root, 'src/pages/vessel/crewPortals/components/ETOPortal');
const srcPath = path.join(portalDir, 'ETOPortalMainArea.js');
const outDir = path.join(portalDir, 'screens');

const SCREEN_MAP = {
  's-dash': 'DashboardScreen',
  's-pms': 'PmsScreen',
  's-elecoverview': 'ElecOverviewScreen',
  's-mainswitch': 'MainSwitchboardScreen',
  's-emergswitch': 'EmergSwitchboardScreen',
  's-powermgmt': 'PowerMgmtScreen',
  's-shorepower': 'ShorePowerScreen',
  's-ups': 'UpsScreen',
  's-lighting': 'LightingScreen',
  's-motors': 'MotorsScreen',
  's-automation': 'AutomationScreen',
  's-alarms': 'AlarmsScreen',
  's-navelectronics': 'NavElectronicsScreen',
  's-comms': 'CommsScreen',
  's-itnetwork': 'ItNetworkScreen',
  's-crewit': 'CrewItScreen',
  's-cctv': 'CctvScreen',
  's-workorders': 'WorkOrdersScreen',
  's-maintschedule': 'MaintScheduleScreen',
  's-workshop': 'WorkshopScreen',
  's-calibration': 'CalibrationScreen',
  's-spareparts': 'SparePartsScreen',
  's-requisitions': 'RequisitionsScreen',
  's-familiarization': 'FamiliarizationScreen',
  's-appraisal': 'AppraisalScreen',
  's-ism': 'IsmScreen',
  's-ptw': 'PtwScreen',
  's-risk': 'RiskScreen',
  's-incidents': 'IncidentsScreen',
  's-deficiency': 'DeficiencyScreen',
  's-shorecomm': 'ShoreCommScreen',
  's-suptlink': 'SuptLinkScreen',
  's-aialerts': 'AiAlertsScreen',
  's-settings': 'SettingsScreen',
  's-dailyreport': 'DailyReportScreen',
  's-escalation': 'EscalationScreen',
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

const modalStart = findLine(/id="modal-confirm"/);
if (modalStart < 0) throw new Error('Modal start not found');

const boundaryLines = [
  ...screenStarts.map((s) => s.line),
  findLine(/<PortalRestHoursScreen/),
  findLine(/<PortalMyProfileScreen/),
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
  if (body.includes('<PortalMyProfileScreen')) {
    body = body.replace(/<PortalMyProfileScreen[\s\S]*$/m, '').trim();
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

const modalEnd = findLine(/^export default ETOPortalMainArea/);
const modalChunk = lines.slice(modalStart - 1, modalEnd).join('\n');
let modalsBody = modalChunk
  .replace(/portalHandlers\.activeModal/g, 'activeModal')
  .replace(/\s*<div className="modal-overlay" id="modal-overlay"><\/div>\s*$/, '')
  .replace(/\s*<\/div>\s*\);\s*$/, '');

fs.writeFileSync(
  path.join(portalDir, 'ETOPortalModals.jsx'),
  `import React from 'react';

const ETOPortalModals = ({ activeModal }) => (
  <>
${modalsBody}
  </>
);

export default ETOPortalModals;
`
);

const certMatch = src.match(/const ETO_PROFILE_CERTIFICATES = (\[[\s\S]*?\]);/);
const restMatch = src.match(/const ETO_REST_HOURS_JUN14 = (\[[\s\S]*?\]);/);
const dateMatch = src.match(/const ETO_REPORT_DATE_DEFAULT = ([^;]+);/);
fs.mkdirSync(path.join(portalDir, 'data'), { recursive: true });
fs.writeFileSync(
  path.join(portalDir, 'data/etoPortalData.js'),
  `export const ETO_PROFILE_CERTIFICATES = ${certMatch ? certMatch[1] : '[]'};\n` +
    `export const ETO_REST_HOURS_JUN14 = ${restMatch ? restMatch[1] : '[]'};\n` +
    `export const ETO_REPORT_DATE_DEFAULT = ${dateMatch ? dateMatch[1] : "new Date().toISOString().slice(0, 10)"};\n`
);

console.log('Done. Screens:', screenStarts.length);

