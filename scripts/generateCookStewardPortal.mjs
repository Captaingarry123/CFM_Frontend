/**
 * Generate CookStewardPortal.js + CookStewardPortal.css from CrewDex_ChiefCook_Portal.html mockup.
 * Usage: node scripts/generateCookStewardPortal.mjs [path-to-html]
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultHtml = path.resolve(
  __dirname,
  '../../.cursor/projects/c-Users-karti-OneDrive-Desktop-Crewdex/uploads/c__Users_karti_Downloads_CrewDex_ChiefCook_Portal-L1-L1005-0.html'
);
const htmlPath = process.argv[2] || defaultHtml;
const outDir = path.resolve(__dirname, '../src/pages/vessel/crewPortals');
const PREFIX = 'cook';

const raw = fs.readFileSync(htmlPath, 'utf8');

const styleMatch = raw.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) throw new Error('No <style> block found');
let css = styleMatch[1];

function scopeCssBlock(block) {
  return block
    .replace(/:root/g, `.${PREFIX}-shell`)
    .replace(/\*(\s*\{)/g, `.${PREFIX}-shell *$1`)
    .replace(/body(\s*\{)/g, `.${PREFIX}-shell$1`)
    .replace(/(^|})([^{@}]+)\{/g, (match, before, selectors) => {
      const scoped = selectors
        .split(',')
        .map((s) => {
          const t = s.trim();
          if (!t || t.startsWith(`.${PREFIX}-shell`)) return t;
          return `.${PREFIX}-shell ${t}`;
        })
        .join(', ');
      return `${before}${scoped}{`;
    });
}

css = scopeCssBlock(
  css.replace(
    /body\{[^}]+\}/,
    `.${PREFIX}-shell{font-family:'Segoe UI',system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text);display:flex;min-height:100vh;position:fixed;inset:0;overflow:hidden;z-index:50}`
  )
);

const layoutCss = fs.readFileSync(
  path.join(__dirname, 'cookStewardPortalLayout.css'),
  'utf8'
);

fs.writeFileSync(
  path.join(outDir, 'CookStewardPortal.css'),
  `/* Cook/Steward Portal — generated from CrewDex_ChiefCook_Portal.html */\n.${PREFIX}-shell *{margin:0;padding:0;box-sizing:border-box}\n${css}\n${layoutCss}`,
  'utf8'
);

let body = raw.match(/<body>([\s\S]*?)<script>/)[1];
body = body.replace(/<div class="sidebar">[\s\S]*?<\/div>\s*<div class="main">/, '<div class="main">');

body = body
  .replace(/\s*onclick="nav\('([^']+)'\)"/g, ' data-action="nav" data-target="$1"')
  .replace(/\s*onclick="stab\(this,'([^']+)'\)"/g, ' data-action="stab" data-tabgroup="$1"')
  .replace(/\s*onclick="openModal\('([^']+)'\)"/g, ' data-action="openModal" data-modal="$1"')
  .replace(/\s*onclick="closeModal\('([^']+)'\)"/g, ' data-action="closeModal"')
  .replace(/\s*onclick="closeModal\(\)"/g, ' data-action="closeModal"');

const tMatch = raw.match(/var titles=\{([\s\S]*?)\};/);
const screenTitles = {};
if (tMatch) {
  const pairs = tMatch[1].matchAll(/'([^']+)':'([^']+)'/g);
  for (const [, id, label] of pairs) {
    screenTitles[id] = label;
  }
}

const navItems = [];
const sidebarSection = raw.match(/<div class="sidebar">([\s\S]*?)<\/div>\s*<div class="main">/);
if (sidebarSection) {
  const sections = sidebarSection[1].split(/<div class="sb-section">/).slice(1);
  for (const block of sections) {
    const labelMatch = block.match(/<div class="sb-label">([^<]+)<\/div>/);
    const sectionLabel = labelMatch ? labelMatch[1].trim() : '';
    const itemRe =
      /<div class="sb-item([^"]*)"[^>]*onclick="nav\('([^']+)'\)"[^>]*><i class="([^"]+)"><\/i>\s*([^<]+)<\/div>/g;
    let m;
    while ((m = itemRe.exec(block)) !== null) {
      navItems.push({
        section: sectionLabel,
        id: m[2],
        icon: m[3],
        label: m[4].trim()
      });
    }
  }
}

let sidebarNavHtml = '';
let currentSection = '';
for (const item of navItems) {
  if (item.section !== currentSection) {
    if (currentSection) sidebarNavHtml += '</div>\n';
    sidebarNavHtml += `<div class="sb-section">\n<div class="sb-label">${item.section}</div>\n`;
    currentSection = item.section;
  }
  sidebarNavHtml += `<div class="sb-item${item.id === 's-dash' ? ' active' : ''}" data-action="nav" data-target="${item.id}"><i class="${item.icon}"></i><span>${item.label}</span></div>\n`;
}
if (currentSection) sidebarNavHtml += '</div>\n';

body = body.replace(
  /<h2 id="page-title">Dashboard<\/h2>\s*<div class="user-info">/,
  `<h2 id="page-title">Dashboard</h2>
<div class="topbar-actions">
<div class="user-info" id="${PREFIX}-topbar-user">`
);

body = body.replace(
  /<\/span>\s*<\/div>\s*<\/div>\s*<div class="content">/,
  `</span>
</div>
</div>
</div>
<div class="content">`
);

const screenTitlesJs = JSON.stringify(screenTitles, null, 2)
  .replace(/"([^"]+)":/g, "'$1':")
  .replace(/: "([^"]*)"/g, ": '$1'");

const safeSidebar = sidebarNavHtml.trim().replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const safeMain = body.trim().replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

const js = `import React, { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import './CookStewardPortal.css';

/**
 * CookStewardPortal — Cook/Steward (Catering) vessel portal.
 * Generated by scripts/generateCookStewardPortal.mjs from CrewDex_ChiefCook_Portal.html.
 */

const FONT_AWESOME_HREF =
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';

const SCREEN_TITLES = ${screenTitlesJs};

const SIDEBAR_NAV_HTML = \`${safeSidebar}\`;

const MAIN_AREA_HTML = \`${safeMain}\`;

const CookStewardPortal = ({ onSignOut, session }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(() => {
    const rank = (session && session.rank) || 'Cook/Steward';
    const name = (session && (session.crewMember || session.fullName || session.loginName)) || '';
    const portalTitle = \`Cook/Steward Portal\${name ? ' — ' + name : ''}\`;
    const initials = (() => {
      const src = name || rank;
      const parts = src.trim().split(/\\s+/).filter(Boolean);
      if (parts.length === 0) return 'CS';
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    })();
    const vessel = (session && session.vessel) || 'MV Pacific Voyager';
    return { rank, name, portalTitle, initials, vessel };
  }, [session]);

  useEffect(() => {
    const id = '${PREFIX}-fontawesome-cdn';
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

    const SCREEN_KEY = '${PREFIX}:activeScreen';
    const TABS_KEY = '${PREFIX}:activeTabs';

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
        titleEl.textContent = info;
      }

      const content = root.querySelector('.content');
      if (content) content.scrollTop = 0;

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
      const panel = card.querySelector('#' + CSS.escape(prefix + '-' + (idx + 1)));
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
      const targetPanel = root.querySelector('#' + CSS.escape(prefix + '-' + (idx + 1)));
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
      } else if (action === 'signOut') {
        if (typeof onSignOut === 'function') onSignOut();
      }
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [onSignOut]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const userInfo = root.querySelector('#${PREFIX}-topbar-user');
    if (!userInfo) return;
    const spans = userInfo.querySelectorAll('span');
    const avatar = userInfo.querySelector('.avatar');
    if (spans[0]) spans[0].textContent = sessionInfo.vessel + ' — Busan → Shanghai';
    if (avatar) avatar.textContent = sessionInfo.initials;
    if (spans[1]) {
      spans[1].textContent = sessionInfo.name
        ? \`\${sessionInfo.rank} \${sessionInfo.name}\`
        : sessionInfo.rank;
    }
  }, [sessionInfo]);

  return (
    <div
      ref={rootRef}
      className={\`${PREFIX}-shell\${isMinimized ? ' minimized' : ''}\`}
    >
      <nav className="sidebar">
        <div className="sb-header">
          {!isMinimized && (
            <div className="vessel-badge">
              <i className="fa-solid fa-utensils" aria-hidden />
              <div className="vessel-badge-text">
                <strong>{sessionInfo.vessel}</strong>
                <span className="vessel-sub">Catering Department &bull; Cook/Steward Portal</span>
              </div>
            </div>
          )}
          {isMinimized && (
            <div className="vessel-badge vessel-badge--collapsed" title={sessionInfo.vessel}>
              <i className="fa-solid fa-utensils" aria-hidden />
            </div>
          )}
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
        </div>

        <div
          className="sb-content"
          dangerouslySetInnerHTML={{ __html: SIDEBAR_NAV_HTML }}
        />

        <div className="sb-footer">
          <button
            type="button"
            className="sb-logout-btn"
            data-action="signOut"
            title="Logout"
          >
            <i className="fa-solid fa-right-from-bracket" aria-hidden />
            {!isMinimized && <span>Logout</span>}
          </button>
        </div>
      </nav>

      <div
        className="${PREFIX}-main-host"
        dangerouslySetInnerHTML={{ __html: MAIN_AREA_HTML }}
      />
    </div>
  );
};

export default CookStewardPortal;
`;

fs.writeFileSync(path.join(outDir, 'CookStewardPortal.js'), js, 'utf8');
console.log(`Generated CookStewardPortal.js and CookStewardPortal.css (${navItems.length} nav items)`);
