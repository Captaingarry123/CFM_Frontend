/**
 * Finish partial conversion: inject hook + SIDEBAR_SECTIONS, remove HTML blobs.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { extractHtmlConst } from './convertCrewPortalExtract.mjs';
import { extractSidebarNavItems } from './htmlStringToJsx.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const PORTAL_META = {
  SecondEngineerPortal: { prefix: 'se', defaultScreen: 's-dash', variant: 'default' },
  ChiefEngineerPortal: { prefix: 'ce', defaultScreen: 's-dash', variant: 'default' },
  ChiefOfficerPortal: { prefix: 'co', defaultScreen: 's-dash', variant: 'default' },
  MasterPortal: { prefix: 'mp', defaultScreen: 's-dashboard', variant: 'master' }
};

function finishPortal(filePath) {
  const baseName = path.basename(filePath, '.js');
  const meta = PORTAL_META[baseName];
  if (!meta) {
    console.log('Skip unknown', baseName);
    return;
  }

  let source = fs.readFileSync(filePath, 'utf8');
  const sidebarHtml = extractHtmlConst(source, 'SIDEBAR_NAV_HTML');
  const sections = sidebarHtml ? extractSidebarNavItems(sidebarHtml) : [];

  // Remove embedded HTML and split logic
  source = source.replace(/const \w+_PORTAL_HTML\s*=\s*`[\s\S]*?`;\n\n/g, '');
  source = source.replace(/const (?:SB_NAV_START_MARKER|MAIN_START_MARKER|NAV_START_MARKER)[^\n]*\n/g, '');
  source = source.replace(/const _\w+\s*=[^\n]*;\n/g, '');
  source = source.replace(/const _raw\w+\s*=[^\n]*;\n/g, '');
  source = source.replace(/const SIDEBAR_NAV_HTML[\s\S]*?;\n\n/g, '');
  source = source.replace(/const MAIN_AREA_HTML[\s\S]*?;\n\n/g, '');
  source = source.replace(/\/\* -+\n \* Split the embedded[\s\S]*?\* -+\n \*\/\n/g, '');

  if (!source.includes('SIDEBAR_SECTIONS')) {
    const sectionsJson = JSON.stringify(sections, null, 2);
    source = source.replace(
      /(const SCREEN_TITLES[\s\S]*?\};)\n/,
      `$1\n\nconst SIDEBAR_SECTIONS = ${sectionsJson};\n\nconst PORTAL_PREFIX = '${meta.prefix}';\n`
    );
  }

  if (!source.includes('useCrewPortalShell({')) {
    const hookBlock = `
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
    defaultScreen: '${meta.defaultScreen}',
    onSignOut
  });
`;
    source = source.replace(
      /const (\w+) = \(\{([^}]*)\}\) => \{\n/,
      `const $1 = ({$2}) => {${hookBlock}\n`
    );
  }

  // Remove DOM-based screen/tab/modal handlers from click delegate (React state handles these)
  source = source.replace(
    /if \(action === 'nav'\) \{[\s\S]*?\} else if \(action === 'stab'\)/,
    "if (action === 'stab')"
  );
  source = source.replace(
    /if \(action === 'stab'\) \{[\s\S]*?\} else if \(action === 'openModal'\)/,
    "if (action === 'openModal')"
  );
  source = source.replace(
    /if \(action === 'openModal'\) \{[\s\S]*?\} else if \(action === 'closeModal'\)/,
    "if (action === 'closeModal')"
  );
  source = source.replace(
    /if \(action === 'closeModal'\) \{[\s\S]*?\} else if \(action === 'signOut'\)/,
    "if (action === 'signOut')"
  );

  // Remove setActiveScreen initialization block in useEffect
  source = source.replace(
    /try \{\s*const savedScreen = window\.localStorage\.getItem\(SCREEN_KEY\);[\s\S]*?\} catch \(_\) \{\s*setActiveScreen\([^)]+\);\s*\}\s*\n\s*const savedTabs = readTabsState\(\);[\s\S]*?applyTab\(prefix, idx\);\s*\}\);\s*\n\s*const openModal[\s\S]*?closeModals\(\);\s*\n\s*\n/,
    ''
  );

  fs.writeFileSync(filePath, source, 'utf8');
  console.log(`Finished ${baseName} (${sections.length} sidebar sections)`);
}

const files = process.argv.slice(2);
for (const f of files) {
  finishPortal(path.resolve(f));
}
