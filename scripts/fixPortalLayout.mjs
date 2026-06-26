/**
 * Fix portal layout: repair broken topbar structure, strip duplicate content wrappers,
 * align main-host margin CSS for fixed sidebars.
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const portalsDir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals'
);
const componentsDir = path.join(portalsDir, 'components');

function stripPortalTopbarImport(src) {
  return src.replace(
    /import React from 'react';\nimport \{ PortalTopbar \} from '\.\.\/PortalSidebar';\n\n/,
    "import React from 'react';\n\n"
  );
}

function fixMainAreaTopbar(filePath) {
  let src = fs.readFileSync(filePath, 'utf8');
  const baseName = path.basename(filePath, '.js');
  let changed = false;

  // Pattern: PortalTopbar + nested content with topbar-actions (ETO, etc.)
  const badgeMatch = src.match(
    /<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*<div className="topbar-actions">([\s\S]*?)<\/div>\s*<div className="content">/
  );
  if (badgeMatch && src.includes('PortalTopbar')) {
    const actionsInner = badgeMatch[1].trim();
    src = stripPortalTopbarImport(src);
    src = src.replace(
      /<div className="main" onClick=\{handleRootClick\}>\s*<PortalTopbar[\s\S]*?\/>\s*<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*<div className="topbar-actions">[\s\S]*?<\/div>\s*<div className="content">/,
      `<div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="topbar-actions">
        ${actionsInner}
      </div>
    </div>
    <div className="content" ref={contentRef}>`
    );
    changed = true;
    console.log('Fixed badge topbar:', baseName);
  }

  // Pattern: PortalTopbar + topbar-r (Third Officer)
  const topbarRMatch = src.match(
    /<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*<div className="topbar-r">([\s\S]*?)<\/div>\s*<div className="content">/
  );
  if (!changed && topbarRMatch && src.includes('PortalTopbar')) {
    const actionsInner = topbarRMatch[1].trim();
    src = stripPortalTopbarImport(src);
    src = src.replace(
      /<div className="main" onClick=\{handleRootClick\}>\s*<PortalTopbar[\s\S]*?\/>\s*<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*<div className="topbar-r">[\s\S]*?<\/div>\s*<div className="content">/,
      `<div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="topbar-actions">
        ${actionsInner}
      </div>
    </div>
    <div className="content" ref={contentRef}>`
    );
    changed = true;
    console.log('Fixed topbar-r:', baseName);
  }

  // Pattern: orphaned user span + hidden logout in content (Bosun, Cook, Oiler)
  const orphanMatch = src.match(
    /<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*<div className="content">\s*<span>[\s\S]*?<\/span>[\s\S]*?<div className="content">\s*<div className=\{`screen/
  );
  if (!changed && orphanMatch && src.includes('PortalTopbar')) {
    src = src.replace(
      /<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*<div className="content">\s*<span>[\s\S]*?<\/span>[\s\S]*?<\/div>\s*<div className="content">/,
      '<div className="content" ref={contentRef}>'
    );
    changed = true;
    console.log('Stripped orphan user block:', baseName);
  }

  // Pattern: triple nested content before screen (Second Officer, Master)
  const tripleContent = src.match(
    /<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*<div className="content">\s*<div className=\{`screen/
  );
  if (!changed && tripleContent) {
    if (src.includes('PortalTopbar') && baseName === 'MasterPortalMainArea') {
      src = stripPortalTopbarImport(src);
      src = src.replace(
        /<div className="main" onClick=\{handleRootClick\}>\s*<PortalTopbar[\s\S]*?\/>[\s\S]*?{\/\* Master portal topbar is inside main HTML screens \*\/}\s*<div className="content" ref=\{contentRef\}>\s*<div className="content" ref=\{contentRef\}>\s*<div className="content">/,
        `<div className="main" onClick={handleRootClick}>
    <div className="topbar">
      <h2 id="page-title">{pageTitle}</h2>
      <div className="topbar-actions">
        <div className="tright" id="topbar-user">
          <span>{sessionInfo.vessel}</span>
          <i className="fa-solid fa-bell" style={{ fontSize: '18px', color: 'var(--text2)', cursor: 'pointer' }} aria-hidden />
          <i className="fa-solid fa-circle-user" style={{ fontSize: '28px', color: 'var(--brand)', cursor: 'pointer' }} aria-hidden />
        </div>
      </div>
    </div>
    <div className="content" ref={contentRef}>`
      );
      changed = true;
      console.log('Fixed Master topbar:', baseName);
    } else {
      src = src.replace(
        /<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*<div className="content">\s*/,
        '<div className="content" ref={contentRef}>\n            '
      );
      changed = true;
      console.log('Stripped triple content wrappers:', baseName);
    }
  }

  // Pattern: double nested content before screen
  const doubleContent = src.match(
    /<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*<div className=\{`screen/
  );
  if (!changed && doubleContent) {
    src = src.replace(
      /<div className="content" ref=\{contentRef\}>\s*<div className="content">\s*/,
      '<div className="content" ref={contentRef}>\n            '
    );
    changed = true;
    console.log('Stripped double content wrapper:', baseName);
  }

  if (changed) {
    fs.writeFileSync(filePath, src, 'utf8');
  }
}

function balanceClosingDivs(filePath) {
  let src = fs.readFileSync(filePath, 'utf8');
  const open = (src.match(/<div[\s>]/g) || []).length;
  const close = (src.match(/<\/div>/g) || []).length;
  const diff = open - close;
  if (diff === 0) return;

  // Remove extra closing divs immediately before `);` export
  if (diff < 0) {
    let extra = -diff;
    let next = src;
    while (extra > 0) {
      const replaced = next.replace(/\n(\s*)<\/div>(\s*\n\s*\);\s*\n\s*export default)/, '$2');
      if (replaced === next) break;
      next = replaced;
      extra -= 1;
    }
    if (next !== src) {
      fs.writeFileSync(filePath, next, 'utf8');
      console.log('Balanced divs in', path.basename(filePath), 'removed', -diff - extra, 'extra closes');
    }
  } else {
    console.warn('Unclosed divs in', path.basename(filePath), 'missing', diff);
  }
}

function patchCssMainHost(cssFile, shellClass, hostClass, swVar, swMinVar) {
  if (!fs.existsSync(cssFile)) return;
  let css = fs.readFileSync(cssFile, 'utf8');
  const hostSel = `.${shellClass} .${hostClass}`;
  const block = `
/* === Main host offset for fixed sidebar === */
.${shellClass} {
  ${swVar ? `--${swVar}: 260px;` : ''}
  ${swMinVar ? `--${swMinVar}: 64px;` : ''}
}
${hostSel} {
  margin-left: var(--${swVar});
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
${hostSel} > .main {
  margin-left: 0 !important;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
}
.${shellClass}.minimized {
  --${swVar}: var(--${swMinVar});
}
`;

  if (css.includes(`${hostSel} {\n  margin-left: var(--${swVar})`)) {
    return;
  }

  // Remove legacy .main margin-left when main-host exists
  css = css.replace(
    new RegExp(`\\.${shellClass} \\.main\\{\\s*margin-left:[^;]+;`, 'g'),
    `.${shellClass} .main{`
  );
  css = css.replace(
    new RegExp(`\\.${shellClass} \\.main \\{\\s*margin-left:[^;]+;`, 'g'),
    `.${shellClass} .main {`
  );
  css = css.replace(
    new RegExp(`\\.${shellClass}\\.minimized \\.main \\{\\s*margin-left:[^;]+;`, 'g'),
    `.${shellClass}.minimized .main {`
  );
  css = css.replace(
    new RegExp(`\\.${shellClass} \\.${hostClass} > \\.main \\{\\s*margin-left: 260px;[\\s\\S]*?\\}`, 'g'),
    ''
  );
  css = css.replace(
    new RegExp(`\\.${shellClass}\\.minimized \\.${hostClass} > \\.main \\{[\\s\\S]*?\\}`, 'g'),
    ''
  );

  css += block;
  fs.writeFileSync(cssFile, css, 'utf8');
  console.log('Patched CSS main-host:', path.basename(cssFile));
}

// Fix MainArea topbars
for (const dir of fs.readdirSync(componentsDir)) {
  const mainFile = path.join(componentsDir, dir, `${dir}MainArea.js`);
  if (fs.existsSync(mainFile)) {
    fixMainAreaTopbar(mainFile);
    balanceClosingDivs(mainFile);
  }
}

// CSS patches for flex-sidebar portals using fixed sidebar + main-host
const cssPatches = [
  ['ABOSPortal.css', 'abos-shell', 'abos-main-host', 'abos-sw', 'abos-sw-min'],
  ['BosunPortal.css', 'bosun-shell', 'bosun-main-host', 'bosun-sw', 'bosun-sw-min'],
  ['CookStewardPortal.css', 'cook-shell', 'cook-main-host', 'cook-sw', 'cook-sw-min'],
  ['OilerWiperPortal.css', 'ow-shell', 'ow-main-host', 'ow-sw', 'ow-sw-min'],
];

for (const [file, shell, host, sw, swMin] of cssPatches) {
  patchCssMainHost(path.join(portalsDir, file), shell, host, sw, swMin);
}

// Master: drop duplicate .main margin-left (mp-main-host owns it)
const mpCss = path.join(portalsDir, 'MasterPortal.css');
if (fs.existsSync(mpCss)) {
  let css = fs.readFileSync(mpCss, 'utf8');
  css = css.replace(
    /\.mp-shell \.main \{\s*margin-left: var\(--mp-sw\);\s*transition: margin-left 0\.3s[^}]+\}/,
    '.mp-shell .mp-main-host > .main { margin-left: 0 !important; }'
  );
  fs.writeFileSync(mpCss, css, 'utf8');
  console.log('Fixed Master duplicate main margin');
}

// Chief Engineer: ensure .main default margin doesn't fight ce-main-host
const ceCss = path.join(portalsDir, 'ChiefEngineerPortal.css');
if (fs.existsSync(ceCss)) {
  let css = fs.readFileSync(ceCss, 'utf8');
  css = css.replace(
    /\.ce-shell \.main\{margin-left:var\(--sidebar-w\);/,
    '.ce-shell .main{margin-left:0;'
  );
  fs.writeFileSync(ceCss, css, 'utf8');
  console.log('Fixed CE .main margin conflict');
}

console.log('Done');
