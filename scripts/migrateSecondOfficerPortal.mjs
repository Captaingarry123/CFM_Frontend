import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const root = path.join(__dirname, '..');
const portalDir = path.join(root, 'src/pages/vessel/crewPortals/components/SecondOfficerPortal');
const srcPath = path.join(portalDir, 'SecondOfficerPortalMainArea.js');
const outDir = path.join(portalDir, 'screens');

const SCREEN_MAP = {
  's-dash': 'DashboardScreen',
  's-pms': 'PmsScreen',
  's-charts': 'ChartsScreen',
  's-voyage': 'VoyageScreen',
  's-navequip': 'NavEquipScreen',
  's-bridgeequip': 'BridgeEquipScreen',
  's-nautpubs': 'NautPubsScreen',
  's-weather': 'WeatherScreen',
  's-watchsched': 'WatchScheduleScreen',
  's-bridgelog': 'BridgeLogScreen',
  's-nightorders': 'NightOrdersScreen',
  's-medlocker': 'MedLockerScreen',
  's-medlog': 'MedLogScreen',
  's-medequip': 'MedEquipScreen',
  's-lsa': 'LsaScreen',
  's-ffa': 'FfaScreen',
  's-drills': 'DrillsScreen',
  's-marpol': 'MarpolScreen',
  's-certs': 'CertificatesScreen',
  's-familiarization': 'FamiliarizationScreen',
  's-appraisal': 'AppraisalScreen',
  's-deficiency': 'DeficiencyScreen',
  's-incidents': 'IncidentsScreen',
  's-dailyreport': 'DailyReportScreen',
  's-shorecomm': 'ShoreCommScreen',
  's-aialerts': 'AiAlertsScreen',
  's-settings': 'SettingsScreen',
  's-crewmove': 'CrewMoveScreen',
  's-cabins': 'CabinsScreen',
  's-emergency': 'EmergencyScreen',
  's-myprofile': 'MyProfileScreen',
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

const modalStart = findLine(/id="m-confirm"/);
if (modalStart < 0) throw new Error('Modal start not found');

const boundaryLines = [
  ...screenStarts.map((s) => s.line),
  findLine(/<PortalRestHoursScreen/),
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

fs.writeFileSync(
  path.join(outDir, 'index.js'),
  `${Object.values(SCREEN_MAP).map((n) => `export { default as ${n} } from './${n}';`).join('\n')}\n`
);

const modalEnd = findLine(/^export default SecondOfficerPortalMainArea/);
const modalChunk = lines.slice(modalStart - 1, modalEnd).join('\n');
let modalsBody = modalChunk
  .replace(/^\s*<\/div>\s*\n/, '')
  .replace(/portalHandlers\.activeModal/g, 'activeModal')
  .replace(/\s*<\/div>\s*\);?\s*$/, '');

fs.writeFileSync(
  path.join(portalDir, 'SecondOfficerPortalModals.jsx'),
  `import React from 'react';

const SecondOfficerPortalModals = ({ activeModal }) => (
  <>
${modalsBody}
  </>
);

export default SecondOfficerPortalModals;
`
);

fs.mkdirSync(path.join(portalDir, 'data'), { recursive: true });
fs.writeFileSync(
  path.join(portalDir, 'data/secondOfficerPortalData.js'),
  '/** Static mock data for Second Officer portal — extend as screens adopt shared components. */\n'
);

console.log('Done. Screens:', screenStarts.length);
