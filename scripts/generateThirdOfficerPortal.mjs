/**
 * Generate ThirdOfficerPortal.js + ThirdOfficerPortal.css from
 * CrewDex_3O_Portal.html mockup.
 *
 * Usage: node scripts/generateThirdOfficerPortal.mjs [path-to-html]
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultHtml = path.resolve(
  __dirname,
  '../../../.cursor/projects/c-Users-karti-OneDrive-Desktop-Crewdex/uploads/c__Users_karti_Downloads_CrewDex_3O_Portal-L1-L2047-0.html'
);
const htmlPath = process.argv[2] || defaultHtml;
const outDir = path.resolve(__dirname, '../src/pages/vessel/crewPortals');

const raw = fs.readFileSync(htmlPath, 'utf8');

const styleMatch = raw.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) throw new Error('No <style> block found');
let css = styleMatch[1];

function scopeCssBlock(block) {
  return block
    .replace(/:root/g, '.to-shell')
    .replace(/\*(\s*\{)/g, '.to-shell *$1')
    .replace(/body(\s*\{)/g, '.to-shell$1')
    .replace(/(^|})([^{@}]+)\{/g, (match, before, selectors) => {
      const scoped = selectors
        .split(',')
        .map((s) => {
          const t = s.trim();
          if (!t || t.startsWith('.to-shell')) return t;
          return `.to-shell ${t}`;
        })
        .join(', ');
      return `${before}${scoped}{`;
    });
}

css = scopeCssBlock(
  css.replace(
    /body\{[^}]+\}/,
    ".to-shell{font-family:'Segoe UI',system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text);display:flex;min-height:100vh;position:fixed;inset:0;overflow:hidden;z-index:50}"
  )
);

const extraCss = `
.to-shell .sb-hdr{display:none}
.to-shell .main{margin-left:0 !important;flex:1;min-width:0;display:flex;flex-direction:column;overflow:hidden}
.to-shell .to-main-host{flex:1;min-width:0;display:flex;flex-direction:column;overflow:hidden}
.to-shell .content{flex:1;overflow-y:auto}
.to-shell .modal-overlay{display:none !important;position:fixed !important;inset:0 !important;background:rgba(0,0,0,.5) !important;z-index:1000 !important}
.to-shell .modal-overlay.active{display:block !important}
.to-shell .modal{display:none;position:fixed;top:0;left:0;right:0;bottom:0;z-index:200}
.to-shell .modal.active{display:flex;align-items:center;justify-content:center}
.to-shell .to-logout-btn{background:#E0F2F1;color:var(--brand);border:1px solid #B2DFDB;padding:6px 12px;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all 0.15s;margin-left:8px}
.to-shell .to-logout-btn:hover{background:#B2DFDB}
.to-shell.minimized .sidebar{width:64px !important;min-width:64px}
.to-shell.minimized .sb-content .sb-label,
.to-shell.minimized .sb-content .sb-item span,
.to-shell.minimized .vessel-badge,
.to-shell.minimized .user-info{display:none}
.to-shell.minimized .sb-content .sb-item{justify-content:center;padding:10px}
.to-shell .sidebar{display:flex;flex-direction:column;position:relative !important;flex-shrink:0;transition:width .3s;height:auto !important;overflow-y:visible !important;top:auto !important;left:auto !important;bottom:auto !important}
.to-shell .sb-toggle{position:absolute;top:12px;right:-12px;z-index:110;width:24px;height:24px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:var(--brand-dark);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:10px}
.to-shell .sb-content{flex:1;overflow-y:auto;min-height:0}
.to-shell .vessel-badge-wrap{padding:0 12px 8px}
.to-shell .vessel-badge{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;background:rgba(255,255,255,.1);border-radius:8px;font-size:11px;line-height:1.4;margin:0 8px 8px}
.to-shell .vessel-badge i{margin-top:2px;opacity:.85}
.to-shell .user-block{margin-top:auto;padding:12px;border-top:1px solid rgba(255,255,255,.15);display:flex;align-items:center;gap:8px}
.to-shell .user-ava{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0}
.to-shell .user-profile-trigger{display:flex;align-items:center;gap:8px;background:none;border:none;color:inherit;cursor:pointer;flex:1;min-width:0;text-align:left;padding:0}
.to-shell .user-info{min-width:0}
.to-shell .user-info .un{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.to-shell .user-info .ur{font-size:11px;opacity:.75}
.to-shell .sb-item span{flex:1}
.to-shell .topbar-actions{display:flex;align-items:center;gap:16px}
.to-shell .topbar{display:flex;align-items:center;justify-content:space-between;gap:16px}
`;

fs.writeFileSync(
  path.join(outDir, 'ThirdOfficerPortal.css'),
  `/* Third Officer Portal — generated from CrewDex_3O_Portal.html */\n.to-shell *{margin:0;padding:0;box-sizing:border-box}\n${css}\n${extraCss}`,
  'utf8'
);

let body = raw.match(/<body[^>]*>([\s\S]*?)<script>/)[1];
body = body.replace(/<nav class="sidebar">[\s\S]*?<\/nav>\s*/, '');

body = body
  .replace(/\s*onclick="nav\('([^']+)'\)"/g, ' data-action="nav" data-target="$1"')
  .replace(/\s*onclick="stab\(this,'([^']+)'\)"/g, ' data-action="stab" data-tabgroup="$1"')
  .replace(/\s*onclick="openModal\('([^']+)'\)"/g, ' data-action="openModal" data-modal="$1"')
  .replace(
    /\s*onclick="closeModal\('([^']+)'\);openModal\('([^']+)'\)"/g,
    ' data-action="closeAndOpenModal" data-close-modal="$1" data-open-modal="$2"'
  )
  .replace(/\s*onclick="closeModal\('([^']+)'\)"/g, ' data-action="closeModal"')
  .replace(/\s*onclick="closeModal\(\)"/g, ' data-action="closeModal"')
  .replace(/\s*onclick="toggleSidebar\(\)"/g, ' data-action="toggleSidebar"');

body = body.replace(
  /<button class="btn btn-primary"><i class="fa-solid fa-external-link"><\/i> Launch TechDex PMS<\/button>/g,
  '<button class="btn btn-primary" data-action="launchPms"><i class="fa-solid fa-external-link"></i> Launch TechDex PMS</button>'
);

body = body.replace(
  /<div class="topbar-r">/,
  `<div class="topbar-actions">
<button type="button" class="to-logout-btn" data-action="signOut" title="Sign out"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
</div>
<div class="topbar-r">`
);

const tMatch = raw.match(/const titles=\{([\s\S]*?)\}/);
const screenTitles = {};
if (tMatch) {
  const pairs = tMatch[1].matchAll(/'([^']+)':'([^']+)'/g);
  for (const [, id, label] of pairs) {
    screenTitles[id] = label;
  }
}

const navItems = [];
const sidebarSection = raw.match(/<nav class="sidebar">([\s\S]*?)<\/nav>/);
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

const screenTitlesJs = JSON.stringify(screenTitles, null, 2)
  .replace(/"([^"]+)":/g, "'$1':")
  .replace(/: "([^"]*)"/g, ": '$1'");

const safeSidebar = sidebarNavHtml.trim().replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');
const safeMain = body.trim().replace(/\\/g, '\\\\').replace(/`/g, '\\`').replace(/\$\{/g, '\\${');

const js = `import React, { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import './ThirdOfficerPortal.css';

/**
 * ThirdOfficerPortal — 3rd Officer (Safety) vessel portal.
 * Generated by scripts/generateThirdOfficerPortal.mjs from CrewDex_3O_Portal.html.
 */

const FONT_AWESOME_HREF =
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';

const SCREEN_TITLES = ${screenTitlesJs};

const SIDEBAR_NAV_HTML = \`${safeSidebar}\`;

const MAIN_AREA_HTML = \`${safeMain}\`;

const ThirdOfficerPortal = ({ onSignOut, session }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const sessionInfo = useMemo(() => {
    const rank = (session && session.rank) || '3rd Officer';
    const name = (session && (session.crewMember || session.fullName || session.loginName)) || '';
    const portalTitle = \`3rd Officer Portal\${name ? ' — ' + name : ''}\`;
    const initials = (() => {
      const src = name || rank;
      const parts = src.trim().split(/\\s+/).filter(Boolean);
      if (parts.length === 0) return '3O';
      if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    })();
    const vessel = (session && session.vessel) || 'MV Pacific Star';
    return { rank, name, portalTitle, initials, vessel };
  }, [session]);

  useEffect(() => {
    const id = 'to-fontawesome-cdn';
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

    const SCREEN_KEY = 'to:activeScreen';
    const TABS_KEY = 'to:activeTabs';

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
        if (/emergency/i.test(label)) {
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
      } else if (action === 'closeAndOpenModal') {
        closeModals();
        const openId = el.getAttribute('data-open-modal');
        if (openId) openModal(openId);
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
      className={\`to-shell\${isMinimized ? ' minimized' : ''}\`}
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
              <i className="fa-solid fa-shield-halved" />
              <div>
                <strong>{sessionInfo.vessel}</strong>
                <br />
                Safety Department &bull; 3/O Portal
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
        className="to-main-host"
        dangerouslySetInnerHTML={{ __html: MAIN_AREA_HTML }}
      />
    </div>
  );
};

export default ThirdOfficerPortal;
`;

fs.writeFileSync(path.join(outDir, 'ThirdOfficerPortal.js'), js, 'utf8');
console.log(`Generated ThirdOfficerPortal.js and ThirdOfficerPortal.css (${navItems.length} nav items)`);
