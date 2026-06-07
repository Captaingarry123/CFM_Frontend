/* eslint-disable no-console */
/**
 * One-shot conversion script.
 *
 * Reads `Crewdex_Frontend/public/master-portal.html` and produces:
 *   - `Crewdex_Frontend/src/pages/vessel/crewPortals/MasterPortal.js`
 *   - `Crewdex_Frontend/src/pages/vessel/crewPortals/MasterPortal.css`
 *
 * The output React component renders the same UI but:
 *   - All inline `onclick="nav(..)"` / `stab(..)` / `openModal(..)` / `closeModal(..)`
 *     handlers are rewritten as `data-*` attributes that a single React event
 *     delegate processes (state-driven, no globals).
 *   - Class toggling for active screen / sidebar item / tabs / modals is driven
 *     by React useState + useEffect.
 *   - The CSS is scoped under `.mp-shell` to avoid collisions and the brand
 *     palette is replaced with a professional dark navy.
 *
 * Run from repo root:  `node Crewdex_Frontend/scripts/convertMasterPortal.js`
 */

const fs = require('fs');
const path = require('path');

const HTML_PATH = path.resolve(__dirname, '../public/master-portal.html');
const CSS_OUT  = path.resolve(__dirname, '../src/pages/vessel/crewPortals/MasterPortal.css');
const JS_OUT   = path.resolve(__dirname, '../src/pages/vessel/crewPortals/MasterPortal.js');

const html = fs.readFileSync(HTML_PATH, 'utf8');

// ─────────────────────────────────────────────────────────────────────────────
// 1) Extract & re-theme CSS
// ─────────────────────────────────────────────────────────────────────────────
const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
let css = styleMatch ? styleMatch[1] : '';

// Professional dark-navy brand palette
const PALETTE = [
  // brand vars
  ['--brand:#1565C0',       '--brand:#0F2C5A'],
  ['--brand-light:#42A5F5', '--brand-light:#1E40AF'],
  ['--brand-dark:#0D47A1',  '--brand-dark:#06122B'],
  // accent map -> stay close but tighten
  ['--bl:#1E88E5',          '--bl:#1D4ED8'],
  // gradient stop used in vessel-status card
  ['#1976D2', '#1E40AF'],
  // direct hex usage in inline styles inside HTML — handled later via body too
  ['#1565C0', '#0F2C5A'],
  ['#42A5F5', '#1E40AF'],
  ['#0D47A1', '#06122B'],
  ['#1E88E5', '#1D4ED8']
];
PALETTE.forEach(([from, to]) => {
  css = css.split(from).join(to);
});

// Scope every rule under `.mp-shell` so the mockup styles don't leak.
function scopeSelector(sel) {
  const trimmed = sel.trim();
  if (!trimmed) return '';
  if (trimmed === ':root') return ':root';
  if (trimmed === 'body')  return '.mp-shell';
  if (trimmed === '*')     return '.mp-shell *';
  if (trimmed.startsWith('@')) return trimmed;
  return `.mp-shell ${trimmed}`;
}

function scopeRuleBlock(block) {
  // Walks "selector { ... }" pairs and prefixes selectors. Skips nested @-rules
  // by leaving them intact and recursing into their bodies.
  let out = '';
  let i = 0;
  while (i < block.length) {
    // Skip whitespace and comments first
    if (/\s/.test(block[i])) { out += block[i++]; continue; }
    if (block.slice(i, i + 2) === '/*') {
      const end = block.indexOf('*/', i + 2);
      const stop = end === -1 ? block.length : end + 2;
      out += block.slice(i, stop);
      i = stop;
      continue;
    }

    // @-rule: keep wrapper, recurse into body
    if (block[i] === '@') {
      const ruleStart = i;
      // find first '{' or ';'
      let j = i;
      while (j < block.length && block[j] !== '{' && block[j] !== ';') j++;
      if (block[j] === ';') {
        out += block.slice(ruleStart, j + 1);
        i = j + 1;
        continue;
      }
      // brace body — find matching close
      const header = block.slice(ruleStart, j + 1);
      let depth = 1;
      let k = j + 1;
      while (k < block.length && depth > 0) {
        if (block[k] === '{') depth++;
        else if (block[k] === '}') depth--;
        k++;
      }
      const body = block.slice(j + 1, k - 1);
      out += header + scopeRuleBlock(body) + '}';
      i = k;
      continue;
    }

    // Normal rule: read selectors up to '{', then body up to '}'
    let j = i;
    while (j < block.length && block[j] !== '{' && block[j] !== '}') j++;
    if (block[j] !== '{') { out += block.slice(i, j); i = j; continue; }
    const selectors = block.slice(i, j);
    let depth = 1;
    let k = j + 1;
    while (k < block.length && depth > 0) {
      if (block[k] === '{') depth++;
      else if (block[k] === '}') depth--;
      k++;
    }
    const body = block.slice(j + 1, k - 1);
    const scoped = selectors
      .split(',')
      .map(scopeSelector)
      .filter(Boolean)
      .join(', ');
    out += `${scoped}{${body}}`;
    i = k;
  }
  return out;
}

const scopedCss = scopeRuleBlock(css);

// Tasteful sidebar adjustments to feel less "saturated medium blue" and more
// "executive deep navy". The original gradient goes brand-dark → brand. Now it
// goes near-black-navy → deep-navy.
const finalCss = `${scopedCss}

/* === Master Portal — extra polish (overrides) ============================ */
.mp-shell {
  font-size: 13.5px;
  width: 100%;
  height: 100%;
  min-height: 0;
}
.mp-shell .sb {
  background: linear-gradient(180deg, #06122B 0%, #0F2C5A 60%, #06122B 100%);
}
.mp-shell .vessel-status {
  background: linear-gradient(135deg, #06122B 0%, #0F2C5A 50%, #1E40AF 100%);
}
.mp-shell .topbar h2 i { color: #1E40AF; }
.mp-shell .ni.active { border-left-color: #60A5FA; }
.mp-shell .tb.active { color: #1E40AF; border-bottom-color: #1E40AF; }
.mp-shell .b.bl { background:#DBEAFE; color:#0F2C5A; }

/* Full-screen flex layout — sidebar fixed, main column fills remaining
   viewport, only the inner .content scrolls. */
.mp-shell .topbar { position: static !important; flex-shrink: 0; }
.mp-shell .topbar h2 { font-size: 17px; display: flex; align-items: center; gap: 8px; }
.mp-shell .content { flex: 1 1 auto; min-height: 0; overflow-y: auto; }
.mp-shell .mp-main-host {
  margin-left: var(--mp-sw, 260px);
  flex: 1 1 auto;
  min-width: 0;
  display: flex;
  flex-direction: column;
  height: 100%;
  overflow: hidden;
  transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}
.mp-shell .mp-main-host > .main {
  margin-left: 0 !important;
  flex: 1 1 auto;
  display: flex;
  flex-direction: column;
  min-height: 0;
}

/* The shared shell-level Modal.css uses !important to force \`.modal-overlay\`
   to display:flex; defeat that here so our modals only show when toggled. */
.mp-shell .modal-overlay {
  display: none !important;
  position: fixed !important;
  inset: 0 !important;
  background: rgba(0, 0, 0, 0.5) !important;
  backdrop-filter: none !important;
  -webkit-backdrop-filter: none !important;
  z-index: 200 !important;
  align-items: center !important;
  justify-content: center !important;
  padding: 0 !important;
  overflow: auto !important;
}
.mp-shell .modal-overlay.active {
  display: flex !important;
}

/* === Master Portal — collapsible sidebar (HR-style) ====================== */
.mp-shell {
  --mp-sw: 260px;
  --mp-sw-min: 64px;
}
.mp-shell .sb {
  width: var(--mp-sw);
  display: flex;
  flex-direction: column;
  overflow: visible;
  padding-bottom: 0;
  transition: width 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.mp-shell .sb .sb-logo {
  flex-shrink: 0;
  padding: 14px 16px 14px 18px;
  display: flex;
  align-items: center;
  gap: 10px;
  border-bottom: 1px solid rgba(255, 255, 255, 0.15);
}
.mp-shell .sb .sb-logo .li {
  width: 40px;
  height: 40px;
  flex: 0 0 40px;
  border-radius: 10px;
  overflow: hidden;
  background: rgba(255, 255, 255, 0.12);
  display: flex;
  align-items: center;
  justify-content: center;
}
.mp-shell .sb .sb-logo .li img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}
.mp-shell .sb .sb-logo .sb-app-name {
  font-size: 16px;
  font-weight: 800;
  color: #fff;
  letter-spacing: 0.3px;
  line-height: 1.1;
}
.mp-shell .sb .sb-logo .sb-app-name span {
  color: #60A5FA;
}
.mp-shell .sb .sb-logo .sb-user-name {
  margin-top: 2px;
  font-size: 10.5px;
  color: rgba(255, 255, 255, 0.7);
  font-weight: 500;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
}

.mp-shell .vessel-badge-wrap {
  flex-shrink: 0;
  padding: 10px 14px 6px;
}
.mp-shell .vessel-badge-wrap .vessel-badge {
  background: rgba(255, 255, 255, 0.12);
  border-radius: 8px;
  padding: 8px 10px;
  font-size: 11px;
  display: flex;
  align-items: center;
  gap: 8px;
  line-height: 1.35;
}
.mp-shell .vessel-badge-wrap .vessel-badge i {
  color: #60A5FA;
  font-size: 14px;
}
.mp-shell .vessel-badge-wrap .vessel-badge strong {
  font-weight: 700;
}

.mp-shell .sb .sb-content {
  flex: 1 1 auto;
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding-bottom: 8px;
  scrollbar-width: none;
}
.mp-shell .sb .sb-content::-webkit-scrollbar {
  width: 0;
  height: 0;
}
.mp-shell .sb .ni span {
  flex: 1 1 auto;
  min-width: 0;
  overflow: hidden;
  text-overflow: ellipsis;
  white-space: nowrap;
}

.mp-shell .sb .sb-toggle {
  position: absolute;
  right: -12px;
  top: 74px;
  width: 24px;
  height: 24px;
  background: #0F2C5A;
  border: 1px solid rgba(255, 255, 255, 0.25);
  border-radius: 50%;
  color: #fff;
  cursor: pointer;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 200;
  box-shadow: 0 2px 8px rgba(0, 0, 0, 0.35);
  transition: transform 0.2s ease, background 0.2s ease;
  padding: 0;
}
.mp-shell .sb .sb-toggle i {
  font-size: 10px;
  line-height: 1;
}
.mp-shell .sb .sb-toggle:hover {
  background: #1E40AF;
  transform: scale(1.08);
}

.mp-shell .sb .user-block {
  flex-shrink: 0;
  margin-top: auto;
  padding: 12px 14px;
  border-top: 1px solid rgba(255, 255, 255, 0.15);
  background: rgba(0, 0, 0, 0.18);
  display: flex;
  align-items: center;
  gap: 10px;
}
.mp-shell .sb .user-ava {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  background: linear-gradient(135deg, #1E40AF 0%, #0F2C5A 100%);
  color: #fff;
  font-size: 13px;
  font-weight: 700;
  display: flex;
  align-items: center;
  justify-content: center;
  flex-shrink: 0;
  box-shadow: 0 2px 6px rgba(0, 0, 0, 0.25);
}
.mp-shell .sb .user-info {
  flex: 1 1 auto;
  min-width: 0;
}
.mp-shell .sb .user-info .un {
  font-size: 12px;
  font-weight: 700;
  color: #fff;
  line-height: 1.2;
}
.mp-shell .sb .user-info .ur {
  font-size: 10px;
  color: rgba(255, 255, 255, 0.65);
  margin-top: 2px;
}
.mp-shell .sb .user-block .portal-logout-btn {
  margin-left: auto;
  background: rgba(239, 68, 68, 0.15);
  border: 1px solid rgba(239, 68, 68, 0.4);
  color: #FCA5A5;
  width: 32px;
  height: 32px;
  border-radius: 8px;
  display: flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.15s;
}
.mp-shell .sb .user-block .portal-logout-btn:hover {
  background: rgba(239, 68, 68, 0.3);
  color: #fff;
}

.mp-shell .main {
  margin-left: var(--mp-sw);
  transition: margin-left 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.mp-shell.minimized {
  --mp-sw: var(--mp-sw-min);
}
.mp-shell.minimized .sb .sb-logo {
  padding: 14px 0;
  justify-content: center;
}
.mp-shell.minimized .sb .sb-logo .li {
  width: 34px;
  height: 34px;
  flex: 0 0 34px;
}
.mp-shell.minimized .vessel-badge-wrap {
  display: none;
}
.mp-shell.minimized .sb .sbl {
  display: none;
}
.mp-shell.minimized .sb .ni {
  justify-content: center;
  padding: 11px 0;
  gap: 0;
  border-left-width: 4px;
}
.mp-shell.minimized .sb .ni i {
  font-size: 16px;
  width: 100%;
}
.mp-shell.minimized .sb .ni span {
  display: none;
}
.mp-shell.minimized .sb .user-block {
  flex-direction: column;
  padding: 12px 0;
  gap: 10px;
  justify-content: center;
}
.mp-shell.minimized .sb .user-info {
  display: none;
}
.mp-shell.minimized .sb .user-block .portal-logout-btn {
  margin-left: 0;
  width: 30px;
  height: 30px;
}
.mp-shell.minimized .sb .user-ava {
  width: 32px;
  height: 32px;
  font-size: 12px;
}

@media (max-width: 768px) {
  .mp-shell {
    --mp-sw: 220px;
  }
  .mp-shell.minimized {
    --mp-sw: var(--mp-sw-min);
  }
}

/* === Navigation: only Dashboard + Crew On Board are reachable ============
   Block every element with \`data-action="nav"\` whose target is NOT one of
   the enabled screens. This covers the sidebar rows AND the in-page Quick
   Action tiles (Submit Noon Report, Record Drill, Report Incident, etc.).
   Visuals stay the same (no fade) — clicks are silently absorbed. */
.mp-shell [data-action="nav"][data-target]:not([data-target="s-dashboard"]):not([data-target="s-crewonboard"]) {
  cursor: default;
  pointer-events: none;
}
.mp-shell .sb .ni:hover {
  background: transparent;
  border-left-color: transparent;
}
.mp-shell .sb .ni[data-target="s-dashboard"],
.mp-shell .sb .ni[data-target="s-crewonboard"] {
  cursor: pointer;
  pointer-events: auto;
}
.mp-shell .sb .ni[data-target="s-dashboard"]:hover,
.mp-shell .sb .ni[data-target="s-crewonboard"]:hover {
  background: rgba(96, 165, 250, 0.18);
  border-left-color: #60A5FA;
  color: #fff;
  font-weight: 600;
}
.mp-shell .sb .ni[data-target="s-dashboard"]:hover i,
.mp-shell .sb .ni[data-target="s-crewonboard"]:hover i {
  color: #93C5FD;
  opacity: 1;
}

/* === Clearer hover states for buttons / tabs / topbar actions ============ */
.mp-shell .tbtn {
  transition: background 0.15s, border-color 0.15s, color 0.15s, box-shadow 0.15s;
}
.mp-shell .tbtn:hover {
  background: #EFF4FB;
  border-color: var(--brand);
  color: var(--brand);
  box-shadow: 0 2px 6px rgba(15, 44, 90, 0.12);
}
.mp-shell .tbtn-p:hover {
  background: var(--brand-dark);
  border-color: var(--brand-dark);
  color: #fff;
  box-shadow: 0 4px 10px rgba(6, 18, 43, 0.25);
}
.mp-shell .tbtn-d:hover {
  background: #FECACA;
  border-color: #C62828;
  color: #991B1B;
  box-shadow: 0 2px 6px rgba(198, 40, 40, 0.18);
}
.mp-shell .tbtn-w:hover {
  background: #FED7AA;
  border-color: #E65100;
  color: #9A3412;
}
.mp-shell .tbtn-g:hover {
  background: #BBF7D0;
  border-color: #15803D;
  color: #14532D;
}
.mp-shell .tbtn-s:hover {
  background: #BFDBFE;
  border-color: var(--brand);
  color: var(--brand-dark);
}

.mp-shell .tb {
  transition: background 0.15s, color 0.15s, border-color 0.15s;
}
.mp-shell .tb:hover {
  background: rgba(15, 44, 90, 0.06);
  color: var(--brand);
}
.mp-shell .tb.active:hover {
  background: rgba(15, 44, 90, 0.10);
}

.mp-shell .sb .sb-toggle:hover {
  background: #1E40AF;
  color: #fff;
  border-color: #93C5FD;
  transform: scale(1.12);
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.5);
}

.mp-shell .sb .user-block .portal-logout-btn:hover {
  background: rgba(239, 68, 68, 0.45);
  border-color: #EF4444;
  color: #fff;
  box-shadow: 0 4px 10px rgba(239, 68, 68, 0.35);
}

.mp-shell .topbar [data-action="signOut"]:hover {
  background: #FECACA !important;
  border-color: #C62828 !important;
  color: #7F1D1D !important;
  box-shadow: 0 2px 6px rgba(198, 40, 40, 0.25);
}
.mp-shell .topbar .tright i.fa-bell:hover,
.mp-shell .topbar .tright i.fa-circle-user:hover {
  color: var(--brand) !important;
  transform: scale(1.08);
  transition: transform 0.15s, color 0.15s;
}
`;

fs.writeFileSync(CSS_OUT, finalCss);
console.log('✓ wrote', path.relative(process.cwd(), CSS_OUT), `(${finalCss.length} chars)`);

// ─────────────────────────────────────────────────────────────────────────────
// 2) Extract body, rewrite handlers as data-* attributes
// ─────────────────────────────────────────────────────────────────────────────
const bodyMatch = html.match(/<body>([\s\S]*?)<script>/);
let body = bodyMatch ? bodyMatch[1].trim() : '';

// Apply same palette swaps to inline-styled hex codes inside the markup
PALETTE.forEach(([from, to]) => {
  if (from.startsWith('#')) body = body.split(from).join(to);
});

// Rewrite onclick handlers → React-friendly data attributes
body = body
  // nav('s-xyz')
  .replace(/onclick="nav\('([^']+)'\)"/g, 'data-action="nav" data-target="$1"')
  // stab(this,'xyz')
  .replace(/onclick="stab\(this,\s*'([^']+)'\)"/g, 'data-action="stab" data-tabgroup="$1"')
  // openModal('xyz')
  .replace(/onclick="openModal\('([^']+)'\)"/g, 'data-action="openModal" data-modal="$1"')
  // closeModal('xyz')  (used on .mx close icons inside modals)
  .replace(/onclick="closeModal\('([^']+)'\)"/g, 'data-action="closeModal" data-modal="$1"')
  // signOutToCrewdex()
  .replace(/onclick="signOutToCrewdex\(\)"/g, 'data-action="signOut"');

// Anything else with `onclick=` is a leftover; strip it so nothing escapes.
body = body.replace(/\sonclick="[^"]*"/g, '');

// ─────────────────────────────────────────────────────────────────────────────
// 3) Emit MasterPortal.js
// ─────────────────────────────────────────────────────────────────────────────
const escapedBody = body
  .replace(/\\/g, '\\\\')
  .replace(/`/g, '\\`')
  .replace(/\$\{/g, '\\${');

const componentJs = `import React, { useEffect, useRef, useState } from 'react';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import './MasterPortal.css';

/**
 * MasterPortal
 * Auto-generated from the original HTML mockup by
 *   Crewdex_Frontend/scripts/convertMasterPortal.js
 *
 * The body markup is embedded as a string; the sidebar is then re-extracted
 * from that string and rebuilt in JSX so it can host the shared
 * <PortalSidebarLogo />, the floating collapse toggle, and the common
 * <PortalLogoutButton />, while the rest of the portal continues to render
 * via dangerouslySetInnerHTML. A single click delegate handles nav, tab,
 * modal, and sign-out actions via data-* attributes.
 */

const MASTER_PORTAL_HTML = \`${escapedBody}\`;

const SCREEN_TITLES = {
  's-dashboard': 'Dashboard',
  's-crewonboard': 'Crew On Board',
  's-crewprofile': 'Crew Profile',
  's-watchschedule': 'Watch Schedule',
  's-resthours': 'Rest Hours (MLC)',
  's-crewchange': 'Crew Change Planning',
  's-familiarization': 'Familiarization',
  's-appraisal': 'Crew Appraisal',
  's-ism': 'ISM / SMS',
  's-drills': 'Drills & Exercises',
  's-ptw': 'Permit to Work',
  's-risk': 'Risk Assessment',
  's-incidents': 'Incidents & Near Miss',
  's-psc': 'PSC Readiness',
  's-sire': 'SIRE / CDI / Vetting',
  's-deficiency': 'Deficiency Tracker',
  's-voyage': 'Voyage Planning',
  's-portops': 'Port Operations',
  's-noon': 'Noon Reports',
  's-shipcerts': 'Ship Certificates',
  's-crewdocs': 'Crew Documents',
  's-orders': 'Standing Orders',
  's-marpol': 'MARPOL / Env Logs',
  's-medical': 'Medical Log',
  's-welfare': 'Crew Welfare',
  's-grievance': 'Grievance',
  's-shorecomm': 'Shore Comm Hub',
  's-suptlink': 'Superintendent Link',
  's-dpalink': 'DPA Channel',
  's-crewinglink': 'Crewing Office Link',
  's-circulars': 'Company Circulars',
  's-pms': 'PMS Overview',
  's-stores': 'Stores & Provisions',
  's-budget': 'Vessel Budget',
  's-monthlyreport': 'Monthly Report',
  's-voyagereport': 'Voyage Reports',
  's-aialerts': 'AI Smart Alerts',
  's-aiassist': 'AI Assistant',
  's-settings': 'Settings',
  's-auditlog': 'Audit Log'
};

const FONT_AWESOME_HREF = 'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.4.0/css/all.min.css';

/* ---------------------------------------------------------------------------
 * Split the embedded mockup into "sidebar nav" and "main area" pieces so the
 * sidebar can be rebuilt in JSX (logo + collapse toggle + common logout
 * button) while the rest of the portal continues to render via
 * dangerouslySetInnerHTML.
 * ------------------------------------------------------------------------- */
const NAV_START_MARKER = '<div class="sbl">';
const MAIN_START_MARKER = '<!-- MAIN AREA -->';

const _navStartIdx = MASTER_PORTAL_HTML.indexOf(NAV_START_MARKER);
const _mainStartIdx = MASTER_PORTAL_HTML.indexOf(MAIN_START_MARKER);
const _sbCloseIdx = MASTER_PORTAL_HTML.lastIndexOf('</div>', _mainStartIdx);

const _rawSidebarNav = _navStartIdx >= 0 && _sbCloseIdx >= 0
  ? MASTER_PORTAL_HTML.substring(_navStartIdx, _sbCloseIdx)
  : '';
const _rawMain = _mainStartIdx >= 0
  ? MASTER_PORTAL_HTML.substring(_mainStartIdx)
  : MASTER_PORTAL_HTML;

// Wrap the trailing label text inside each nav item with a <span> so it can
// be hidden in the collapsed state without losing the icon.
const SIDEBAR_NAV_HTML = _rawSidebarNav.replace(
  /<div class="ni([^"]*)"([^>]*)><i class="([^"]+)"><\\/i>\\s*([^<]*?)<\\/div>/g,
  '<div class="ni$1"$2><i class="$3"></i><span>$4</span></div>'
);
const MAIN_AREA_HTML = _rawMain;

const MasterPortal = ({ onSignOut }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  // Load Font Awesome once (icons used throughout the mockup)
  useEffect(() => {
    const id = 'mp-fontawesome-cdn';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = FONT_AWESOME_HREF;
      document.head.appendChild(link);
    }
  }, []);

  // Drive nav / tabs / modals via a single click delegate
  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const setActiveScreen = (id) => {
      root.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
      const target = root.querySelector('#' + CSS.escape(id));
      if (target) target.classList.add('active');

      root.querySelectorAll('.ni').forEach((el) => el.classList.remove('active'));
      const navItem = root.querySelector('.ni[data-target="' + id + '"]');
      if (navItem) navItem.classList.add('active');

      const titleEl = root.querySelector('#page-title');
      if (titleEl && SCREEN_TITLES[id]) {
        titleEl.textContent = SCREEN_TITLES[id];
      }
      const main = root.querySelector('.main');
      if (main) main.scrollTop = 0;
    };

    const switchTab = (btn, prefix) => {
      const tabs = btn.parentElement;
      if (!tabs) return;
      tabs.querySelectorAll('.tb').forEach((t) => t.classList.remove('active'));
      btn.classList.add('active');
      const idx = Array.from(tabs.children)
        .filter((c) => c.classList && c.classList.contains('tb'))
        .indexOf(btn);
      const card = tabs.closest('.card') || tabs.parentElement;
      if (!card) return;
      card.querySelectorAll('.tp').forEach((p) => {
        if (p.id && p.id.startsWith(prefix + '-')) p.classList.remove('active');
      });
      const panel = card.querySelector('#' + CSS.escape(prefix + '-' + idx));
      if (panel) panel.classList.add('active');
    };

    const setModal = (id, open) => {
      const overlay = root.querySelector('#' + CSS.escape(id));
      if (overlay) overlay.classList.toggle('active', open);
    };

    const handleClick = (e) => {
      // Close modal when clicking on backdrop
      const backdrop = e.target.classList && e.target.classList.contains('modal-overlay');
      if (backdrop) {
        e.target.classList.remove('active');
        return;
      }
      const el = e.target.closest('[data-action]');
      if (!el || !root.contains(el)) return;
      const action = el.getAttribute('data-action');
      if (action === 'nav') {
        const target = el.getAttribute('data-target');
        if (target) setActiveScreen(target);
      } else if (action === 'stab') {
        const group = el.getAttribute('data-tabgroup');
        if (group) switchTab(el, group);
      } else if (action === 'openModal') {
        const id = el.getAttribute('data-modal');
        if (id) setModal(id, true);
      } else if (action === 'closeModal') {
        const id = el.getAttribute('data-modal');
        if (id) setModal(id, false);
      } else if (action === 'signOut') {
        if (typeof onSignOut === 'function') onSignOut();
      }
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [onSignOut]);

  return (
    <div
      ref={rootRef}
      className={\`mp-shell\${isMinimized ? ' minimized' : ''}\`}
      style={{
        position: 'fixed',
        inset: 0,
        background: '#F5F7FA',
        overflow: 'hidden',
        zIndex: 50
      }}
    >
      <nav id="sb" className="sb">
        <button
          type="button"
          className="sb-toggle"
          onClick={toggleSidebar}
          title={isMinimized ? 'Expand Sidebar' : 'Collapse Sidebar'}
          aria-label={isMinimized ? 'Expand Sidebar' : 'Collapse Sidebar'}
        >
          <i
            className={\`fa-solid \${
              isMinimized ? 'fa-chevron-right' : 'fa-chevron-left'
            }\`}
          />
        </button>

        <PortalSidebarLogo
          isLightMode={false}
          portalTitle="Vessel Master Portal"
          collapsed={isMinimized}
        />

        <div className="vessel-badge-wrap">
          {!isMinimized && (
            <div className="vessel-badge">
              <i className="fa-solid fa-anchor" />
              <div>
                <strong>MV CrewDex Pioneer</strong>
                <br />
                IMO 9876543 &bull; Marshall Islands
              </div>
            </div>
          )}
        </div>

        <div
          className="sb-content"
          dangerouslySetInnerHTML={{ __html: SIDEBAR_NAV_HTML }}
        />

        <div className="user-block">
          <div className="user-ava" aria-hidden>
            M
          </div>
          {!isMinimized && (
            <div className="user-info">
              <div className="un">Master</div>
              <div className="ur">Vessel Command</div>
            </div>
          )}
          <PortalLogoutButton onClick={onSignOut} />
        </div>
      </nav>

      <div
        className="mp-main-host"
        dangerouslySetInnerHTML={{ __html: MAIN_AREA_HTML }}
      />
    </div>
  );
};

export default MasterPortal;
`;

fs.writeFileSync(JS_OUT, componentJs);
console.log('✓ wrote', path.relative(process.cwd(), JS_OUT), `(${componentJs.length} chars)`);
