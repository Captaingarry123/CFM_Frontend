/**
 * Remove leftover HTML template blobs from partially converted large portals.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractHtmlConst } from './convertCrewPortalExtract.mjs';
import { extractSidebarNavItems } from './htmlStringToJsx.mjs';

const files = process.argv.slice(2).map((f) => path.resolve(f));

for (const file of files) {
  let source = fs.readFileSync(file, 'utf8');
  const baseName = path.basename(file, '.js');

  const sidebarHtml = extractHtmlConst(source, 'SIDEBAR_NAV_HTML');
  const sections = sidebarHtml ? extractSidebarNavItems(sidebarHtml) : null;

  source = source.replace(/const \w+_PORTAL_HTML\s*=\s*`[\s\S]*?`;\r?\n\r?\n/g, '');
  source = source.replace(
    /\/\* -+\r?\n \* Split the embedded[\s\S]*?const MAIN_AREA_HTML[\s\S]*?;\r?\n\r?\n/g,
    ''
  );
  source = source.replace(
    /const (?:SB_NAV_START_MARKER|MAIN_START_MARKER|NAV_START_MARKER)[^\n]*\n/g,
    ''
  );
  source = source.replace(/const _\w+\s*=[^\n]*;\n/g, '');
  source = source.replace(/const _raw\w+\s*=[^\n]*;\n/g, '');
  source = source.replace(/const SIDEBAR_NAV_HTML[\s\S]*?;\n\n/g, '');
  source = source.replace(/const MAIN_AREA_HTML[\s\S]*?;\n\n/g, '');

  if (sections && sections.length && source.includes('SIDEBAR_SECTIONS = [')) {
    source = source.replace(
      /const SIDEBAR_SECTIONS = \[[\s\S]*?\];\n/,
      `const SIDEBAR_SECTIONS = ${JSON.stringify(sections, null, 2)};\n`
    );
  } else if (sections && sections.length && !source.includes('SIDEBAR_SECTIONS')) {
    source = source.replace(
      /(const SCREEN_TITLES[\s\S]*?\};)\n/,
      `$1\n\nconst SIDEBAR_SECTIONS = ${JSON.stringify(sections, null, 2)};\n\nconst PORTAL_PREFIX = '${baseName === 'MasterPortal' ? 'mp' : baseName === 'SecondEngineerPortal' ? 'se' : baseName === 'ChiefEngineerPortal' ? 'ce' : 'co'}';\n`
    );
  }

  if (!source.includes('useCrewPortalShell({')) {
    const defaultScreen =
      sections?.[0]?.items?.[0]?.id ||
      (baseName === 'MasterPortal' ? 's-dashboard' : 's-dash');
    const prefix =
      baseName === 'MasterPortal'
        ? 'mp'
        : baseName === 'SecondEngineerPortal'
          ? 'se'
          : baseName === 'ChiefEngineerPortal'
            ? 'ce'
            : 'co';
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
    defaultScreen: '${defaultScreen}',
    onSignOut
  });
`;
    source = source.replace(
      /const (\w+) = \(\{([^}]*)\}\) => \{\n/,
      `const $1 = ({$2}) => {${hook}\n`
    );
    if (!source.includes('PORTAL_PREFIX')) {
      source = source.replace(
        /(const SCREEN_TITLES[\s\S]*?\};)\n/,
        `$1\n\nconst PORTAL_PREFIX = '${prefix}';\n`
      );
    }
  }

  fs.writeFileSync(file, source, 'utf8');
  console.log('Cleaned', path.basename(file));
}
