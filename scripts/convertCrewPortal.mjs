/**
 * Batch-convert crew portal HTML template strings to React JSX components.
 * Usage: node scripts/convertCrewPortal.mjs [PortalFile.js ...]
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';
import { htmlStringToJsx, extractSidebarNavItems } from './htmlStringToJsx.mjs';
import { extractHtmlConst } from './convertCrewPortalExtract.mjs';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const portalsDir = path.resolve(__dirname, '../src/pages/vessel/crewPortals');

function extractScreenTitles(source) {
  const m = source.match(/const SCREEN_TITLES\s*=\s*(\{[\s\S]*?\});/);
  if (!m) return null;
  return m[1];
}

function extractPrefix(source, fileName) {
  const shellMatch = source.match(/className=\{\`\$\{?(\w+)-shell/);
  if (shellMatch) return shellMatch[1];
  const hostMatch = source.match(/className="(\w+)-main-host"/);
  if (hostMatch) return hostMatch[1];
  const idMatch = source.match(/id="(\w+)-topbar-user"/);
  if (idMatch) return idMatch[1];
  return fileName.replace(/Portal\.js$/, '').toLowerCase().replace(/([A-Z])/g, (m) => m.toLowerCase());
}

function portalConfig(baseName, prefix) {
  const configs = {
    ABOSPortal: {
      defaultRank: 'AB/OS',
      departmentLabel: 'Deck Department • AB/OS Portal',
      iconClass: 'fa-solid fa-hard-hat',
      rankPrefix: 'AB'
    },
    BosunPortal: {
      defaultRank: 'Bosun',
      departmentLabel: 'Deck Department • Bosun Portal',
      iconClass: 'fa-solid fa-anchor',
      rankPrefix: 'Bosun'
    },
    CookStewardPortal: {
      defaultRank: 'Cook/Steward',
      departmentLabel: 'Catering • Cook/Steward Portal',
      iconClass: 'fa-solid fa-utensils',
      rankPrefix: 'Cook'
    },
    OilerWiperPortal: {
      defaultRank: 'Oiler/Wiper',
      departmentLabel: 'Engine Department • Oiler/Wiper Portal',
      iconClass: 'fa-solid fa-oil-can',
      rankPrefix: 'Oiler'
    },
    ETOPortal: {
      defaultRank: 'ETO',
      departmentLabel: 'Engine Department • ETO Portal',
      iconClass: 'fa-solid fa-bolt',
      rankPrefix: 'ETO'
    },
    SecondOfficerPortal: {
      defaultRank: '2/O',
      departmentLabel: 'Deck Department • 2nd Officer Portal',
      iconClass: 'fa-solid fa-compass',
      rankPrefix: '2/O'
    },
    ThirdOfficerPortal: {
      defaultRank: '3/O',
      departmentLabel: 'Deck Department • 3rd Officer Portal',
      iconClass: 'fa-solid fa-compass',
      rankPrefix: '3/O'
    },
    ThirdEngineerPortal: {
      defaultRank: '3/E',
      departmentLabel: 'Engine Department • 3rd Engineer Portal',
      iconClass: 'fa-solid fa-gears',
      rankPrefix: '3/E'
    },
    SecondEngineerPortal: {
      defaultRank: '2/E',
      departmentLabel: 'Engine Department • 2nd Engineer Portal',
      iconClass: 'fa-solid fa-gears',
      rankPrefix: '2/E'
    },
    ChiefEngineerPortal: {
      defaultRank: 'C/E',
      departmentLabel: 'Engine Department • Chief Engineer Portal',
      iconClass: 'fa-solid fa-gears',
      rankPrefix: 'C/E'
    },
    ChiefOfficerPortal: {
      defaultRank: 'C/O',
      departmentLabel: 'Deck Department • Chief Officer Portal',
      iconClass: 'fa-solid fa-shield-halved',
      rankPrefix: 'C/O'
    },
    MasterPortal: {
      defaultRank: 'Master',
      departmentLabel: 'Bridge • Master Portal',
      iconClass: 'fa-solid fa-ship',
      rankPrefix: 'Master'
    }
  };
  return configs[baseName] || {
    defaultRank: 'Crew',
    departmentLabel: 'Vessel Portal',
    iconClass: 'fa-solid fa-ship',
    rankPrefix: ''
  };
}

function convertPortal(filePath) {
  const fileName = path.basename(filePath);
  const baseName = fileName.replace(/\.js$/, '');
  let source = fs.readFileSync(filePath, 'utf8');

  const sidebarHtml = extractHtmlConst(source, 'SIDEBAR_NAV_HTML');
  const mainHtml = extractHtmlConst(source, 'MAIN_AREA_HTML');
  const screenTitles = extractScreenTitles(source);

  if (!mainHtml) {
    console.log(`Skip ${fileName}: no MAIN_AREA_HTML`);
    return false;
  }

  const prefix = extractPrefix(source, baseName);
  const config = portalConfig(baseName, prefix);
  const sections = sidebarHtml ? extractSidebarNavItems(sidebarHtml) : [];

  const componentsDir = path.join(portalsDir, 'components', baseName);
  fs.mkdirSync(componentsDir, { recursive: true });

  const mainComponentName = `${baseName}MainArea`;
  const mainComponentFile = path.join(componentsDir, `${mainComponentName}.js`);

  let fixedMainJsx = htmlStringToJsx(mainHtml, { portalHandlers: true });

  // Strip outer .main wrapper — PortalShellLayout / MainArea component provides it
  if (fixedMainJsx.startsWith('<div className="main">')) {
    fixedMainJsx = fixedMainJsx.replace(/^<div className="main">\n?/, '');
    const lastClose = fixedMainJsx.lastIndexOf('</div>');
    if (lastClose !== -1) {
      fixedMainJsx = fixedMainJsx.slice(0, lastClose).trimEnd();
    }
  }

  // Replace static topbar with dynamic PortalTopbar
  fixedMainJsx = fixedMainJsx.replace(
    /<div className="topbar">[\s\S]*?<\/div>\s*\n/,
    ''
  );

  const finalMainSource = `import React from 'react';
import { PortalTopbar } from '../PortalSidebar';

const ${mainComponentName} = ({ portalHandlers, contentRef, pageTitle, sessionInfo, handleRootClick }) => (
  <div className="main" onClick={handleRootClick}>
    <PortalTopbar
      pageTitle={pageTitle}
      topbarUserId="${prefix}-topbar-user"
      sessionInfo={sessionInfo}
      rankPrefix="${config.rankPrefix}"
    />
    <div className="content" ref={contentRef}>
${fixedMainJsx.split('\n').map((line) => '      ' + line).join('\n')}
    </div>
  </div>
);

export default ${mainComponentName};
`;

  fs.writeFileSync(mainComponentFile, finalMainSource, 'utf8');

  const navSectionsJson = JSON.stringify(sections, null, 2);

  const newPortalSource = `import React, { useMemo, useState } from 'react';
import './${baseName}.css';
import { useCrewPortalShell, useFontAwesomeCdn, buildSessionInfo } from './components/useCrewPortalShell';
import { PortalShellLayout, PortalSidebarNav } from './components/PortalSidebar';
import ${mainComponentName} from './components/${baseName}/${mainComponentName}';

/**
 * ${baseName} — vessel portal (React components, no HTML template strings).
 */

const SCREEN_TITLES = ${screenTitles || '{}'};

const SIDEBAR_SECTIONS = ${navSectionsJson};

const PREFIX = '${prefix}';

const ${baseName} = ({ onSignOut, session }) => {
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(
    () => buildSessionInfo(session, '${config.defaultRank}', 'MV Pacific Voyager'),
    [session]
  );

  useFontAwesomeCdn(\`\${PREFIX}-fontawesome-cdn\`);

  const {
    contentRef,
    activeScreen,
    pageTitle,
    portalHandlers,
    onNav,
    handleSignOut,
    handleRootClick
  } = useCrewPortalShell({
    prefix: PREFIX,
    screenTitles: SCREEN_TITLES,
    defaultScreen: 's-dash',
    onSignOut
  });

  return (
    <PortalShellLayout
      prefix={PREFIX}
      isMinimized={isMinimized}
      toggleSidebar={toggleSidebar}
      sessionInfo={sessionInfo}
      departmentLabel="${config.departmentLabel.replace(/"/g, '\\"')}"
      iconClass="${config.iconClass}"
      topbarUserId={\`\${PREFIX}-topbar-user\`}
      onSignOut={handleSignOut}
      sidebarNav={
        <PortalSidebarNav
          sections={SIDEBAR_SECTIONS}
          activeScreen={activeScreen}
          onNav={onNav}
        />
      }
    >
      <${mainComponentName}
        portalHandlers={portalHandlers}
        contentRef={contentRef}
        pageTitle={pageTitle}
        sessionInfo={sessionInfo}
        handleRootClick={handleRootClick}
      />
    </PortalShellLayout>
  );
};

export default ${baseName};
`;

  fs.writeFileSync(filePath, newPortalSource, 'utf8');
  console.log(`Converted ${fileName} → ${mainComponentFile}`);
  return true;
}

const args = process.argv.slice(2);
const files =
  args.length > 0
    ? args.map((f) => path.resolve(f))
    : [
        'ABOSPortal.js',
        'BosunPortal.js',
        'CookStewardPortal.js',
        'OilerWiperPortal.js',
        'ETOPortal.js',
        'SecondOfficerPortal.js',
        'ThirdOfficerPortal.js',
        'ThirdEngineerPortal.js'
      ].map((f) => path.join(portalsDir, f));

for (const file of files) {
  try {
    convertPortal(file);
  } catch (err) {
    console.error(`Error converting ${file}:`, err.message);
  }
}
