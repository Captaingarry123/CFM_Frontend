import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractSidebarNavItems } from './htmlStringToJsx.mjs';

const file = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals/MasterPortal.js'
);

let source = fs.readFileSync(file, 'utf8');
const portalMatch = source.match(/const MASTER_PORTAL_HTML\s*=\s*`([\s\S]*?)`;/);
if (!portalMatch) {
  console.error('No MASTER_PORTAL_HTML found');
  process.exit(1);
}

const portalHtml = portalMatch[1];
const navStart = portalHtml.indexOf('<div class="sbl">');
const mainIdx = portalHtml.indexOf('<!-- MAIN AREA -->');
const sbClose = mainIdx >= 0 ? portalHtml.lastIndexOf('</div>', mainIdx) : -1;
let sidebarHtml =
  navStart >= 0 && sbClose >= 0 ? portalHtml.substring(navStart, sbClose) : '';
sidebarHtml = sidebarHtml.replace(
  /<div class="ni([^"]*)"([^>]*)><i class="([^"]+)"><\/i>\s*([^<]*?)<\/div>/g,
  '<div class="ni$1"$2><i class="$3"></i><span>$4</span></div>'
);

const sections = extractSidebarNavItems(sidebarHtml);
console.log('Master sections:', sections.length);

source = source.replace(/const MASTER_PORTAL_HTML\s*=\s*`[\s\S]*?`;\n\n/g, '');
source = source.replace(
  /\/\* -+\n \* Split the embedded[\s\S]*?const MAIN_AREA_HTML = _rawMain;\n\n/,
  ''
);

if (!source.includes('const SCREEN_TITLES')) {
  // Master uses titles from script in HTML - add minimal map from sections
  const titles = {};
  sections.forEach((sec) =>
    sec.items.forEach((item) => {
      titles[item.id] = item.label;
    })
  );
  const insert = `const SCREEN_TITLES = ${JSON.stringify(titles, null, 2)};\n\nconst SIDEBAR_SECTIONS = ${JSON.stringify(sections, null, 2)};\n\nconst PORTAL_PREFIX = 'mp';\n\n`;
  source = source.replace(
    /const FONT_AWESOME_HREF/,
    insert + 'const FONT_AWESOME_HREF'
  );
} else if (!source.includes('SIDEBAR_SECTIONS')) {
  source = source.replace(
    /(const SCREEN_TITLES[\s\S]*?\};)\n/,
    `$1\n\nconst SIDEBAR_SECTIONS = ${JSON.stringify(sections, null, 2)};\n\nconst PORTAL_PREFIX = 'mp';\n`
  );
}

if (!source.includes('useCrewPortalShell({')) {
  const hook = `
  const {
    contentRef,
    activeScreen,
    pageTitle,
    portalHandlers,
    onNav,
    handleRootClick
  } = useCrewPortalShell({
    prefix: PORTAL_PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: 's-dashboard',
    onSignOut
  });
`;
  source = source.replace(
    /const MasterPortal = \(\{ onSignOut \}\) => \{\n/,
    `const MasterPortal = ({ onSignOut }) => {${hook}\n`
  );
}

fs.writeFileSync(file, source, 'utf8');
console.log('Fixed MasterPortal.js');
