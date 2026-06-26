/**
 * Align all crew portal CSS with Chief Officer layout pattern:
 * - margin-left on *-main-host (not .main)
 * - minimized toggles CSS width variable
 * - flex column main + scrollable content
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const dir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals'
);

const LAYOUT_BLOCK = (shell, host, swVar, swMinVar, sidebarSel = '.sidebar') => `
/* === Portal layout (main-host offset, CO-style) === */
.${shell} {
  position: fixed;
  inset: 0;
  overflow: hidden;
  height: 100vh;
  display: flex;
  z-index: 50;
}
.${shell} ${sidebarSel} {
  width: var(${swVar});
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.${shell} .${host} {
  margin-left: var(${swVar});
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100vh;
  overflow: hidden;
  transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.${shell} .${host} > .main {
  margin-left: 0 !important;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  overflow: hidden;
}
.${shell} .${host} > .main > .content {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}
.${shell} .topbar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
.${shell} .topbar h1,
.${shell} .topbar h2 {
  font-size: 16px;
  display: flex;
  align-items: center;
  gap: 8px;
  margin: 0;
}
.${shell} .topbar-actions {
  display: flex;
  align-items: center;
  gap: 12px;
}
.${shell}.minimized {
  ${swVar}: var(${swMinVar});
}
`;

const PORTALS = [
  ['SecondEngineerPortal.css', 'se-shell', 'se-main-host', '--sidebar-w', '--sidebar-w-min', '.sidebar'],
  ['ChiefEngineerPortal.css', 'ce-shell', 'ce-main-host', '--sidebar-w', '--sidebar-w-min', '.sidebar'],
  ['MasterPortal.css', 'mp-shell', 'mp-main-host', '--mp-sw', '--mp-sw-min', '.sb'],
  ['SecondOfficerPortal.css', 'so-shell', 'so-main-host', '--so-sw', '--so-sw-min', '.sb'],
  ['ThirdOfficerPortal.css', 'to-shell', 'to-main-host', '--to-sw', '--to-sw-min', '.sidebar'],
  ['ABOSPortal.css', 'abos-shell', 'abos-main-host', '--abos-sw', '--abos-sw-min', '.sidebar'],
  ['BosunPortal.css', 'bosun-shell', 'bosun-main-host', '--bosun-sw', '--bosun-sw-min', '.sidebar'],
  ['CookStewardPortal.css', 'cook-shell', 'cook-main-host', '--cook-sw', '--cook-sw-min', '.sidebar'],
  ['OilerWiperPortal.css', 'ow-shell', 'ow-main-host', '--ow-sw', '--ow-sw-min', '.sidebar'],
  ['ETOPortal.css', 'eto-shell', 'eto-main-host', '--eto-sw', '--eto-sw-min', '.sb']
];

function stripOldMainMargin(css, shell) {
  return css
    .replace(new RegExp(`\\.${shell} \\.main\\{margin-left:[^;]+;`, 'g'), `.${shell} .main{`)
    .replace(new RegExp(`\\.${shell} \\.main \\{\\s*margin-left:[^;]+;`, 'g'), `.${shell} .main {`)
    .replace(
      new RegExp(`\\.${shell}\\.minimized \\.main \\{\\s*margin-left:[^;]+;[^}]*\\}`, 'g'),
      ''
    )
    .replace(
      new RegExp(
        `/\\* === Main host offset for fixed sidebar === \\*/[\\s\\S]*?\\.${shell}\\.minimized \\{\\s*${'--'}[^;]+: var\\([^)]+\\);\\s*\\}`,
        'g'
      ),
      ''
    )
    .replace(new RegExp(`\\/\\* === Main area === \\*/\\s*\\n\\.${shell} \\.[\\w-]+-main-host \\{\\s*flex:[^}]+\\}`, 'g'), '')
    .replace(new RegExp(`\\.${shell} \\.[\\w-]+-main-host\\{flex:1;min-width:0\\}`, 'g'), '');
}

function ensureSwVars(css, shell, swVar, swMinVar) {
  if (css.includes(`${swVar}:`)) return css;
  return css.replace(
    new RegExp(`(\\.${shell}\\s*\\{)`),
    `$1\n  ${swVar}: 260px;\n  ${swMinVar}: 64px;`
  );
}

for (const [file, shell, host, swVar, swMinVar, sidebarSel] of PORTALS) {
  const filePath = path.join(dir, file);
  if (!fs.existsSync(filePath)) continue;
  let css = fs.readFileSync(filePath, 'utf8');
  css = stripOldMainMargin(css, shell);
  css = css.replace(
    new RegExp(`\\/\\* === Portal layout \\(main-host offset, CO-style\\) === \\*/[\\s\\S]*?\\.${shell}\\.minimized \\{[\\s\\S]*?\\}`, 'g'),
    ''
  );
  css = ensureSwVars(css, shell, swVar, swMinVar);
  css += LAYOUT_BLOCK(shell, host, swVar, swMinVar, sidebarSel);
  fs.writeFileSync(filePath, css, 'utf8');
  console.log('Fixed layout CSS:', file);
}

// Third Engineer — flex sidebar (no main-host margin)
const tePath = path.join(dir, 'ThirdEngineerPortal.css');
if (fs.existsSync(tePath)) {
  let css = fs.readFileSync(tePath, 'utf8');
  if (!css.includes('te-main-host > .main > .content')) {
    css += `
.te-shell .te-main-host > .main {
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 0;
  min-width: 0;
  margin-left: 0 !important;
  overflow: hidden;
}
.te-shell .te-main-host > .main > .content {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
}
.te-shell .topbar {
  flex-shrink: 0;
  display: flex;
  align-items: center;
  justify-content: space-between;
}
`;
    fs.writeFileSync(tePath, css, 'utf8');
    console.log('Fixed ThirdEngineerPortal.css');
  }
}

console.log('Done');
