import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { bindCustomSelectMenuScroll } from '../../../utils/customSelectMenuScroll';
import { useNavigate } from 'react-router-dom';
import { RankScreenRoutes, useRankScreenNav } from '../../shared/rankPortalRouting';
import { BASE_PATH, DEFAULT_PAGE_ID, SCREEN_IDS } from './portals/routes';
import toast from 'react-hot-toast';
import { useTypingWarning } from '../shared/unsavedForms';
import { Anchor, ChevronLeft, ChevronRight, Cog } from 'lucide-react';
import { useAuth } from '../../../contexts/AuthContext';
import LiveInboxScreen from '../../../features/inbox/LiveInboxScreen';
import { MANAGEMENT_SCREENS } from '../../../features/management';
import PortalLogoutButton from '../../../components/PortalLogoutButton';
import PortalSidebarLogo from '../../../components/PortalSidebarLogo';
import UnifiedProfileCard from '../../../components/UnifiedProfileCard';
import { buildRankProfileInfoCards, rankProfileSubtitle } from '../../../components/buildRankProfileInfoCards';
import { api } from '../../../utils/api';
import { MODULES } from './shared/MarineSuperintendentPortalData';
import { getModuleIcon } from './shared/moduleIcons';
import ModuleContent from './components/ModuleContent';
import './MarineSuperintendentPortal.css';

const getInitials = (name) => {
  const parts = String(name || 'MS').trim().split(/\s+/).filter(Boolean);
  if (parts.length >= 2) return `${parts[0][0]}${parts[1][0]}`.toUpperCase();
  return (parts[0]?.slice(0, 2) || 'MS').toUpperCase();
};

const badgeCls = (access) => (access === 'FULL' ? 'badge-full' : 'badge-view');

const badgeLabel = (access) => (access === 'FULL' ? 'FULL' : 'VIEW');

const formatDate = (value) => {
  if (!value) return '—';
  try {
    return new Date(value).toLocaleString();
  } catch {
    return '—';
  }
};

function MarineSuperintendentPortalShell() {
  useTypingWarning();
  const { user, logout, setUser, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const { activeScreen, nav } = useRankScreenNav({
    screens: SCREEN_IDS,
    defaultScreen: DEFAULT_PAGE_ID,
    basePath: BASE_PATH,
  });
  const currentModule = activeScreen === 'profile' ? 'ms-portal' : activeScreen;
  const ManagementScreen = MANAGEMENT_SCREENS[currentModule];
  const showProfile = activeScreen === 'profile';
  const [currentTab, setCurrentTab] = useState(0);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [avatarUploading, setAvatarUploading] = useState(false);
  const [bannerUploading, setBannerUploading] = useState(false);
  const sbContentRef = useRef(null);

  const displayName =
    user?.staffName || user?.contactPerson || user?.fullName || user?.email || 'Marine Superintendent';
  const displayRole = user?.staffDesignation || user?.designation || 'Marine Superintendent';
  const initials = getInitials(displayName);
  const statusActive = user?.isActive !== false;
  const profileImageUrl = user?.profileImageUrl || '';
  const profileBannerUrl = user?.profileBannerUrl || '';

  const activeModule = useMemo(
    () => MODULES.find((module) => module.id === currentModule) || MODULES[0],
    [currentModule]
  );

  const sections = useMemo(() => {
    const grouped = [];
    let lastSec = null;
    MODULES.forEach((module) => {
      if (module.section !== lastSec) {
        grouped.push({ section: module.section, items: [] });
        lastSec = module.section;
      }
      grouped[grouped.length - 1].items.push(module);
    });
    return grouped;
  }, []);

  const handleNavigate = useCallback((moduleId) => {
    setCurrentTab(0);
    nav(moduleId);
  }, [nav]);

  const openProfile = useCallback(() => {
    nav('profile');
  }, [nav]);

  const handleModuleHome = useCallback(() => {
    handleNavigate('ms-portal');
  }, [handleNavigate]);

  const handleLogout = async () => {
    try {
      await logout();
    } catch {
      /* still leave */
    }
    navigate('/client/login?portal=technical&role=marine-superintendent', { replace: true });
  };

  const validateImageFile = (file) => {
    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Please select a valid image (JPEG, PNG, GIF or WebP)');
      return false;
    }
    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      return false;
    }
    return true;
  };

  const uploadAsset = async (endpoint, fieldName, file, successMessage, setUploading) => {
    if (!file || !validateImageFile(file)) return;
    try {
      setUploading(true);
      const formData = new FormData();
      formData.append(fieldName, file);
      const res = await api.post(endpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      const updated = res.data?.user || res.data;
      if (updated) {
        setUser?.((prev) => ({ ...(prev || {}), ...updated }));
      }
      toast.success(successMessage);
      if (typeof checkAuthStatus === 'function') await checkAuthStatus();
    } catch (err) {
      toast.error(err.response?.data?.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  const profileStats = [
    { label: 'Open NCRs', value: '7', icon: 'fa-solid fa-ban' },
    { label: 'PSC Detentions', value: '0', icon: 'fa-solid fa-ship' },
    { label: 'Vetting Pass', value: '96%', icon: 'fa-solid fa-clipboard-check' },
  ];

  const profileInfoCards = buildRankProfileInfoCards({
    user,
    displayName,
    displayRole,
    portalName: 'Marine Superintendent',
    loginRole: 'marine-superintendent',
    accessLevel: 'Technical',
    departmentDefault: 'Technical',
  });

  useEffect(() => {
    const el = sbContentRef.current;
    if (!el) return undefined;
    const active = el.querySelector('.ni.active');
    active?.scrollIntoView?.({ block: 'nearest' });
    return undefined;
  }, [currentModule]);

  useEffect(() => {
    const createdShells = [];

    const closeAllSelectMenus = () => {
      document.querySelectorAll('.om-portal-select-shell.open').forEach((shell) => {
        shell.classList.remove('open');
      });
    };

    const enhanceSelect = (select) => {
      if (!select || select.multiple || select.dataset.omSelectEnhanced === 'true') return;

      const existingShell = select.nextElementSibling;
      if (existingShell?.classList?.contains('om-portal-select-shell')) {
        existingShell.remove();
      }

      select.dataset.omSelectEnhanced = 'true';
      select.classList.add('native-select-hidden');

      const inFilterBar = !!select.closest('.filter-bar');
      const shell = document.createElement('div');
      shell.className = `om-portal-select-shell ${inFilterBar ? 'compact' : 'field'}`;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'om-portal-select-trigger';

      const triggerLabel = document.createElement('span');
      triggerLabel.className = 'om-portal-select-trigger-label';
      triggerLabel.textContent = select.options[select.selectedIndex]?.text || select.options[0]?.text || 'Select';

      const triggerIcon = document.createElement('span');
      triggerIcon.className = 'om-portal-select-trigger-icon';
      triggerIcon.textContent = '▾';

      trigger.appendChild(triggerLabel);
      trigger.appendChild(triggerIcon);
      shell.appendChild(trigger);

      const menu = document.createElement('div');
      menu.className = 'om-portal-select-menu';
      bindCustomSelectMenuScroll(menu);

      Array.from(select.options).forEach((option) => {
        const optionButton = document.createElement('button');
        optionButton.type = 'button';
        optionButton.className = `om-portal-select-option${option.selected ? ' selected' : ''}`;
        optionButton.textContent = option.text;
        optionButton.disabled = option.disabled;

        optionButton.addEventListener('click', () => {
          select.value = option.value;
          Array.from(select.options).forEach((nativeOption) => {
            nativeOption.selected = nativeOption.value === option.value;
          });
          triggerLabel.textContent = option.text;
          menu.querySelectorAll('.om-portal-select-option').forEach((item) => item.classList.remove('selected'));
          optionButton.classList.add('selected');
          shell.classList.remove('open');
          select.dispatchEvent(new Event('change', { bubbles: true }));
          select.dispatchEvent(new Event('input', { bubbles: true }));
        });

        menu.appendChild(optionButton);
      });

      shell.appendChild(menu);
      trigger.addEventListener('click', (event) => {
        event.stopPropagation();
        const isOpen = shell.classList.contains('open');
        closeAllSelectMenus();
        if (!isOpen) shell.classList.add('open');
      });

      select.insertAdjacentElement('afterend', shell);
      createdShells.push(shell);
    };

    const enhanceAll = () => {
      const scopes = [
        document.querySelector('.pe-portal-wrapper'),
        ...document.querySelectorAll('.ms-review-modal, .ms-orb-entry-modal, .ms-ncr-entry-modal, .ms-psc-entry-modal'),
      ].filter(Boolean);
      scopes.forEach((root) => {
        root.querySelectorAll('select').forEach(enhanceSelect);
      });
    };

    enhanceAll();

    let enhanceTimer = null;
    const observer = new MutationObserver(() => {
      clearTimeout(enhanceTimer);
      enhanceTimer = setTimeout(enhanceAll, 40);
    });
    observer.observe(document.body, { childList: true, subtree: true });

    const handleDocumentClick = (event) => {
      if (!event.target.closest('.om-portal-select-shell')) closeAllSelectMenus();
    };
    document.addEventListener('mousedown', handleDocumentClick);

    return () => {
      clearTimeout(enhanceTimer);
      observer.disconnect();
      document.removeEventListener('mousedown', handleDocumentClick);
      createdShells.forEach((shell) => shell.remove());
      document.querySelectorAll('.pe-portal-wrapper select.native-select-hidden').forEach((select) => {
        select.classList.remove('native-select-hidden');
        delete select.dataset.omSelectEnhanced;
      });
    };
  }, [currentModule, currentTab, showProfile]);

  return (
    <div className="pe-portal-wrapper portal-shell">
      <nav id="sb" className={sidebarCollapsed ? 'collapsed' : ''} aria-label="Marine Superintendent modules">
        <button
          type="button"
          className="sb-toggle"
          onClick={() => setSidebarCollapsed((prev) => !prev)}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!sidebarCollapsed}
        >
          {sidebarCollapsed ? <ChevronRight size={10} strokeWidth={2.2} /> : <ChevronLeft size={10} strokeWidth={2.2} />}
        </button>

        <PortalSidebarLogo
          isLightMode={false}
          portalTitle="Marine Superintendent Portal"
          collapsed={sidebarCollapsed}
        />

        <div className="sb-content" ref={sbContentRef}>
          {sections.map((section) => (
            <React.Fragment key={section.section}>
              {!sidebarCollapsed && <div className="sbl">{section.section}</div>}
              {section.items.map((module) => (
                <div
                  key={module.id}
                  role="button"
                  tabIndex={0}
                  className={`ni${module.id === currentModule && !showProfile ? ' active' : ''}`}
                  onClick={() => handleNavigate(module.id)}
                  onKeyDown={(event) => {
                    if (event.key === 'Enter' || event.key === ' ') {
                      event.preventDefault();
                      handleNavigate(module.id);
                    }
                  }}
                  title={sidebarCollapsed ? module.name : ''}
                >
                  <span className="ni-icon">{getModuleIcon(module.id)}</span>
                  <span className="ni-label">{module.name}</span>
                  {!sidebarCollapsed && (
                    <span className={`ni-badge ${badgeCls(module.access)}`}>{badgeLabel(module.access)}</span>
                  )}
                </div>
              ))}
            </React.Fragment>
          ))}
        </div>

        <div className="user-block">
          <button className="user-profile-trigger" type="button" title="Open profile" onClick={openProfile}>
            <div className="user-ava">
              {profileImageUrl ? (
                <img
                  src={profileImageUrl}
                  alt=""
                  style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
                />
              ) : (
                initials
              )}
            </div>
            {!sidebarCollapsed && (
              <div className="user-info">
                <div className="un">{displayName}</div>
                <div className="ur">
                  <Cog size={11} /> {displayRole}
                </div>
              </div>
            )}
          </button>
          <PortalLogoutButton onClick={handleLogout} />
        </div>
      </nav>

      <div id="main">
        <div id="topbar">
          <div id="pg-title">
            <Anchor size={16} style={{ color: 'var(--brand-light)' }} />
            <span>DexCentral — Marine Superintendent Portal</span>
          </div>
          <span className="topbar-badge">MARINE SUPERINTENDENT</span>
          <button
            type="button"
            className="topbar-avatar"
            title="Open profile"
            aria-label="Open profile"
            onClick={openProfile}
          >
            {profileImageUrl ? (
              <img
                src={profileImageUrl}
                alt=""
                style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }}
              />
            ) : (
              initials
            )}
          </button>
        </div>

        <div id="content">
          {showProfile ? (
            <div className="om-profile-view">
              <div className="bc">
                <a
                  href="#ms-portal"
                  onClick={(event) => {
                    event.preventDefault();
                    handleModuleHome();
                  }}
                >
                  Marine Superintendent
                </a>
                <span>›</span>
                My Profile
              </div>
              <UnifiedProfileCard
                displayName={displayName}
                roleLabel={displayRole}
                subtitle={rankProfileSubtitle('Marine Superintendent', 'Technical')}
                statusActive={statusActive}
                chips={['Technical', 'Marine Superintendent']}
                profileImageUrl={profileImageUrl}
                profileBannerUrl={profileBannerUrl}
                stats={profileStats}
                infoCards={profileInfoCards}
                avatarUploading={avatarUploading}
                bannerUploading={bannerUploading}
                onAvatarFileSelect={(file) =>
                  uploadAsset('/client/profile/avatar', 'avatar', file, 'Profile image updated', setAvatarUploading)
                }
                onBannerFileSelect={(file) =>
                  uploadAsset('/client/profile/banner', 'banner', file, 'Profile banner updated', setBannerUploading)
                }
                onPredefinedBannerSelect={async (bannerUrl) => {
                  try {
                    setBannerUploading(true);
                    await api.post('/client/profile/banner-predefined', { bannerUrl });
                    setUser?.((prev) => ({ ...(prev || {}), profileBannerUrl: bannerUrl }));
                    toast.success('Profile banner updated');
                    if (typeof checkAuthStatus === 'function') await checkAuthStatus();
                  } catch (err) {
                    toast.error(err.response?.data?.message || 'Failed to update banner');
                  } finally {
                    setBannerUploading(false);
                  }
                }}
                secondaryActionLabel="Back to Portal"
                onSecondaryAction={handleModuleHome}
              />
            </div>
          ) : currentModule === 'inbox' ? (
            <LiveInboxScreen />
          ) : ManagementScreen ? (
            <ManagementScreen />
          ) : (
            <ModuleContent
              activeModule={activeModule}
              currentModule={currentModule}
              currentTab={currentTab}
              onTabChange={setCurrentTab}
              onModuleHome={handleModuleHome}
            />
          )}
        </div>
      </div>
    </div>
  );
}

export default function MarineSuperintendentPortal() {
  return <RankScreenRoutes defaultScreen={DEFAULT_PAGE_ID} Shell={MarineSuperintendentPortalShell} />;
}
