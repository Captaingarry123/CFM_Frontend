/**
 * Generate ETOPortal.js + ETOPortal.css from CrewDex_ETO_Portal.html mockup.
 * Usage: node scripts/generateETOPortal.mjs [path-to-html]
 */
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const defaultHtml = path.resolve(
  __dirname,
  '../../.cursor/projects/c-Users-karti-OneDrive-Desktop-Crewdex/uploads/c__Users_karti_Downloads_CrewDex_ETO_Portal-L1-L1108-0.html'
);
const htmlPath = process.argv[2] || defaultHtml;
const outDir = path.resolve(__dirname, '../src/pages/vessel/crewPortals');

const raw = fs.readFileSync(htmlPath, 'utf8');

const styleMatch = raw.match(/<style>([\s\S]*?)<\/style>/);
if (!styleMatch) throw new Error('No <style> block found');
let css = styleMatch[1];

function scopeCssBlock(block) {
  return block
    .replace(/:root/g, '.eto-shell')
    .replace(/\*(\s*\{)/g, '.eto-shell *$1')
    .replace(/body(\s*\{)/g, '.eto-shell$1')
    .replace(/(^|})([^{@}]+)\{/g, (match, before, selectors) => {
      const scoped = selectors
        .split(',')
        .map((s) => {
          const t = s.trim();
          if (!t || t.startsWith('.eto-shell')) return t;
          return `.eto-shell ${t}`;
        })
        .join(', ');
      return `${before}${scoped}{`;
    });
}

css = scopeCssBlock(
  css.replace(
    /body\{[^}]+\}/,
    '.eto-shell{font-family:\'Segoe UI\',system-ui,-apple-system,sans-serif;background:var(--bg);color:var(--text);display:flex;min-height:100vh;position:fixed;inset:0;overflow:hidden;z-index:50}'
  )
);

const extraCss = `
.eto-shell .sb-header{display:none}
.eto-shell .main{overflow-y:auto;transition:margin-left .3s}
.eto-shell .eto-main-host{flex:1;min-width:0}
.eto-shell .modal-overlay{display:none !important;position:fixed !important;inset:0 !important;background:rgba(0,0,0,.5) !important;z-index:1000 !important}
.eto-shell .modal-overlay.active{display:block !important}
.eto-shell .modal{display:none}
.eto-shell .modal.active{display:block}
.eto-shell .eto-logout-btn{background:#EDE7F6;color:var(--brand);border:1px solid #D1C4E9;padding:6px 12px;border-radius:6px;font-size:12px;font-weight:600;cursor:pointer;display:inline-flex;align-items:center;gap:6px;transition:all 0.15s;margin-left:8px}
.eto-shell .eto-logout-btn:hover{background:#D1C4E9}
.eto-shell.minimized .sidebar{width:64px;min-width:64px}
.eto-shell.minimized .main{margin-left:64px}
.eto-shell.minimized .sb-content .sb-label,
.eto-shell.minimized .sb-content .sb-item span,
.eto-shell.minimized .vessel-badge,
.eto-shell.minimized .user-info{display:none}
.eto-shell.minimized .sb-content .sb-item{justify-content:center;padding:9px 10px}
.eto-shell .sidebar{display:flex;flex-direction:column;position:fixed;transition:width .3s}
.eto-shell .sb-toggle{position:absolute;top:12px;right:-12px;z-index:110;width:24px;height:24px;border-radius:50%;border:1px solid rgba(255,255,255,.3);background:var(--brand-dark);color:#fff;cursor:pointer;display:flex;align-items:center;justify-content:center;font-size:10px}
.eto-shell .sb-content{flex:1;overflow-y:auto;min-height:0}
.eto-shell .vessel-badge-wrap{padding:0 12px 8px}
.eto-shell .vessel-badge{display:flex;gap:10px;align-items:flex-start;padding:10px 12px;background:rgba(255,255,255,.1);border-radius:8px;font-size:11px;line-height:1.4}
.eto-shell .vessel-badge i{margin-top:2px;opacity:.85}
.eto-shell .user-block{margin-top:auto;padding:12px;border-top:1px solid rgba(255,255,255,.15);display:flex;align-items:center;gap:8px}
.eto-shell .user-ava{width:36px;height:36px;border-radius:50%;background:rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;flex-shrink:0}
.eto-shell .user-profile-trigger{display:flex;align-items:center;gap:8px;background:none;border:none;color:inherit;cursor:pointer;flex:1;min-width:0;text-align:left;padding:0}
.eto-shell .user-info{min-width:0}
.eto-shell .user-info .un{font-size:13px;font-weight:600;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
.eto-shell .user-info .ur{font-size:11px;opacity:.75}
.eto-shell .sb-item span{flex:1}
.eto-shell .topbar-actions{display:flex;align-items:center;gap:16px}
.eto-shell .badge-role{font-size:11px;font-weight:600;color:#fff;background:linear-gradient(135deg,var(--brand),var(--brand-light));padding:6px 14px;border-radius:999px;box-shadow:0 2px 8px rgba(69,39,160,.25)}
`;

fs.writeFileSync(
  path.join(outDir, 'ETOPortal.css'),
  `/* ETO Portal — generated from CrewDex_ETO_Portal.html */\n.eto-shell *{margin:0;padding:0;box-sizing:border-box}\n${css}\n${extraCss}`,
  'utf8'
);

let body = raw.match(/<body>([\s\S]*?)<script>/)[1];
body = body.replace(/<div class="sidebar" id="sidebar">[\s\S]*?<\/div>\s*<div class="main">/, '<div class="main">');

body = body
  .replace(/\s*onclick="nav\('([^']+)'\)"/g, ' data-action="nav" data-target="$1"')
  .replace(/\s*onclick="stab\(this,'([^']+)'\)"/g, ' data-action="stab" data-tabgroup="$1"')
  .replace(/\s*onclick="toggleSidebar\(\)"/g, ' data-action="toggleSidebar"')
  .replace(/\s*onclick="closeModal\('([^']+)'\)"/g, ' data-action="closeModal"')
  .replace(/\s*onclick="closeAllModals\(\)"/g, ' data-action="closeModal"')
  .replace(/\s*onclick="showModal\([^"]*\)"/g, '');

body = body.replace(
  /<button class="btn btn-primary" style="font-size:16px;padding:14px 32px"><i class="fa-solid fa-external-link-alt"><\/i> Launch TechDex PMS<\/button>/g,
  '<button class="btn btn-primary" style="font-size:16px;padding:14px 32px" data-action="launchPms"><i class="fa-solid fa-external-link-alt"></i> Launch TechDex PMS</button>'
);

const tMatch = raw.match(/const T=\{([\s\S]*?)\};/);
const screenTitles = {};
if (tMatch) {
  const pairs = tMatch[1].matchAll(/'([^']+)':'([^']+)'/g);
  for (const [, id, label] of pairs) {
    screenTitles[id] = label;
  }
}

const navItems = [];
const navRegex =
  /<div class="sb-item[^"]*"[^>]*data-target="([^"]+)"[^>]*><i class="([^"]+)"><\/i>\s*([^<]+)<\/div>/g;
const sidebarSection = raw.match(/<div class="sidebar" id="sidebar">([\s\S]*?)<\/div>\s*<div class="main">/);
if (sidebarSection) {
  let m;
  const sectionRe = /<div class="sb-label">([^<]+)<\/div>([\s\S]*?)(?=<div class="sb-label">|<\/div>\s*<\/div>\s*<div class="main">)/g;
  let sec;
  while ((sec = sectionRe.exec(sidebarSection[1])) !== null) {
    const sectionLabel = sec[1].trim();
    const itemsHtml = sec[2];
    const itemRe =
      /<div class="sb-item([^"]*)"[^>]*onclick="nav\('([^']+)'\)"[^>]*><i class="([^"]+)"><\/i>\s*([^<]+)<\/div>/g;
    while ((m = itemRe.exec(itemsHtml)) !== null) {
      navItems.push({
        section: sectionLabel,
        id: m[2],
        icon: m[3],
        label: m[4].trim(),
        activeClass: m[1].includes('active') ? ' active' : ''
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
  /<div class="topbar-right">/,
  `<div class="topbar-actions">
<span class="badge-role">ETO — Electro-Technical Officer</span>
<span><i class="fa-solid fa-bell" style="color:var(--text2);cursor:pointer"></i></span>
<span><i class="fa-solid fa-circle-user" style="font-size:22px;color:var(--brand);cursor:pointer"></i></span>
<button type="button" class="eto-logout-btn" data-action="signOut" title="Sign out"><i class="fa-solid fa-right-from-bracket"></i> Logout</button>
</div>
<div class="topbar-right" style="display:none">`
);

const screenTitlesJs = JSON.stringify(screenTitles, null, 2)
  .replace(/"([^"]+)":/g, "'$1':")
  .replace(/: "([^"]*)"/g, ": '$1'");

const js = `import React, { useEffect, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import './ETOPortal.css';

/**
 * ETOPortal — Electro-Technical Officer vessel portal.
 * Generated by scripts/generateETOPortal.mjs from CrewDex_ETO_Portal.html.
 */

const FONT_AWESOME_HREF =
  'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.5.1/css/all.min.css';

const SCREEN_TITLES = ${screenTitlesJs};

const SIDEBAR_NAV_HTML = \`${sidebarNavHtml.trim()}\`;

const MAIN_AREA_HTML = \`${body.trim()}\`;

const pad = (n) => String(n).padStart(2, '0');

const todayDateValue = () => {
  const d = new Date();
  return d.getFullYear() + '-' + pad(d.getMonth() + 1) + '-' + pad(d.getDate());
};

const nowDateTimeValue = () => {
  const d = new Date();
  return (
    todayDateValue() +
    'T' +
    pad(d.getHours()) +
    ':' +
    pad(d.getMinutes())
  );
};

const enhancePortalForms = (root, session) => {
  if (!root) return;
  const recordedBy =
    (session && (session.crewMember || session.fullName)) || 'ETO';
  const rank = (session && session.rank) || 'Electro-Technical Officer';
  const vessel = (session && session.vessel) || 'MV Pacific Star';

  root.querySelectorAll('[id^="eto-profile-"]').forEach((el) => {
    const key = el.id.replace('eto-profile-', '');
    if (key === 'name') el.value = recordedBy;
    else if (key === 'rank') el.value = rank;
    else if (key === 'vessel') el.value = vessel;
    else if (key === 'imo') el.value = '9876543';
  });

  const emailEl = root.querySelector('#eto-profile-email');
  if (emailEl && !emailEl.value) {
    const slug = recordedBy
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '.')
      .replace(/^\\.|\\.$/g, '')
      .trim()
      .split(/\\s+/)
      .map((p) => p[0])
      .join('');
    if (slug) emailEl.placeholder = slug + '@crewdex.com';
  }
};

const ETOPortal = ({ onSignOut, session }) => {
  const rootRef = useRef(null);
  const [isMinimized, setIsMinimized] = useState(false);
  const toggleSidebar = () => setIsMinimized((v) => !v);

  const fullName = (session && (session.crewMember || session.fullName)) || 'ETO';
  const roleLabel = (session && session.rank) || 'Electro-Technical Officer';
  const vesselName = (session && session.vessel) || 'MV Pacific Star';
  const avatarInitials = fullName
    .split(/\\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((w) => w[0].toUpperCase())
    .join('') || 'ET';

  useEffect(() => {
    const id = 'eto-fontawesome-cdn';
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

    enhancePortalForms(root, session);

    const SCREEN_KEY = 'eto:activeScreen';
    const TABS_KEY = 'eto:activeTabs';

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
      if (titleEl && info) titleEl.textContent = info;

      const main = root.querySelector('.main');
      if (main) main.scrollTop = 0;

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
      const overlay = root.querySelector('#modal-overlay');
      const modal = root.querySelector('#' + CSS.escape(id));
      if (overlay) overlay.classList.add('active');
      if (modal) modal.classList.add('active');
    };

    const closeModals = () => {
      root.querySelectorAll('.modal-overlay, .modal').forEach((el) => {
        el.classList.remove('active');
      });
    };

    closeModals();

    const handleClick = (e) => {
      const saveBtn = e.target.closest && e.target.closest('.form-actions .btn-primary');
      if (saveBtn && root.contains(saveBtn) && !saveBtn.hasAttribute('data-action')) {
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
        toast.success('Launching TechDex PMS…');
      } else if (action === 'signOut') {
        if (typeof onSignOut === 'function') onSignOut();
      }
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [onSignOut, session]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root || !session) return;
    enhancePortalForms(root, session);
    const badge = root.querySelector('.badge-role');
    if (badge && session.rank) {
      badge.textContent = 'ETO — ' + session.rank;
    }
  }, [session]);

  return (
    <div
      ref={rootRef}
      className={\`eto-shell\${isMinimized ? ' minimized' : ''}\`}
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
          portalTitle={
            fullName && fullName !== 'ETO'
              ? \`ETO Portal — \${fullName}\`
              : 'Electro-Technical Officer Portal'
          }
          collapsed={isMinimized}
        />

        <div className="vessel-badge-wrap">
          {!isMinimized && (
            <div className="vessel-badge">
              <i className="fa-solid fa-anchor" />
              <div>
                <strong>{vesselName}</strong>
                <br />
                Electrical Department &bull; ETO Portal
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
              {avatarInitials}
            </div>
            {!isMinimized && (
              <div className="user-info">
                <div className="un">{fullName}</div>
                <div className="ur">{roleLabel}</div>
              </div>
            )}
          </button>
          <PortalLogoutButton onClick={onSignOut} />
        </div>
      </nav>

      <div
        className="eto-main-host"
        dangerouslySetInnerHTML={{ __html: MAIN_AREA_HTML }}
      />
    </div>
  );
};

export default ETOPortal;
`;

fs.writeFileSync(path.join(outDir, 'ETOPortal.js'), js, 'utf8');
console.log('Generated ETOPortal.js and ETOPortal.css');
