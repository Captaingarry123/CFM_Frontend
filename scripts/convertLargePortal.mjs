/**
 * Partial conversion for large/complex portals: converts SIDEBAR_NAV_HTML and
 * MAIN_AREA_HTML to React components while preserving custom shell layout,
 * PortalSidebarLogo, extra useEffects, and business logic.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { htmlStringToJsx, extractSidebarNavItems } from './htmlStringToJsx.mjs';
import { extractHtmlConst } from './convertCrewPortalExtract.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const portalsDir = path.resolve(__dirname, '../src/pages/vessel/crewPortals');

function stripComments(html) {
  return html.replace(/<!--[\s\S]*?-->/g, '').trim();
}

function convertLargePortal(filePath) {
  const fileName = path.basename(filePath);
  const baseName = fileName.replace(/\.js$/, '');
  let source = fs.readFileSync(filePath, 'utf8');

  const sidebarHtml = extractHtmlConst(source, 'SIDEBAR_NAV_HTML');
  let mainHtml = extractHtmlConst(source, 'MAIN_AREA_HTML');
  if (!mainHtml) {
    console.log(`Skip ${fileName}: no main HTML`);
    return false;
  }

  mainHtml = stripComments(mainHtml);

  const screenTitlesMatch = source.match(/const SCREEN_TITLES\s*=\s*(\{[\s\S]*?\n\};)/);
  const screenTitles = screenTitlesMatch ? screenTitlesMatch[1].replace(/;\s*$/, '') : '{}';

  const prefixMatch =
    source.match(/className=\{\`(\w+)-shell/) ||
    source.match(/SCREEN_KEY = '(\w+):activeScreen'/);
  const prefix = prefixMatch ? prefixMatch[1] : baseName.toLowerCase().slice(0, 2);

  const sections = sidebarHtml ? extractSidebarNavItems(sidebarHtml) : [];
  const isMaster = baseName === 'MasterPortal';
  const sidebarVariant = isMaster ? 'master' : 'default';

  const componentsDir = path.join(portalsDir, 'components', baseName);
  fs.mkdirSync(componentsDir, { recursive: true });

  const mainComponentName = `${baseName}MainArea`;
  const mainComponentFile = path.join(componentsDir, `${mainComponentName}.js`);

  let fixedMainJsx = htmlStringToJsx(mainHtml, { portalHandlers: true });

  if (fixedMainJsx.startsWith('<div className="main">')) {
    fixedMainJsx = fixedMainJsx.replace(/^<div className="main">\n?/, '');
    const lastClose = fixedMainJsx.lastIndexOf('</div>');
    if (lastClose !== -1) fixedMainJsx = fixedMainJsx.slice(0, lastClose).trimEnd();
  }

  fixedMainJsx = fixedMainJsx.replace(/<div className="topbar">[\s\S]*?<\/div>\s*\n?/, '');

  const rankPrefixMatch = source.match(/badge\.textContent = short \+ ' — '/);
  const hasDynamicTopbar = source.includes('#page-title') && source.includes('SCREEN_ICONS');

  let topbarImport = "import { PortalTopbar } from '../PortalSidebar';";
  let topbarBlock = `<PortalTopbar
      pageTitle={pageTitle}
      topbarUserId="${prefix}-topbar-user"
      sessionInfo={sessionInfo}
    />`;

  if (hasDynamicTopbar) {
    topbarImport = "import { PortalTopbar } from '../PortalSidebar';\n// ChiefEngineer uses dynamic page title with icons — keep existing DOM update or extend PortalTopbar";
    topbarBlock = `<PortalTopbar
      pageTitle={pageTitle}
      topbarUserId="${prefix}-topbar-user"
      sessionInfo={sessionInfo}
    />`;
  }

  if (isMaster) {
    topbarBlock = `{/* Master portal topbar is inside main HTML screens */}`;
    topbarImport = '';
  }

  const finalMainSource = `import React from 'react';
${topbarImport}

const ${mainComponentName} = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    ${topbarBlock}
    <div className="content" ref={contentRef}>
${fixedMainJsx.split('\n').map((line) => '      ' + line).join('\n')}
    </div>
  </div>
);

export default ${mainComponentName};
`;

  fs.writeFileSync(mainComponentFile, finalMainSource, 'utf8');

  // Remove HTML constant blocks
  source = source.replace(/const \w+_PORTAL_HTML\s*=\s*`[\s\S]*?`;\n\n?/g, '');
  source = source.replace(/\/\* -+\n \* Split the embedded[\s\S]*?\* -+\n \*\/\n/g, '');
  source = source.replace(/const (?:SB_NAV_START_MARKER|MAIN_START_MARKER|NAV_START_MARKER)[^\n]*\n/g, '');
  source = source.replace(/const _\w+ = [^\n]*;\n/g, '');
  source = source.replace(/const SIDEBAR_NAV_HTML[\s\S]*?;\n/g, '');
  source = source.replace(/const MAIN_AREA_HTML[\s\S]*?;\n/g, '');
  source = source.replace(/const _raw\w+[\s\S]*?;\n/g, '');

  const navSectionsJson = JSON.stringify(sections, null, 2);

  // Add imports if missing
  if (!source.includes('useCrewPortalShell')) {
    source = source.replace(
      /^(import React[^\n]*\n)/,
      `$1import { useCrewPortalShell, useFontAwesomeCdn } from './components/useCrewPortalShell';\nimport { PortalSidebarNav } from './components/PortalSidebar';\nimport ${mainComponentName} from './components/${baseName}/${mainComponentName}';\n`
    );
  }

  // Add SIDEBAR_SECTIONS constant after SCREEN_TITLES
  if (!source.includes('SIDEBAR_SECTIONS')) {
    source = source.replace(
      /(const SCREEN_TITLES[\s\S]*?\};)\n/,
      `$1\n\nconst SIDEBAR_SECTIONS = ${navSectionsJson};\n\nconst PORTAL_PREFIX = '${prefix}';\n`
    );
  }

  // Replace shell hook setup - inject useCrewPortalShell in component
  const componentMatch = source.match(
    /const (\w+) = \(\{([^}]*)\}\) => \{/
  );
  if (componentMatch) {
    const hookBlock = `
  const {
    contentRef,
    activeScreen,
    pageTitle,
    portalHandlers,
    onNav,
    handleSignOut: shellSignOut,
    handleRootClick
  } = useCrewPortalShell({
    prefix: PORTAL_PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: '${sections[0]?.items[0]?.id || 's-dash'}',
    onSignOut
  });
`;
    if (!source.includes('useCrewPortalShell({')) {
      source = source.replace(
        /const (\w+) = \(\{([^}]*)\}\) => \{\n/,
        `const $1 = ({$2}) => {\n${hookBlock}\n`
      );
    }
  }

  // Replace sidebar dangerouslySetInnerHTML
  source = source.replace(
    /<div\s+className="sb-content"\s+dangerouslySetInnerHTML=\{\{ __html: SIDEBAR_NAV_HTML \}\}\s*\/>/,
    `<div className="sb-content">
          <PortalSidebarNav
            sections={SIDEBAR_SECTIONS}
            activeScreen={activeScreen}
            onNav={onNav}
            variant="${sidebarVariant}"
          />
        </div>`
  );

  // Replace main host dangerouslySetInnerHTML
  source = source.replace(
    /<div\s+className="[\w-]+-main-host"\s+dangerouslySetInnerHTML=\{\{ __html: MAIN_AREA_HTML \}\}\s*\/>/,
    `<${mainComponentName}
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo || {}}
        handleRootClick={handleRootClick}
      />`
  );

  // Remove old navigation useEffect that uses rootRef for setActiveScreen (keep other effects)
  // This is complex - for now leave the effect but it will conflict. Need to remove nav effect block.

  fs.writeFileSync(filePath, source, 'utf8');
  console.log(`Partially converted ${fileName}`);
  return true;
}

const files = process.argv.slice(2).map((f) => path.resolve(f));
for (const file of files) {
  try {
    convertLargePortal(file);
  } catch (err) {
    console.error(`Error: ${file}:`, err.message, err.stack);
  }
}
