/**
 * Fix sidebar header "layer" bleeding over main content:
 * - clip horizontal overflow on sidebar
 * - constrain sb-logo / vessel badge text
 * - position sb-toggle on viewport edge (not clipped)
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const dir = path.resolve(
  path.dirname(fileURLToPath(import.meta.url)),
  '../src/pages/vessel/crewPortals'
);

const PORTALS = [
  {
    file: 'SecondEngineerPortal.css',
    shell: 'se-shell',
    sidebar: '.sidebar',
    sw: '--sidebar-w',
    logoSel: '.sidebar .sb-logo',
    toggleSel: '.sidebar .sb-toggle',
    badgeWrap: '.sidebar .vessel-badge-wrap'
  },
  {
    file: 'ChiefEngineerPortal.css',
    shell: 'ce-shell',
    sidebar: '.sidebar',
    sw: '--sidebar-w',
    logoSel: '.sidebar .sb-logo',
    toggleSel: '.sidebar .sb-toggle',
    badgeWrap: '.sidebar .vessel-badge-wrap'
  },
  {
    file: 'ChiefOfficerPortal.css',
    shell: 'co-shell',
    sidebar: '.sidebar',
    sw: '--co-sw',
    logoSel: '.sidebar .sb-logo',
    toggleSel: '.sidebar .sb-toggle',
    badgeWrap: '.sidebar .vessel-badge-wrap'
  },
  {
    file: 'MasterPortal.css',
    shell: 'mp-shell',
    sidebar: '.sb',
    sw: '--mp-sw',
    logoSel: '.sb .sb-logo',
    toggleSel: '.sb .sb-toggle',
    badgeWrap: '.sb .vessel-badge-wrap'
  },
  {
    file: 'SecondOfficerPortal.css',
    shell: 'so-shell',
    sidebar: '.sb',
    sw: '--so-sw',
    logoSel: '.sb .sb-logo',
    toggleSel: '.sb .sb-toggle',
    badgeWrap: '.sb .vessel-badge-wrap'
  },
  {
    file: 'ThirdOfficerPortal.css',
    shell: 'to-shell',
    sidebar: '.sidebar',
    sw: '--to-sw',
    logoSel: '.sidebar .sb-logo',
    toggleSel: '.sb-toggle',
    badgeWrap: '.sidebar .vessel-badge-wrap'
  },
  {
    file: 'ETOPortal.css',
    shell: 'eto-shell',
    sidebar: '.sb',
    sw: '--eto-sw',
    logoSel: '.sb .sb-logo',
    toggleSel: '.sb .sb-toggle',
    badgeWrap: '.sb .vessel-badge-wrap'
  },
  {
    file: 'ABOSPortal.css',
    shell: 'abos-shell',
    sidebar: '.sidebar',
    sw: '--abos-sw',
    logoSel: '.sidebar .sb-logo',
    toggleSel: '.sb-toggle',
    badgeWrap: '.sidebar .vessel-badge-wrap'
  },
  {
    file: 'BosunPortal.css',
    shell: 'bosun-shell',
    sidebar: '.sidebar',
    sw: '--bosun-sw',
    logoSel: '.sidebar .sb-logo',
    toggleSel: '.sb-toggle',
    badgeWrap: '.sidebar .vessel-badge-wrap'
  },
  {
    file: 'CookStewardPortal.css',
    shell: 'cook-shell',
    sidebar: '.sidebar',
    sw: '--cook-sw',
    logoSel: '.sidebar .sb-logo',
    toggleSel: '.sb-toggle',
    badgeWrap: '.sidebar .vessel-badge-wrap'
  },
  {
    file: 'OilerWiperPortal.css',
    shell: 'ow-shell',
    sidebar: '.sidebar',
    sw: '--ow-sw',
    logoSel: '.sidebar .sb-logo',
    toggleSel: '.sb-toggle',
    badgeWrap: '.sidebar .vessel-badge-wrap'
  }
];

function layerFixBlock({ shell, sidebar, sw, logoSel, toggleSel, badgeWrap }) {
  const fullLogo = `.${shell} ${logoSel}`;
  const fullToggle = `.${shell} ${toggleSel}`;
  const fullBadge = `.${shell} ${badgeWrap}`;
  const fullSidebar = `.${shell} ${sidebar}`;

  return `
/* === Sidebar layer fix (clip overflow, edge toggle) === */
${fullSidebar} {
  overflow-x: hidden !important;
  overflow-y: auto !important;
}
${fullLogo} {
  min-width: 0;
  overflow: hidden;
}
${fullLogo} .sb-logo-text {
  min-width: 0;
  flex: 1;
  overflow: hidden;
}
${fullBadge} {
  min-width: 0;
  overflow: hidden;
}
${fullToggle} {
  position: fixed !important;
  right: auto !important;
  left: calc(var(${sw}) - 12px) !important;
  transition: left 0.3s cubic-bezier(0.4, 0, 0.2, 1), background 0.15s, transform 0.15s, box-shadow 0.15s, border-color 0.15s !important;
}
`;
}

for (const portal of PORTALS) {
  const filePath = path.join(dir, portal.file);
  if (!fs.existsSync(filePath)) {
    console.warn('Skip missing:', portal.file);
    continue;
  }
  let css = fs.readFileSync(filePath, 'utf8');
  css = css.replace(
    /\/\* === Sidebar layer fix \(clip overflow, edge toggle\) === \*\/[\s\S]*?(?=\n\/\* ===|$)/,
    ''
  );
  css = css.replace(
    /\/\* === Portal layout \(main-host offset, CO-style\) === \*\/[\s\S]*?\.[\w-]+-shell\.minimized \{[\s\S]*?\}\s*$/,
    (m) => m.trimEnd()
  );
  css += layerFixBlock(portal);
  fs.writeFileSync(filePath, css, 'utf8');
  console.log('Fixed sidebar layer:', portal.file);
}

console.log('Done');
