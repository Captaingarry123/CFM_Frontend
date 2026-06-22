/**
 * Generate BosunPortal.js + BosunPortal.css from CrewDex_Bosun_Portal.html mockup.
 * Usage: node scripts/generateBosunPortal.mjs [path-to-html]
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultHtml = path.resolve(
  __dirname,
  '../../.cursor/projects/c-Users-karti-OneDrive-Desktop-Crewdex/uploads/c__Users_karti_Downloads_CrewDex_Bosun_Portal-L1-L989-0.html'
);
const htmlPath = process.argv[2] || defaultHtml;
const outDir = path.resolve(__dirname, '../src/pages/vessel/crewPortals');

const raw = fs.readFileSync(htmlPath, 'utf8');

const styleMatch = raw.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) throw new Error('No <style> block found');
let css = styleMatch[1];

function scopeCssBlock(block) {
  return block
    .replace(/:root/g, '.bosun-shell')
    .replace(/\*(\s*\{)/g, '.bosun-shell *$1')
    .replace(/body(\s*\{)/g, '.bosun-shell$1')
    .replace(/(^|})([^{@}]+)\{/g, (match, before, selectors) => {
      const scoped = selectors
        .split(',')
        .map((s) => {
          const t = s.trim();
          if (!t || t.startsWith('.bosun-shell')) return t;
          return `.bosun-shell ${t}`;
        })
        .join(', ');
      return `${before}${scoped}{`;
    });
}

css = scopeCssBlock(
  css.replace(
    /body\{[^}]+\}/,
    '.bosun-shell{font-family:\'Segoe UI\',system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text);display:flex;min-height:100vh;position:fixed;inset:0;overflow:hidden;z-index:50}'
  )
);

const extraCss = `
.bosun-shell .sb-logo{display:none}
.bosun-shell .main{margin-left:260px;overflow:hidden;transition:margin-left .3s}
.bosun-shell .bosun-main-host{flex:1;min-width:0}
.bosun-shell .modal-overlay{display:none !important;position:fixed !important;inset:0 !important;background:rgba(0,0,0,.5) !important;z-index:1000 !important}
.bosun-shell .modal-overlay.active{display:block !important}
.bosun-shell .modal{display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200}
.bosun-shell .modal.active{display:flex;align-items:center;justify-content:center}
.bosun-shell .bosun-logout-btn{background:#EFEBE9;color:var(--brand);border:1px solid #D7CCC8;padding:6px 12px;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all 0.15s;margin-left:8px}
.bosun-shell .bosun-logout-btn:hover{background:#D7CCC8}
.bosun-shell.minimized .sidebar{width:64px;min-width:64px}
.bosun-shell.minimized .main{margin-left:64px}
.bosun-shell.minimized .sb-content .sb-label,
.bosun-shell.minimized .sb-content .sb-item span,
.bosun-shell.minimized .vessel-badge,
.bosun-shell.minimized .user-info{display:none}
.bosun-shell.minimized .sb-content .sb-item{justify-content:center;padding:9px 10px}
.bosun-shell .sidebar{display:flex;flex-direction:column;position:fixed;transition:width .3s;z-index:100}
.bosun-shell .sb-toggle{position:absolute;top:12px;right:-12px;z-index:110;width:24px;height:24px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:var(--brand-dark);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:10px}
.bosun-shell .sb-content{flex:1;overflow-y:auto;min-height:0}
.bosun-shell .vessel-badge-wrap{padding:0 12px 8px}
.bosun-shell .vessel-badge{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;background:rgba(255,255,255,.1);border-radius:8px;font-size:11px;line-height:1.4}
.bosun-shell .vessel-badge i{margin-top:2px;opacity:.85}
.bosun-shell .user-block{margin-top:auto;padding:12px;border-top:1px solid rgba(255,255,255,.15);display:flex;align-items:center;gap:8px}
.bosun-shell .user-ava{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0}
.bosun-shell .user-profile-trigger{display:flex;align-items:center;gap:8px;background:none;border:none;color:inherit;cursor:pointer;flex:1;min-width:0;text-align:left;padding:0}
.bosun-shell .user-info{min-width:0}
.bosun-shell .user-info .un{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.bosun-shell .user-info .ur{font-size:11px;opacity:.75}
.bosun-shell .sb-item span{flex:1}
.bosun-shell .topbar-actions{display:flex;align-items:center;gap:16px;margin-left:auto}
.bosun-shell .topbar{display:flex;align-items:center;justify-content:space-between;gap:16px}
.bosun-shell .topbar .user-info{display:flex;align-items:center;gap:12px;font-size:13px}
`;

fs.writeFileSync(
  path.join(outDir, 'BosunPortal.css'),
  `/* Bosun Portal — generated from CrewDex_Bosun_Portal.html */\n.bosun-shell *{margin:0;padding:0;box-sizing:border-box}\n${css}\n${extraCss}`,
  'utf8'
);

let body = raw.match(/<body>([\s\S]*?)<script>/)[1];
body = body.replace(/<div class="sidebar">[\s\S]*?<\/div>\s*<div class="main">/, '<div class="main">');

body = body
  .replace(/\s*onclick="nav\('([^']+)'\)"/g, ' data-action="nav" data-target="$1"')
  .replace(/\s*onclick="stab\(this,'([^']+)'\)"/g, ' data-action="stab" data-tabgroup="$1"')
  .replace(/\s*onclick="openModal\('([^']+)'\)"/g, ' data-action="openModal" data-modal="$1"')
  .replace(/\s*onclick="closeModal\('([^']+)'\)"/g, ' data-action="closeModal"')
  .replace(/\s*onclick="closeModal\(\)"/g, ' data-action="closeModal"')
  .replace(/\s*onclick="toggleSidebar\(\)"/g, ' data-action="toggleSidebar"');

body = body.replace(
  /<button class="btn btn-primary" style="font-size:14px;padding:10px 24px"><i class="fa-solid fa-external-link"><\/i> Launch DeckDex PMS<\/button>/g,
  '<button class="btn btn-primary" style="font-size:14px;padding:10px 24px" data-action="launchPms"><i class="fa-solid fa-external-link"></i> Launch DeckDex PMS</button>'
);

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
<div class="user-info" id="bosun-topbar-user">`
);

body = body.replace(
  /<\/span>\s*<\/div>\s*<\/div>\s*<div class="content">/,
  `</span>
</div>
<button type="button" class="bosun-logout-btn" data-action="signOut" title="Sign out"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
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
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import './BosunPortal.css';

/**
 * BosunPortal — Bosun (Deck) vessel portal.
 * Generated by scripts/generateBosunPortal.mjs from CrewDex_Bosun_Portal.html.
 */

const FONT_AWESOME_HREF =
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';

const SCREEN_TITLES = ${screenTitlesJs};

const SIDEBAR_NAV_HTML = \`${safeSidebar}\`;

const MAIN_AREA_HTML = \`${safeMain}\`;

const BosunPortal = ({ onSignOut, session }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(() => {
    const rank = (session && session.rank) || 'Bosun';
    const name = (session && (session.crewMember || session.fullName || session.loginName)) || '';
    const portalTitle = \`Bosun Portal\${name ? ' — ' + name : ''}\`;
    const initials = (() => {
      const src = name || rank;
      const parts = src.trim().split(/\\s+/).filter(Boolean);
      if (parts.length === 0) return 'BS';
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    })();
    const vessel = (session && session.vessel) || 'MV Pacific Voyager';
    return { rank, name, portalTitle, initials, vessel };
  }, [session]);

  useEffect(() => {
    const id = 'bosun-fontawesome-cdn';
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

    const SCREEN_KEY = 'bosun:activeScreen';
    const TABS_KEY = 'bosun:activeTabs';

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
      } else if (action === 'toggleSidebar') {
        const sb = root.querySelector('.sidebar');
        if (sb) sb.classList.toggle('open');
      } else if (action === 'launchPms') {
        toast.success('Launching DeckDex PMS…');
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
    const userInfo = root.querySelector('#bosun-topbar-user');
    if (!userInfo) return;
    const spans = userInfo.querySelectorAll('span');
    const avatar = userInfo.querySelector('.avatar');
    if (spans[0]) spans[0].textContent = sessionInfo.vessel;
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
      className={\`bosun-shell\${isMinimized ? ' minimized' : ''}\`}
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
              <i className="fa-solid fa-anchor" />
              <div>
                <strong>{sessionInfo.vessel}</strong>
                <br />
                Deck Department &bull; Bosun Portal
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
        className="bosun-main-host"
        dangerouslySetInnerHTML={{ __html: MAIN_AREA_HTML }}
      />
    </div>
  );
};

export default BosunPortal;
`;

fs.writeFileSync(path.join(outDir, 'BosunPortal.js'), js, 'utf8');
console.log(`Generated BosunPortal.js and BosunPortal.css (${navItems.length} nav items)`);
