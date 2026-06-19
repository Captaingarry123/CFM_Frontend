/**
 * Generate SecondOfficerPortal.js + SecondOfficerPortal.css from
 * CrewDex_2O_Portal.html mockup.
 *
 * Usage: node scripts/generateSecondOfficerPortal.mjs [path-to-html]
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultHtml = path.resolve(
  __dirname,
  '../../../.cursor/projects/c-Users-karti-OneDrive-Desktop-Crewdex/uploads/c__Users_karti_Downloads_CrewDex_2O_Portal-L1-L940-0.html'
);
const htmlPath = process.argv[2] || defaultHtml;
const outDir = path.resolve(__dirname, '../src/pages/vessel/crewPortals');

const html = fs.readFileSync(htmlPath, 'utf8');

const styleMatch = html.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) throw new Error('No <style> block found');
const rawCss = styleMatch[1];

const scopeCss = (cssText) => {
  let css = cssText.replace(/\/\*[\s\S]*?\*\//g, '');
  css = css.replace(/:root\s*\{([\s\S]*?)\}/g, (_, vars) => `.so-shell{${vars}}`);

  const rules = [];
  let depth = 0;
  let start = 0;
  for (let i = 0; i < css.length; i++) {
    const ch = css[i];
    if (ch === '{') depth++;
    else if (ch === '}') {
      depth--;
      if (depth === 0) {
        rules.push(css.slice(start, i + 1));
        start = i + 1;
      }
    }
  }
  if (start < css.length) {
    const trailing = css.slice(start).trim();
    if (trailing) rules.push(trailing);
  }

  const prefixSelectorList = (selectorList) =>
    selectorList
      .split(',')
      .map((sel) => {
        const t = sel.trim();
        if (!t) return '';
        if (t.startsWith('.so-shell')) return t;
        if (t === '*') return '.so-shell *';
        if (t === 'body' || t === 'html') return '.so-shell';
        return `.so-shell ${t}`;
      })
      .filter(Boolean)
      .join(', ');

  const scopeRule = (rule) => {
    const trimmed = rule.trim();
    if (!trimmed) return '';
    if (trimmed.startsWith('@media')) {
      const headEnd = trimmed.indexOf('{');
      const head = trimmed.slice(0, headEnd + 1);
      const body = trimmed.slice(headEnd + 1, trimmed.lastIndexOf('}'));
      const innerRules = [];
      let d = 0;
      let s = 0;
      for (let i = 0; i < body.length; i++) {
        const ch = body[i];
        if (ch === '{') d++;
        else if (ch === '}') {
          d--;
          if (d === 0) {
            innerRules.push(body.slice(s, i + 1));
            s = i + 1;
          }
        }
      }
      return head + '\n' + innerRules.map(scopeRule).join('\n') + '\n}';
    }
    if (
      trimmed.startsWith('@keyframes') ||
      trimmed.startsWith('@font-face') ||
      trimmed.startsWith('@supports')
    ) {
      return trimmed;
    }
    const headEnd = trimmed.indexOf('{');
    if (headEnd === -1) return trimmed;
    const selectorList = trimmed.slice(0, headEnd);
    const body = trimmed.slice(headEnd);
    return prefixSelectorList(selectorList) + body;
  };

  return rules.map(scopeRule).join('\n');
};

const scopedCss = scopeCss(rawCss);

const cssHeader = `/*
 * Second Officer Portal styles
 * Auto-generated from CrewDex_2O_Portal.html mockup
 * (see scripts/generateSecondOfficerPortal.mjs).
 */
.so-shell{font-family:'Segoe UI',system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text);display:flex;min-height:100vh;position:fixed;inset:0;overflow:hidden;z-index:50}
.so-shell *{margin:0;padding:0;box-sizing:border-box}
.so-shell .main{flex:1;min-width:0;margin-left:0 !important;display:flex;flex-direction:column;overflow:hidden}
.so-shell .content{flex:1;overflow-y:auto}
.so-shell .sidebar{position:relative !important;flex-shrink:0;display:flex;flex-direction:column;transition:width .3s}
.so-shell .modal-overlay{
  display:none !important;
  position:fixed !important;
  inset:0 !important;
  background:rgba(0,0,0,.5) !important;
  z-index:1000 !important;
}
.so-shell .modal-overlay.active{display:block !important}
.so-shell .modal{display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200}
.so-shell .modal.active{display:flex;align-items:center;justify-content:center}
.so-shell .sb-toggle{position:absolute;top:12px;right:-12px;z-index:110;width:24px;height:24px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:var(--brand-dark);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:10px}
.so-shell .sb-content{flex:1;overflow-y:auto;min-height:0}
.so-shell .sb-item span{flex:1}
.so-shell .vessel-badge-wrap{padding:0 12px 8px}
.so-shell .vessel-badge{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;background:rgba(255,255,255,.1);border-radius:8px;font-size:11px;line-height:1.4;margin:0 8px 8px}
.so-shell .vessel-badge i{margin-top:2px;opacity:.85}
.so-shell .user-block{margin-top:auto;padding:12px;border-top:1px solid rgba(255,255,255,.15);display:flex;align-items:center;gap:8px}
.so-shell .user-ava{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0}
.so-shell .user-profile-trigger{display:flex;align-items:center;gap:8px;background:none;border:none;color:inherit;cursor:pointer;flex:1;min-width:0;text-align:left;padding:0}
.so-shell .user-info{min-width:0}
.so-shell .user-info .un{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.so-shell .user-info .ur{font-size:11px;opacity:.75}
.so-shell .topbar-actions{display:flex;align-items:center;gap:16px}
.so-shell .so-logout-btn{background:#E3F2FD;color:var(--brand);border:1px solid #BBDEFB;padding:6px 12px;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all .15s;margin-left:6px}
.so-shell .so-logout-btn:hover{background:#BBDEFB}
.so-shell.minimized .sidebar{width:64px !important;min-width:64px}
.so-shell.minimized .sb-content .sb-label,
.so-shell.minimized .sb-content .sb-item span,
.so-shell.minimized .vessel-badge,
.so-shell.minimized .user-info{display:none}
.so-shell.minimized .sb-content .sb-item{justify-content:center;padding:10px}
.so-shell .so-main-host{flex:1;min-width:0;display:flex;flex-direction:column;overflow:hidden}
.so-shell .sidebar{position:relative !important;top:auto !important;left:auto !important;bottom:auto !important;height:auto !important;overflow-y:visible !important}
`;

fs.writeFileSync(
  path.join(outDir, 'SecondOfficerPortal.css'),
  `${cssHeader}\n${scopedCss}\n`,
  'utf8'
);

const bodyMatch = html.match(/<body[^>]*>([\s\S]*?)<\/body>/);
if (!bodyMatch) throw new Error('No <body> found');
let body = bodyMatch[1].replace(/<script[\s\S]*?<\/script>/gi, '');

body = body
  .replace(/onclick="nav\('([^']+)'\)"/g, 'data-action="nav" data-target="$1"')
  .replace(/onclick="stab\(this,\s*'([^']+)'\)"/g, 'data-action="stab" data-tabgroup="$1"')
  .replace(/onclick="openModal\('([^']+)'\)"/g, 'data-action="openModal" data-modal="$1"')
  .replace(/onclick="closeModal\('([^']+)'\)"/g, 'data-action="closeModal"')
  .replace(/onclick="closeModal\(\)"/g, 'data-action="closeModal"')
  .replace(/onclick="toggleSidebar\(\)"/g, 'data-action="toggleSidebar"');

const sidebarMatch = body.match(/<nav class="sidebar">([\s\S]*?)<\/nav>/);
if (!sidebarMatch) throw new Error('No sidebar found');
const sidebarInner = sidebarMatch[1];

const navItems = [];
const sectionRe =
  /<div class="sb-section">([\s\S]*?)<\/div>\s*(?=<div class="sb-section">|<\/nav>|$)/g;
let sec;
while ((sec = sectionRe.exec(sidebarInner)) !== null) {
  const block = sec[1];
  const labelMatch = block.match(/<div class="sb-label">([^<]+)<\/div>/);
  const sectionLabel = labelMatch ? labelMatch[1].trim() : '';
  const itemRe =
    /<div class="sb-item([^"]*)"[^>]*(?:data-target="([^"]+)"|onclick="nav\('([^']+)'\)")[^>]*><i class="([^"]+)"><\/i>\s*([^<]+)<\/div>/g;
  let m;
  while ((m = itemRe.exec(block)) !== null) {
    navItems.push({
      section: sectionLabel,
      id: m[2] || m[3],
      icon: m[4],
      label: m[5].trim()
    });
  }
}

if (!navItems.length) {
  const fallbackRe =
    /<div class="sb-item([^"]*)"[^>]*onclick="nav\('([^']+)'\)"[^>]*><i class="([^"]+)"><\/i>\s*([^<]+)<\/div>/g;
  let m;
  let currentSection = 'Navigation';
  const labelRe = /<div class="sb-label">([^<]+)<\/div>/g;
  const parts = sidebarInner.split(/<div class="sb-section">/);
  parts.forEach((part) => {
    const lm = part.match(/<div class="sb-label">([^<]+)<\/div>/);
    if (lm) currentSection = lm[1].trim();
    const itemRe2 =
      /<div class="sb-item[^"]*"[^>]*onclick="nav\('([^']+)'\)"[^>]*><i class="([^"]+)"><\/i>\s*([^<]+)<\/div>/g;
    while ((m = itemRe2.exec(part)) !== null) {
      navItems.push({
        section: currentSection,
        id: m[1],
        icon: m[2],
        label: m[3].trim()
      });
    }
  });
}

let sidebarNavHtml = '';
let currentSection = '';
for (const item of navItems) {
  if (item.section !== currentSection) {
    sidebarNavHtml += `<div class="sbl">${item.section}</div>\n`;
    currentSection = item.section;
  }
  sidebarNavHtml += `<div class="ni${item.id === 's-dash' ? ' active' : ''}" data-action="nav" data-target="${item.id}"><i class="${item.icon}"></i><span>${item.label}</span></div>\n`;
}

const screenTitles = {};
for (const item of navItems) {
  const iconParts = item.icon.trim().split(/\s+/);
  const iconName = iconParts[iconParts.length - 1] || 'fa-circle';
  screenTitles[item.id] = {
    icon: iconName.startsWith('fa-') ? iconName : `fa-${iconName}`,
    label: item.label
  };
}

let mainArea = body.replace(/<nav class="sidebar">[\s\S]*?<\/nav>\s*/, '');

mainArea = mainArea.replace(
  /<div class="topbar-r">/,
  `<div class="topbar-actions">
<button type="button" class="so-logout-btn" data-action="signOut" title="Sign out"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
</div>
<div class="topbar-r">`
);

mainArea = mainArea.replace(
  /<button class="btn btn-primary" style="font-size:16px;padding:14px 32px"><i class="fa-solid fa-external-link-alt"><\/i> Launch TechDex PMS<\/button>/g,
  '<button class="btn btn-primary" style="font-size:16px;padding:14px 32px" data-action="launchPms"><i class="fa-solid fa-external-link-alt"></i> Launch TechDex PMS</button>'
);

const safeSidebar = sidebarNavHtml.trim().replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const safeMain = mainArea.trim().replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

const screenTitlesJs = JSON.stringify(screenTitles, null, 2)
  .replace(/"([^"]+)":/g, "'$1':")
  .replace(/: "([^"]*)"/g, ": '$1'")
  .replace(/: \{([^}]+)\}/g, (match) =>
    match
      .replace(/'icon': '([^']+)'/, "'icon': '$1'")
      .replace(/'label': '([^']+)'/, "'label': '$1'")
  );

const js = `import React, { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import './SecondOfficerPortal.css';

/**
 * SecondOfficerPortal — 2nd Officer (Navigation) vessel portal.
 * Generated by scripts/generateSecondOfficerPortal.mjs from CrewDex_2O_Portal.html.
 */

const FONT_AWESOME_HREF =
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';

const SCREEN_TITLES = ${screenTitlesJs};

const SIDEBAR_NAV_HTML = \`${safeSidebar}\`;

const MAIN_AREA_HTML = \`${safeMain}\`;

const SecondOfficerPortal = ({ onSignOut, session }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(() => {
    const rank = (session && session.rank) || '2nd Officer';
    const name = (session && (session.crewMember || session.fullName || session.loginName)) || '';
    const portalTitle = \`2nd Officer Portal\${name ? ' — ' + name : ''}\`;
    const initials = (() => {
      const src = name || rank;
      const parts = src.trim().split(/\\s+/).filter(Boolean);
      if (parts.length === 0) return '2O';
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    })();
    const vessel = (session && session.vessel) || 'MV Pacific Star';
    return { rank, name, portalTitle, initials, vessel };
  }, [session]);

  useEffect(() => {
    const id = 'so-fontawesome-cdn';
    if (!document.getElementById(id)) {
      const link = document.createElement('link');
      link.id = id;
      link.rel = 'stylesheet';
      link.href = FONT_AWESOME_HREF;
      document.head.appendChild(link);
    }
  }, []);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return undefined;

    const SCREEN_KEY = 'so:activeScreen';
    const TABS_KEY = 'so:activeTabs';

    const readTabsState = () => {
      try {
        const raw = window.localStorage.getItem(TABS_KEY);
        return raw ? JSON.parse(raw) : {};
      } catch (_) {
        return {};
      }
    };

    const writeTabsState = (state) => {
      try {
        window.localStorage.setItem(TABS_KEY, JSON.stringify(state));
      } catch (_) {
        /* ignore */
      }
    };

    const setActiveScreen = (id, { persist = true } = {}) => {
      root.querySelectorAll('.screen').forEach((el) => el.classList.remove('active'));
      const target = root.querySelector('#' + CSS.escape(id));
      if (target) target.classList.add('active');

      root.querySelectorAll('.sb-item').forEach((el) => el.classList.remove('active'));
      const navItem = root.querySelector('.sb-item[data-target="' + id + '"]');
      if (navItem) navItem.classList.add('active');

      const titleEl = root.querySelector('#page-title');
      const info = SCREEN_TITLES[id];
      if (titleEl && info) {
        titleEl.textContent = info.label;
      }

      const content = root.querySelector('.content');
      if (content) content.scrollTop = 0;

      const sb = root.querySelector('.sidebar');
      if (sb && window.innerWidth <= 768) sb.classList.remove('open');

      if (persist) {
        try {
          window.localStorage.setItem(SCREEN_KEY, id);
        } catch (_) {
          /* ignore */
        }
      }
    };

    const switchTab = (btn, prefix, { persist = true } = {}) => {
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

      if (persist) {
        const state = readTabsState();
        state[prefix] = idx;
        writeTabsState(state);
      }
    };

    const applyTab = (prefix, idx) => {
      const panels = root.querySelectorAll('.tp[id^="' + prefix + '-"]');
      if (!panels.length) return;
      let tabsContainer = null;
      panels.forEach((p) => {
        p.classList.remove('active');
        const card = p.closest('.card');
        if (card && !tabsContainer) tabsContainer = card.querySelector('.tabs');
      });
      const targetPanel = root.querySelector('#' + CSS.escape(prefix + '-' + idx));
      if (targetPanel) targetPanel.classList.add('active');
      if (tabsContainer) {
        const tabButtons = Array.from(tabsContainer.children).filter(
          (c) => c.classList && c.classList.contains('tb')
        );
        tabButtons.forEach((t) => t.classList.remove('active'));
        if (tabButtons[idx]) tabButtons[idx].classList.add('active');
      }
    };

    try {
      const savedScreen = window.localStorage.getItem(SCREEN_KEY);
      if (savedScreen && root.querySelector('#' + CSS.escape(savedScreen))) {
        setActiveScreen(savedScreen, { persist: false });
      } else {
        setActiveScreen('s-dash', { persist: false });
      }
    } catch (_) {
      setActiveScreen('s-dash', { persist: false });
    }

    const savedTabs = readTabsState();
    Object.keys(savedTabs).forEach((prefix) => {
      const idx = savedTabs[prefix];
      if (typeof idx === 'number') applyTab(prefix, idx);
    });

    const openModal = (id) => {
      const modal = root.querySelector('#' + CSS.escape(id));
      if (modal) modal.classList.add('active');
    };

    const closeModals = () => {
      root.querySelectorAll('.modal').forEach((el) => el.classList.remove('active'));
    };

    closeModals();

    const handleClick = (e) => {
      const saveBtn = e.target.closest && e.target.closest('.form-actions .btn-primary, .btn-danger');
      if (
        saveBtn &&
        root.contains(saveBtn) &&
        !saveBtn.hasAttribute('data-action') &&
        !saveBtn.closest('.modal')
      ) {
        const label = (saveBtn.textContent || '').trim();
        if (label.toLowerCase().includes('raise emergency')) {
          toast.error('Emergency protocol activated — Master notified');
          return;
        }
        toast.success(label ? label + ' — saved successfully' : 'Saved successfully');
        return;
      }

      const el = e.target.closest && e.target.closest('[data-action]');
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
        if (id) openModal(id);
      } else if (action === 'closeModal') {
        closeModals();
      } else if (action === 'toggleSidebar') {
        const sb = root.querySelector('.sidebar');
        if (sb) sb.classList.toggle('open');
      } else if (action === 'launchPms') {
        toast.success('Launching TechDex PMS…');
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
      className={\`so-shell\${isMinimized ? ' minimized' : ''}\`}
    >
      <nav className="sidebar">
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
          portalTitle={sessionInfo.portalTitle}
          collapsed={isMinimized}
        />

        <div className="vessel-badge-wrap">
          {!isMinimized && (
            <div className="vessel-badge">
              <i className="fa-solid fa-compass" />
              <div>
                <strong>{sessionInfo.vessel}</strong>
                <br />
                Navigation Department &bull; 2/O Portal
              </div>
            </div>
          )}
        </div>

        <div
          className="sb-content"
          dangerouslySetInnerHTML={{ __html: SIDEBAR_NAV_HTML }}
        />

        <div className="user-block">
          <button type="button" className="user-profile-trigger" title="Profile">
            <div className="user-ava" aria-hidden>
              {sessionInfo.initials}
            </div>
            {!isMinimized && (
              <div className="user-info">
                <div className="un">{sessionInfo.name || sessionInfo.rank}</div>
                <div className="ur">{sessionInfo.rank}</div>
              </div>
            )}
          </button>
          <PortalLogoutButton onClick={onSignOut} />
        </div>
      </nav>

      <div
        className="so-main-host"
        dangerouslySetInnerHTML={{ __html: MAIN_AREA_HTML }}
      />
    </div>
  );
};

export default SecondOfficerPortal;
`;

fs.writeFileSync(path.join(outDir, 'SecondOfficerPortal.js'), js, 'utf8');
console.log(`Generated SecondOfficerPortal.js and SecondOfficerPortal.css (${navItems.length} nav items)`);
