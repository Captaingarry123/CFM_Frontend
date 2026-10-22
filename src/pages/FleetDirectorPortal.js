import React, { useState, useEffect, useRef, useCallback } from 'react';
import { bindCustomSelectMenuScroll } from '../utils/customSelectMenuScroll';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api, getFullApiUrl } from '../utils/api';
import { fetchFleetVesselsStats } from '../services/fleetVesselsApi';
import './FleetDirectorPortal.css';
import { CollapsibleNotice } from './DPAPortalModals';
import ComplianceReadinessScreen from '../components/compliance/ComplianceReadinessScreen';
import ManningPlanScreen from '../components/manning/ManningPlanScreen';
import ReportsAnalyticsScreen from '../components/reports/ReportsAnalyticsScreen';
import CertificatesExpiryScreen from '../components/certificates/CertificatesExpiryScreen';
import AuditActivityHistoryScreen from '../components/audit/AuditActivityHistoryScreen';
import TasksDelegationScreen from '../components/tasks/TasksDelegationScreen';
import { CmFleetVesselsDatabaseScreen } from './CmFleetVesselsDatabaseScreen';
import PortalLogoutButton from '../components/PortalLogoutButton';
import PortalSidebarLogo from '../components/PortalSidebarLogo';
import {
  fetchLiveCrewChangesForPlanning,
  computeFleetCrewChangeSummary,
  paintCrewChangeTable,
  paintLoadingTable as paintCcLoading,
  paintApprovalTable,
  wireCrewChangeTableActions,
} from '../services/crewChangeWiring';
import {
  subscribeToPortalLiveRefresh,
  subscribeToLiveRefresh,
  SUPERINTENDENTS_REFRESH_EVENTS,
  LIVE_REFRESH_DEBOUNCE_MS,
} from '../services/socket';
import { useStaffVesselLiveSync } from '../hooks/useStaffVesselLiveSync';
import { connectionLabel, useLiveVesselPositions } from '../hooks/useLiveVesselPositions';
import CrewChangeActionModal from '../components/CrewChangeActionModal';
import {
  loadCertificates,
  paintCertificatesTable,
  paintLoadingTable as paintCertLoading,
  computeCertificateStats,
} from '../services/assignmentsWiring';
import { listApprovals } from '../services/crewChangesApi';
import KpiDashboardScreen from './crewingOfficer/KpiDashboardScreen';
import StrategicKpiTable from '../components/kpi/StrategicKpiTable';
import AssignmentsContractsScreen from '../components/assignments/AssignmentsContractsScreen';
import CrewChangePlanningScreen from '../components/crewchanges/CrewChangePlanningScreen';
import { listSharedCrew, unwrapCrewList } from '../services/sharedCrewApi';
import LiveUsersHierarchySync from '../components/users/LiveUsersHierarchySync';
import LiveVesselsRegisterSync from '../components/vessels/LiveVesselsRegisterSync';
import SuperintendentsScreen from '../components/users/SuperintendentsScreen';
import BudgetCostExpensesScreen from '../components/budget/BudgetCostExpensesScreen';
import EnvironmentalMarpolScreen from '../components/environmental/EnvironmentalMarpolScreen';

const FD_SCREEN_STORAGE_KEY = 'fleet_director_active_screen';

const FD_PORTAL_SCREENS = new Set([
  'dashboard',
  'fleet-vessels',
  'vessel-overview',
  'vessel-drilldown',
  'crew-changes',
  'approvals',
  'direct-reports',
  'masters',
  'superintendents',
  'manning',
  'rotation',
  'dry-dock',
  'worldmap',
  'fleet-cost',
  'kpi',
  'cii',
  'psc',
  'safety',
  'certificates',
  'tasks-delegation',
  'reports',
  'audit-log',
  'settings',
  'profile',
]);

function readStoredFleetScreen() {
  if (typeof window === 'undefined') return 'dashboard';
  const fromHash = window.location.hash.replace(/^#/, '').trim();
  if (fromHash && FD_PORTAL_SCREENS.has(fromHash)) return fromHash;
  try {
    const saved = sessionStorage.getItem(FD_SCREEN_STORAGE_KEY);
    if (saved && FD_PORTAL_SCREENS.has(saved)) return saved;
  } catch {
    /* ignore storage errors */
  }
  return 'dashboard';
}

function persistFleetScreen(screenId) {
  if (typeof window === 'undefined' || !FD_PORTAL_SCREENS.has(screenId)) return;
  try {
    sessionStorage.setItem(FD_SCREEN_STORAGE_KEY, screenId);
  } catch {
    /* ignore storage errors */
  }
  const url = new URL(window.location.href);
  if (url.hash.replace(/^#/, '') !== screenId) {
    url.hash = screenId;
    window.history.replaceState(null, '', url.toString());
  }
}

const FleetDirectorPortal = () => {
  const { user, logout, setUser } = useAuth();
  const navigate = useNavigate();
  const [activeScreen, setActiveScreen] = useState(() => readStoredFleetScreen());
  const [activeTabs, setActiveTabs] = useState({
    'vo-tabs': 0,
    'vd-tabs': 0,
    'cc-tabs': 0,
    'ap-tabs': 0,
    'dr-tabs': 0,
    'st-tabs': 0
  });
  const [activeModal, setActiveModal] = useState(null);
  const [isLightMode, setIsLightMode] = useState(() => {
    const saved = localStorage.getItem('fleet_portal_theme');
    return saved !== null ? JSON.parse(saved) : true;
  });

  useEffect(() => {
    localStorage.setItem('fleet_portal_theme', JSON.stringify(isLightMode));
  }, [isLightMode]);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);

  const [profileImageUrl, setProfileImageUrl] = useState(user?.profileImageUrl || '');
  const [profileBannerUrl, setProfileBannerUrl] = useState(user?.profileBannerUrl || '');
  const [isBannerPickerOpen, setIsBannerPickerOpen] = useState(false);
  const [toast, setToast] = useState(null);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapStyle, setMapStyle] = useState('default');
  const [locationNames, setLocationNames] = useState({});
  const {
    locations: vesselLocations,
    loading: vesselMapLoading,
    error: vesselMapError,
    connectionState: vesselConnectionState,
    refresh: refreshVesselPositions,
  } = useLiveVesselPositions(activeScreen === 'worldmap');
  const [vesselPage, setVesselPage] = useState(1);
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedFleetVesselId, setExpandedFleetVesselId] = useState(null);
  const [phase1RefreshTick, setPhase1RefreshTick] = useState(0);
  const [liveCrewRows, setLiveCrewRows] = useState([]);
  const [approvalPendingCount, setApprovalPendingCount] = useState(0);
  const [detailCcId, setDetailCcId] = useState('');
  const [ccFleetSummary, setCcFleetSummary] = useState({
    overdueCount: 0,
    due30Count: 0,
    due30to90Count: 0,
    completedCount: 0,
    completedMtdCount: 0,
    reliefIdentifiedCount: 0,
    needsPlanningCount: 0,
  });

  const worldMapRef = useRef(null);
  const worldTileLayerRef = useRef(null);
  const worldOverlayLayerRef = useRef(null);
  const worldMarkersRef = useRef([]);
  const worldMapHasFitRef = useRef(false);
  const locationNamesRef = useRef({});
  const avatarInputRef = useRef(null);
  const bannerInputRef = useRef(null);

  const vesselsPerPage = 6;

  const normalizeLongitude = (longitude) => {
    const numericLongitude = Number(longitude);
    if (!Number.isFinite(numericLongitude)) return longitude;
    return ((((numericLongitude + 180) % 360) + 360) % 360) - 180;
  };

  const clampLatitude = (latitude) => {
    const numericLatitude = Number(latitude);
    if (!Number.isFinite(numericLatitude)) return latitude;
    return Math.max(-85, Math.min(85, numericLatitude));
  };

  const getMapStatusMeta = (rawStatus) => {
    const status = String(rawStatus || '').trim().toLowerCase();

    if (status.includes('dry')) {
      return { status: 'Dry Dock', color: 'var(--gold)' };
    }
    if (status.includes('issue') || status.includes('alert') || status.includes('critical') || status.includes('delay')) {
      return { status: 'Issue Alert', color: 'var(--danger)' };
    }
    if (status.includes('port') || status.includes('anchorage') || status.includes('berth')) {
      return { status: 'In Port', color: 'var(--accent)' };
    }

    return { status: 'Operating', color: 'var(--success)' };
  };

  useEffect(() => {
    if (user) {
      setProfileImageUrl(user.profileImageUrl || '');
      setProfileBannerUrl(user.profileBannerUrl || '');
    }
  }, [user]);

  useEffect(() => {
    locationNamesRef.current = locationNames;
  }, [locationNames]);

  const showToast = (message, type = 'success') => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // FLOW F33 — Technical Department / Dry Dock Schedule State
  const [dryDockList, setDryDockList] = useState([]);
  const [dryDockLoading, setDryDockLoading] = useState(false);
  const [dryDockSearch, setDryDockSearch] = useState('');
  const [showAddDryDockModal, setShowAddDryDockModal] = useState(false);
  const [dryDockForm, setDryDockForm] = useState({
    vesselId: '',
    description: '',
    equipment: '',
    severity: 'Medium',
  });
  const [dryDockSubmitting, setDryDockSubmitting] = useState(false);
  const [savedDefectId, setSavedDefectId] = useState('');

  const reloadDryDock = useCallback(async (searchQuery = '') => {
    try {
      setDryDockLoading(true);
      const url = searchQuery ? `/technical?search=${encodeURIComponent(searchQuery)}` : '/technical';
      const res = await api.get(url);
      if (res.data?.ok && Array.isArray(res.data?.data)) {
        setDryDockList(res.data.data);
      }
    } catch (err) {
      console.error('[FleetDirector] load dry dock error:', err);
    } finally {
      setDryDockLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeScreen === 'dry-dock') {
      reloadDryDock(dryDockSearch);
    }
  }, [activeScreen, reloadDryDock, dryDockSearch]);

  const handleSaveDryDock = async (e) => {
    if (e) e.preventDefault();
    if (!dryDockForm.vesselId) {
      showToast('vesselId is required', 'error');
      return;
    }
    if (!dryDockForm.description.trim()) {
      showToast('description is required', 'error');
      return;
    }
    try {
      setDryDockSubmitting(true);
      const res = await api.post('/technical', {
        vesselId: dryDockForm.vesselId,
        description: dryDockForm.description,
        equipment: dryDockForm.equipment,
        severity: dryDockForm.severity,
      });
      if (res.data?.ok && res.data?.data) {
        const newDefectId = res.data.data.defectId;
        setSavedDefectId(newDefectId);
        showToast(`Defect record created: ${newDefectId}`, 'success');
        closeModal();
        setDryDockForm({
          vesselId: '',
          description: '',
          equipment: '',
          severity: 'Medium',
        });
        reloadDryDock();
      }
    } catch (err) {
      console.error('Save dry dock defect error:', err);
      showToast(err.response?.data?.message || err.response?.data?.error || 'Failed to save defect', 'error');
    } finally {
      setDryDockSubmitting(false);
    }
  };

  const handleCloseDefect = async (defectId) => {
    try {
      const res = await api.post(`/technical/${defectId}/close`, {
        notes: 'Defect closed from Dry Dock Schedule',
      });
      if (res.data?.ok) {
        showToast(`Defect ${defectId} closed successfully`, 'success');
        reloadDryDock(dryDockSearch);
      }
    } catch (err) {
      showToast(err.response?.data?.message || err.response?.data?.error || 'Failed to close defect', 'error');
    }
  };

  const handleSort = (e) => {
    const th = e.currentTarget;
    const table = th.closest('table');
    if (!table) return;
    const tbody = table.querySelector('tbody');
    if (!tbody) return;
    const rows = Array.from(tbody.querySelectorAll('tr'));
    const index = Array.from(th.parentNode.children).indexOf(th);
    const order = th.getAttribute('data-order') === 'asc' ? 'desc' : 'asc';

    // Reset other headers in this table
    th.parentNode.querySelectorAll('th').forEach(h => h.removeAttribute('data-order'));
    th.setAttribute('data-order', order);

    rows.sort((a, b) => {
      let aVal = a.children[index].innerText.trim();
      let bVal = b.children[index].innerText.trim();

      // Handle percentage and currency
      const aNum = parseFloat(aVal.replace(/[^0-9.-]+/g, ""));
      const bNum = parseFloat(bVal.replace(/[^0-9.-]+/g, ""));

      if (!isNaN(aNum) && !isNaN(bNum)) {
        return order === 'asc' ? aNum - bNum : bNum - aNum;
      }

      return order === 'asc' ? aVal.localeCompare(bVal) : bVal.localeCompare(aVal);
    });

    tbody.append(...rows);
  };

  useEffect(() => {
    const tableHeaders = document.querySelectorAll('.fd-portal-wrapper thead th:not(:last-child)');
    tableHeaders.forEach(th => {
      th.addEventListener('click', handleSort);
    });
    return () => {
      tableHeaders.forEach(th => {
        th.removeEventListener('click', handleSort);
      });
    };
  }, [activeScreen, activeTabs]);

  useEffect(() => {
    const root = document.querySelector('.fd-portal-wrapper');
    if (!root) return undefined;

    const nativeSelects = Array.from(root.querySelectorAll('select.fc, select.fsel'));
    const createdShells = [];

    const closeAllSelectMenus = () => {
      root.querySelectorAll('.portal-select-shell.open').forEach((shell) => {
        shell.classList.remove('open');
      });
    };

    nativeSelects.forEach((select) => {
      select.classList.add('native-select-hidden');

      const existingShell = select.nextElementSibling;
      if (existingShell && existingShell.classList.contains('portal-select-shell')) {
        existingShell.remove();
      }

      const shell = document.createElement('div');
      shell.className = `portal-select-shell ${select.classList.contains('fsel') ? 'compact' : 'field'}`;

      const trigger = document.createElement('button');
      trigger.type = 'button';
      trigger.className = 'portal-select-trigger';

      const triggerLabel = document.createElement('span');
      triggerLabel.className = 'portal-select-trigger-label';
      triggerLabel.textContent = select.options[select.selectedIndex]?.text || select.options[0]?.text || 'Select';

      const triggerIcon = document.createElement('span');
      triggerIcon.className = 'portal-select-trigger-icon';
      triggerIcon.textContent = '▾';

      trigger.appendChild(triggerLabel);
      trigger.appendChild(triggerIcon);
      shell.appendChild(trigger);

      const menu = document.createElement('div');
      menu.className = 'portal-select-menu';
      bindCustomSelectMenuScroll(menu);

      Array.from(select.options).forEach((option) => {
        const optionButton = document.createElement('button');
        optionButton.type = 'button';
        optionButton.className = `portal-select-option ${option.selected ? 'selected' : ''}`;
        optionButton.textContent = option.text;

        optionButton.addEventListener('click', () => {
          select.value = option.value;
          Array.from(select.options).forEach((nativeOption) => {
            nativeOption.selected = nativeOption.value === option.value;
          });
          triggerLabel.textContent = option.text;
          menu.querySelectorAll('.portal-select-option').forEach((item) => item.classList.remove('selected'));
          optionButton.classList.add('selected');
          shell.classList.remove('open');
          select.dispatchEvent(new Event('change', { bubbles: true }));
          select.dispatchEvent(new Event('input', { bubbles: true }));
        });

        menu.appendChild(optionButton);
      });

      shell.appendChild(menu);
      trigger.addEventListener('click', () => {
        const isOpen = shell.classList.contains('open');
        closeAllSelectMenus();
        if (!isOpen) {
          shell.classList.add('open');
        }
      });

      select.insertAdjacentElement('afterend', shell);
      createdShells.push(shell);
    });

    const handleDocumentClick = (event) => {
      if (!event.target.closest('.portal-select-shell')) {
        closeAllSelectMenus();
      }
    };

    document.addEventListener('mousedown', handleDocumentClick);

    return () => {
      document.removeEventListener('mousedown', handleDocumentClick);
      createdShells.forEach((shell) => shell.remove());
      nativeSelects.forEach((select) => select.classList.remove('native-select-hidden'));
    };
  }, [activeScreen, activeTabs, activeModal, isLightMode]);

  useEffect(() => {
    if (window.L) {
      setMapLoaded(true);
      return undefined;
    }

    const existingScript = document.querySelector('script[src*="leaflet"]');
    if (existingScript) {
      const checkInterval = setInterval(() => {
        if (window.L) {
          clearInterval(checkInterval);
          setMapLoaded(true);
        }
      }, 100);
      return () => clearInterval(checkInterval);
    }

    const existingLink = document.querySelector('link[href*="leaflet"]');
    if (!existingLink) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css';
      document.head.appendChild(link);
    }

    const script = document.createElement('script');
    script.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js';
    script.async = true;
    script.onload = () => {
      setTimeout(() => {
        if (window.L) setMapLoaded(true);
      }, 100);
    };
    document.body.appendChild(script);

    return undefined;
  }, []);

  const getLocationName = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
        { headers: { 'User-Agent': 'DexCentral-Fleet-Director-Map' } }
      );

      if (!response.ok) return 'Unknown Location';

      const data = await response.json();
      if (!data?.address) {
        return data?.display_name?.split(',')?.[0]?.trim() || 'Unknown Location';
      }

      const address = data.address;
      return (
        address.subdistrict ||
        address.county ||
        address.city ||
        address.town ||
        address.village ||
        address.municipality ||
        data?.display_name?.split(',')?.[0]?.trim() ||
        'Unknown Location'
      );
    } catch (error) {
      return 'Unknown Location';
    }
  };

  useEffect(() => {
    if (activeScreen !== 'worldmap' || !vesselLocations.length) return undefined;
    let cancelled = false;
    const fillNames = async () => {
      const names = { ...locationNamesRef.current };
      for (let i = 0; i < vesselLocations.length; i += 1) {
        if (cancelled) return;
        const loc = vesselLocations[i];
        if (!Number.isFinite(Number(loc.latitude)) || !Number.isFinite(Number(loc.longitude))) continue;
        const locationKey = `${loc.latitude},${loc.longitude}`;
        if (!names[locationKey]) {
          names[locationKey] = await getLocationName(loc.latitude, loc.longitude);
        }
      }
      if (!cancelled) setLocationNames(names);
    };
    fillNames();
    return () => {
      cancelled = true;
    };
  }, [activeScreen, vesselLocations]);

  useEffect(() => {
    if (activeScreen !== 'worldmap') return undefined;
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        refreshVesselPositions({ silent: true });
      }
    };
    document.addEventListener('visibilitychange', handleVisibilityChange);
    return () => document.removeEventListener('visibilitychange', handleVisibilityChange);
  }, [activeScreen, refreshVesselPositions]);

  const predefinedBanners = [
    { id: 1, name: 'Crystal Coast Aerial', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80' },
    { id: 2, name: 'Deep Sea Horizon', url: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?auto=format&fit=crop&w=1600&q=80' },
    { id: 3, name: 'Tropical Island Shore', url: 'https://images.unsplash.com/photo-1506929194757-81d7017f5499?auto=format&fit=crop&w=1600&q=80' },
    { id: 4, name: 'Sunset Marine Voyage', url: 'https://images.unsplash.com/photo-1517373116369-9bdb8ccddedc?auto=format&fit=crop&w=1600&q=80' },
    { id: 5, name: 'Golden Sand Serenity', url: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1600&q=80' },
    { id: 6, name: 'Modern Cruise Liner', url: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1600&q=80' },
    { id: 7, name: 'Turquoise Bay Morning', url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1600&q=80' },
    { id: 8, name: 'Coastal Lighthouse', url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1600&q=80' },
    { id: 9, name: 'Azure Marine Reef', url: 'https://images.unsplash.com/photo-1544551763-47a0170c923f?auto=format&fit=crop&w=1600&q=80' },
    { id: 10, name: 'Luxury Yacht Deck', url: 'https://images.unsplash.com/photo-1567899378494-47b22a2ae96a?auto=format&fit=crop&w=1600&q=80' },
    { id: 11, name: 'Rocky Cliff Coast', url: 'https://images.unsplash.com/photo-1504109586057-7a2ae83d1338?auto=format&fit=crop&w=1600&q=80' },
    { id: 12, name: 'Pacific Blue Waves', url: 'https://images.unsplash.com/photo-1505118380757-91f5f5632de0?auto=format&fit=crop&w=1600&q=80' },
    { id: 13, name: 'Majestic Ship Bow', url: 'https://images.unsplash.com/photo-1494412574743-0194856f038f?auto=format&fit=crop&w=1600&q=80' },
    { id: 14, name: 'Surf Coast Sunrise', url: 'https://images.unsplash.com/photo-1502680390469-be75c86b636f?auto=format&fit=crop&w=1600&q=80' },
    { id: 15, name: 'Resort Beach View', url: 'https://images.unsplash.com/photo-1499793983690-e29da59ef1c2?auto=format&fit=crop&w=1600&q=80' },
    { id: 16, name: 'Ocean Starry Night', url: 'https://images.unsplash.com/photo-1502481851512-e9e2529bbbf9?auto=format&fit=crop&w=1600&q=80' }
  ];

  const handleAvatarUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('avatar', file);

    try {
      const resp = await api.post('/client/profile/avatar', formData);
      const data = resp.data;
      if (data.profileImageUrl) {
        setProfileImageUrl(data.profileImageUrl);
        setUser(prev => ({ ...prev, profileImageUrl: data.profileImageUrl }));
        showToast('Profile photo updated successfully!');
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Error uploading image', 'error');
    }
  };

  const handleBannerUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;

    const formData = new FormData();
    formData.append('banner', file);

    try {
      const resp = await api.post('/client/profile/banner', formData);
      const data = resp.data;
      if (data.profileBannerUrl) {
        setProfileBannerUrl(data.profileBannerUrl);
        setUser(prev => ({ ...prev, profileBannerUrl: data.profileBannerUrl }));
        showToast('Background banner updated!');
      }
    } catch (err) {
      console.error(err);
      showToast(err.response?.data?.message || 'Error uploading banner', 'error');
    }
  };

  const selectPredefinedBanner = async (url) => {
    try {
      const resp = await api.post('/client/profile/banner-predefined', { bannerUrl: url });
      if (resp.status === 200) {
        setProfileBannerUrl(url);
        setUser(prev => ({ ...prev, profileBannerUrl: url }));
        setIsBannerPickerOpen(false);
        showToast('Background theme selected!');
      }
    } catch (err) {
      console.error(err);
      showToast('Failed to update banner', 'error');
    }
  };

  const nav = (screenId) => {
    if (!FD_PORTAL_SCREENS.has(screenId)) return;
    setActiveScreen(screenId);
    persistFleetScreen(screenId);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    persistFleetScreen(activeScreen);
  }, [activeScreen]);

  const resolveDisplayName = (u) => {
    const raw = u?.staffName ?? u?.fullName ?? u?.username ?? u?.email ?? '';
    return String(raw || '').trim() || 'Marcus Sterling';
  };

  const resolveInitials = (u, displayName) => {
    const parts = String(displayName || '').trim().split(/\s+/).filter(Boolean);
    const initials = `${parts[0]?.charAt(0) || ''}${parts[1]?.charAt(0) || ''}`.toUpperCase();
    return initials || 'MS';
  };

  const displayName = resolveDisplayName(user);
  const displayInitials = resolveInitials(user, displayName);
  const vesselsList = new Array(47).fill({}); // Mock data to avoid undefined error
  const liveMapUpdatedAt = new Date().toLocaleString('en-GB', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
    timeZone: 'UTC',
    hour12: false
  }) + ' UTC';
  const rawFleetData = vesselLocations;
  const processedFleetMapData = React.useMemo(() => rawFleetData
    .map((item) => {
      const latitude = clampLatitude(item.latitude);
      const longitude = normalizeLongitude(item.longitude);
      const statusMeta = getMapStatusMeta(item.status);
      const locationKey = `${item.latitude},${item.longitude}`;

      return {
        ...item,
        name: item.vesselName || item.name || 'Vessel',
        vesselName: item.vesselName || item.name || 'Vessel',
        latitude,
        longitude,
        status: statusMeta.status,
        color: item.color || statusMeta.color,
        location: locationNames[locationKey] || item.location || 'Live position',
        route: item.route || 'Active route',
        speed: item.speed || 'Live AIS',
        eta: item.eta || 'Updating',
        crew: item.crew || '--'
      };
    })
    .filter((item) => Number.isFinite(item.latitude) && Number.isFinite(item.longitude)),
    [rawFleetData, locationNames]);

  const totalVesselPages = Math.max(1, Math.ceil(processedFleetMapData.length / vesselsPerPage));
  const paginatedVessels = React.useMemo(
    () => processedFleetMapData.slice((vesselPage - 1) * vesselsPerPage, vesselPage * vesselsPerPage),
    [processedFleetMapData, vesselPage]
  );
  const mapOperatingCount = processedFleetMapData.filter((item) => item.status === 'Operating').length;
  const mapInPortCount = processedFleetMapData.filter((item) => item.status === 'In Port').length;
  const mapIssueCount = processedFleetMapData.filter((item) => item.status === 'Issue Alert').length;
  const mapDryDockCount = processedFleetMapData.filter((item) => item.status === 'Dry Dock').length;
  const fleetVesselsList = React.useMemo(() => {
    const assigned = Array.isArray(user?.assignedVessels) ? user.assignedVessels : [];
    if (assigned.length) {
      return assigned.map((vessel, index) => ({
        id: vessel?._id || vessel?.id || `assigned-${index}`,
        name: vessel?.name || vessel?.vesselName || `Vessel #${index + 1}`
      }));
    }

    return processedFleetMapData.map((vessel, index) => ({
      id: vessel?.vesselId || vessel?.vesselName || `live-${index}`,
      name: vessel?.vesselName || vessel?.name || `Vessel #${index + 1}`
    }));
  }, [user?.assignedVessels, processedFleetMapData]);
  const fetchVesselStats = useCallback(async ({ silent = false } = {}) => {
    try {
      if (!silent) setVesselStatsLoading(true);
      const list = await fetchFleetVesselsStats(user);
      setVesselStats(list);
    } catch {
      if (!silent) showToast('Failed to load fleet vessels stats', 'error');
    } finally {
      if (!silent) setVesselStatsLoading(false);
    }
  }, [user]);

  useStaffVesselLiveSync(fetchVesselStats);

  useEffect(() => {
    if (activeScreen === 'dashboard' || activeScreen === 'fleet-vessels' || activeScreen === 'superintendents') {
      fetchVesselStats({ silent: activeScreen === 'superintendents' });
    }
  }, [activeScreen, fetchVesselStats]);

  useEffect(() => {
    const unsub = subscribeToLiveRefresh(
      SUPERINTENDENTS_REFRESH_EVENTS,
      () => {
        fetchVesselStats({ silent: true });
        superintendentsRef.current?.refresh?.();
      },
      LIVE_REFRESH_DEBOUNCE_MS,
    );
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, [fetchVesselStats]);

  useEffect(() => {
    if (activeScreen !== 'masters') return undefined;
    let cancelled = false;
    (async () => {
      try {
        const res = await listSharedCrew({ limit: 500 });
        if (!cancelled) setLiveCrewRows(unwrapCrewList(res));
      } catch (err) {
        console.error('[Fleet] Masters GET /api/crew failed', err);
        if (!cancelled) setLiveCrewRows([]);
      }
    })();
    return () => { cancelled = true; };
  }, [activeScreen]);

  useEffect(() => {
    const unsub = subscribeToPortalLiveRefresh(() => {
      setPhase1RefreshTick((t) => t + 1);
    });
    return () => {
      if (typeof unsub === 'function') unsub();
    };
  }, []);

  // Phase 1 live fetch — crew changes / certificates / approvals (tables only)
  useEffect(() => {
    let cancelled = false;

    const paint = async () => {
      try {
        const pendingRes = await listApprovals({ status: 'pending', mineOnly: 'false' });
        if (!cancelled) {
          setApprovalPendingCount((pendingRes?.data?.data || []).length);
        }
      } catch {
        if (!cancelled) setApprovalPendingCount(0);
      }

      if (activeScreen === 'crew-changes' || activeScreen === 'dashboard' || activeScreen === 'vessel-drilldown') {
        try {
          const { upcoming, history } = await fetchLiveCrewChangesForPlanning();
          if (cancelled) return;
          const summary = computeFleetCrewChangeSummary(upcoming, history);
          setCcFleetSummary({
            overdueCount: summary.overdueCount,
            due30Count: summary.due30Count,
            due30to90Count: summary.due30to90Count,
            completedCount: summary.completedCount,
            completedMtdCount: summary.completedMtdCount,
            reliefIdentifiedCount: summary.reliefIdentifiedCount,
            needsPlanningCount: summary.needsPlanningCount,
          });

          if (activeScreen === 'crew-changes') {
            const panel = document.getElementById('sc-crew-changes')?.querySelector('.tp.active')
              || document.getElementById('sc-crew-changes');
            if (!panel) return;
            paintCcLoading(panel, 'Loading crew changes…');
            const tab = activeTabs['cc-tabs'];
            const items = tab === 0
              ? summary.overdue
              : tab === 1
                ? summary.due30
                : tab === 2
                  ? summary.due30to90
                  : summary.completed;
            paintCrewChangeTable(panel, items);
          }

          if (activeScreen === 'vessel-drilldown' && activeTabs['vd-tabs'] === 2) {
            const panel = document.getElementById('sc-vessel-drilldown')?.querySelector('.tp.active');
            if (panel) {
              paintCcLoading(panel, 'Loading crew changes…');
              paintCrewChangeTable(panel, [...upcoming, ...summary.completed]);
            }
          }
        } catch (err) {
          console.error('[FleetDir] crew-changes load failed', err);
          if (activeScreen === 'crew-changes') {
            const panel = document.getElementById('sc-crew-changes')?.querySelector('.tp.active')
              || document.getElementById('sc-crew-changes');
            if (panel && !cancelled) paintCcLoading(panel, 'Failed to load crew changes.');
          }
        }
        if (activeScreen === 'crew-changes' || activeScreen === 'vessel-drilldown') return;
      }

      if (activeScreen === 'certificates') {
        return;
      }

      if (activeScreen === 'approvals') {
        const panel = document.getElementById('sc-approvals')?.querySelector('.tp.active')
          || document.getElementById('sc-approvals');
        if (!panel) return;
        paintCcLoading(panel, 'Loading approvals…');
        try {
          const tab = activeTabs['ap-tabs'];
          const statusMap = {
            0: 'pending',
            1: 'approved',
            2: 'rejected',
            3: 'pending',
            4: undefined,
          };
          const res = await listApprovals(
            tab === 4
              ? { includeHistory: true, mineOnly: 'false' }
              : {
                  status: statusMap[tab],
                  mineOnly: 'false',
                }
          );
          if (cancelled) return;
          const items = res?.data?.data || res?.data?.approvals || [];
          paintApprovalTable(panel, items, { readOnly: true });
          if (tab === 0) setApprovalPendingCount(items.length);
        } catch (err) {
          console.error('[FleetDir] approvals load failed', err);
          if (!cancelled) paintCcLoading(panel, 'Failed to load approvals.');
        }
      }
    };

    const frame = window.requestAnimationFrame(() => {
      paint();
    });
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [activeScreen, activeTabs, phase1RefreshTick]);

  // Activate View / Submit / Complete / Approve on painted crew-change & approval tables
  useEffect(() => {
    const root =
      activeScreen === 'crew-changes'
        ? document.getElementById('sc-crew-changes')
        : activeScreen === 'approvals'
          ? document.getElementById('sc-approvals')
          : activeScreen === 'vessel-drilldown'
            ? document.getElementById('sc-vessel-drilldown')
            : null;
    if (!root) return undefined;

    return wireCrewChangeTableActions(root, {
      onView: (id) => setDetailCcId(id),
      onRefresh: () => setPhase1RefreshTick((n) => n + 1),
      onApprovalRefresh: () => setPhase1RefreshTick((n) => n + 1),
    });
  }, [activeScreen, phase1RefreshTick]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const switchTab = (tabGroupId, index) => {
    setActiveTabs(prev => ({
      ...prev,
      [tabGroupId]: index
    }));
  };

  const superintendentsRef = useRef(null);
  const openModal = (modalId) => setActiveModal(modalId);
  const closeModal = () => setActiveModal(null);

  const focusOnVessel = (vessel) => {
    if (!worldMapRef.current) return;

    worldMapRef.current.setView([vessel.latitude, vessel.longitude], 5, { animate: true });
    const marker = worldMarkersRef.current.find((item) => item.options.title === vessel.vesselName || item.options.title === vessel.name);
    if (marker) marker.openPopup();
  };
  const applyWorldMapLayers = (map) => {
    if (!map || !window.L) return;

    if (worldTileLayerRef.current) worldTileLayerRef.current.remove();
    if (worldOverlayLayerRef.current) {
      worldOverlayLayerRef.current.remove();
      worldOverlayLayerRef.current = null;
    }

    worldTileLayerRef.current = mapStyle === 'satellite'
      ? window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles © Esri',
        maxZoom: 18,
        noWrap: false
      })
      : window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 18,
        noWrap: false
      });

    worldTileLayerRef.current.addTo(map);

    if (mapStyle === 'satellite') {
      worldOverlayLayerRef.current = window.L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Labels © Esri',
        maxZoom: 18,
        noWrap: false,
        pane: 'overlayPane'
      });
      worldOverlayLayerRef.current.addTo(map);
    }
  };

  const renderWorldMapMarkers = (map) => {
    if (!map || !window.L) return;

    worldMarkersRef.current.forEach((marker) => marker && marker.remove());
    worldMarkersRef.current = [];

    processedFleetMapData.forEach((loc) => {
      const isOperating = loc.status === 'Operating';
      const icon = window.L.divIcon({
        className: 'fd-world-vessel-marker',
        html: `
          <div class="fd-world-vessel-pin ${isOperating ? 'pulse' : ''}" style="color:${loc.color}; border-color:${loc.color}; box-shadow:0 0 0 5px ${loc.color}22;">
            <svg viewBox="0 0 24 24" aria-hidden="true">
              <path d="M3 17.5 12 20l9-2.5M5 15.5 12 18l7-2.5M7 4.5h10v7.2l-5 2.2-5-2.2zM12 4.5v9.4" />
            </svg>
          </div>
        `,
        iconSize: [28, 28],
        iconAnchor: [14, 14],
        popupAnchor: [0, -14]
      });

      const marker = window.L.marker([loc.latitude, loc.longitude], { icon, title: loc.vesselName }).addTo(map);
      marker.bindPopup(`
        <div style="padding:8px;min-width:210px;">
          <h3 style="margin:0 0 6px 0;font-size:15px;font-weight:700;color:#111827;">${loc.vesselName}</h3>
          <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Status:</strong> ${loc.status}</p>
          <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Location:</strong> ${loc.location}</p>
          <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Route:</strong> ${loc.route}</p>
          <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Speed:</strong> ${loc.speed}</p>
          <p style="margin:2px 0;font-size:11px;color:#6B7280;"><strong>Coordinates:</strong> ${loc.latitude?.toFixed(4)}, ${loc.longitude?.toFixed(4)}</p>
          <p style="margin:2px 0;font-size:11px;color:#6B7280;"><strong>Last Updated:</strong> ${loc.lastUpdated ? new Date(loc.lastUpdated).toLocaleString() : liveMapUpdatedAt}</p>
        </div>
      `);
      worldMarkersRef.current.push(marker);
    });

    if (processedFleetMapData.length > 0) {
      const bounds = window.L.latLngBounds(processedFleetMapData.map((loc) => [loc.latitude, loc.longitude]));
      if (!worldMapHasFitRef.current) {
        map.fitBounds(bounds, { padding: [24, 24], maxZoom: 4 });
        worldMapHasFitRef.current = true;
      }
    } else {
      worldMapHasFitRef.current = false;
      map.setView([15, 10], 2, { animate: false });
    }

    map.invalidateSize(true);
  };

  useEffect(() => {
    setVesselPage((currentPage) => Math.min(currentPage, totalVesselPages));
  }, [totalVesselPages]);

  useEffect(() => {
    if (activeScreen !== 'worldmap' || !mapLoaded || !window.L || worldMapRef.current) return;

    const mapContainer = document.getElementById('fleet-director-world-map');
    if (!mapContainer) return;

    const map = window.L.map(mapContainer, {
      center: [15, 10],
      zoom: 2,
      zoomControl: true,
      worldCopyJump: true,
      minZoom: 2,
      maxZoom: 18,
      inertia: true
    });

    worldMapRef.current = map;
    applyWorldMapLayers(map);

    const timer = setTimeout(() => {
      map.invalidateSize(true);
      renderWorldMapMarkers(map);
    }, 220);

    return () => clearTimeout(timer);
  }, [activeScreen, mapLoaded]);

  useEffect(() => {
    if (activeScreen !== 'worldmap' || !worldMapRef.current || !window.L) return;
    applyWorldMapLayers(worldMapRef.current);
    const timer = setTimeout(() => {
      worldMapRef.current?.invalidateSize(true);
    }, 120);
    return () => clearTimeout(timer);
  }, [activeScreen, mapStyle, mapLoaded]);

  useEffect(() => {
    if (activeScreen !== 'worldmap' || !worldMapRef.current || !window.L) return;
    const timer = setTimeout(() => {
      renderWorldMapMarkers(worldMapRef.current);
    }, 250);

    return () => clearTimeout(timer);
  }, [activeScreen, processedFleetMapData, liveMapUpdatedAt]);

  useEffect(() => {
    if (activeScreen !== 'worldmap' || !worldMapRef.current) return;
    const timer = setTimeout(() => {
      worldMapRef.current.invalidateSize(true);
    }, 220);
    return () => clearTimeout(timer);
  }, [activeScreen, sidebarCollapsed, mapStyle]);

  useEffect(() => () => {
    if (worldMapRef.current) {
      worldMapRef.current.remove();
      worldMapRef.current = null;
    }
    worldTileLayerRef.current = null;
    worldOverlayLayerRef.current = null;
    worldMarkersRef.current = [];
    worldMapHasFitRef.current = false;
  }, []);

  return (
    <div className={`fd-portal-wrapper portal-shell ${isLightMode ? 'light-mode' : ''}`}>
      <div id="fd-portal-modal-root" aria-hidden="true" />
      {/* ═══════ SIDEBAR — Fleet Director View ═══════ */}
      <nav id="sb" className={sidebarCollapsed ? 'collapsed' : ''}>
        <button
          type="button"
          className="sb-toggle"
          onClick={() => setSidebarCollapsed(!sidebarCollapsed)}
          title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          aria-expanded={!sidebarCollapsed}
        >
          <i className={`fa-solid ${sidebarCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`} />
        </button>

        <PortalSidebarLogo
          isLightMode={isLightMode}
          portalTitle="Fleet Director Portal"
          collapsed={sidebarCollapsed}
        />

        <div className="sb-content">
          {!sidebarCollapsed && <div className="sbl">My Portal</div>}
          <div className={`ni ${activeScreen === 'dashboard' ? 'active' : ''}`} onClick={() => nav('dashboard')} title="Fleet Dashboard">
            <i className="fa-solid fa-gauge-high"></i>
            <span className="ni-text">Fleet Dashboard</span>
          </div>
          <div className={`ni ${activeScreen === 'vessel-overview' ? 'active' : ''}`} onClick={() => nav('vessel-overview')} title="Vessel Overview">
            <i className="fa-solid fa-ship"></i>
            <span className="ni-text">Vessel Overview</span>
          </div>
          <div className={`ni ${activeScreen === 'vessel-drilldown' ? 'active' : ''}`} onClick={() => nav('vessel-drilldown')} title="Vessel Drill-Down">
            <i className="fa-solid fa-magnifying-glass-chart"></i>
            <span className="ni-text">Vessel Drill-Down</span>
          </div>
          <div className={`ni ${activeScreen === 'crew-changes' ? 'active' : ''}`} onClick={() => nav('crew-changes')} title="Crew Changes">
            <i className="fa-solid fa-people-arrows"></i>
            <span className="ni-text">Crew Changes</span>
          </div>
          <div className={`ni ${activeScreen === 'approvals' ? 'active' : ''}`} onClick={() => nav('approvals')} title="Approvals">
            <i className="fa-solid fa-stamp"></i>
            <span className="ni-text">Approvals</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">My Team</div>}
          <div className={`ni ${activeScreen === 'direct-reports' ? 'active' : ''}`} onClick={() => nav('direct-reports')} title="Direct Reports">
            <i className="fa-solid fa-sitemap"></i>
            <span className="ni-text">Direct Reports</span>
          </div>
          <div className={`ni ${activeScreen === 'masters' ? 'active' : ''}`} onClick={() => nav('masters')} title="Masters (47)">
            <i className="fa-solid fa-user-shield"></i>
            <span className="ni-text">Masters (47)</span>
          </div>
          <div className={`ni ${activeScreen === 'superintendents' ? 'active' : ''}`} onClick={() => nav('superintendents')} title="Superintendents">
            <i className="fa-solid fa-hard-hat"></i>
            <span className="ni-text">Superintendents</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">Operations</div>}
          <div className={`ni ${activeScreen === 'manning' ? 'active' : ''}`} onClick={() => nav('manning')} title="Manning Status">
            <i className="fa-solid fa-users"></i>
            <span className="ni-text">Manning Status</span>
          </div>
          <div className={`ni ${activeScreen === 'rotation' ? 'active' : ''}`} onClick={() => nav('rotation')} title="Crew Rotation Planning">
            <i className="fa-solid fa-rotate"></i>
            <span className="ni-text">Crew Rotation Planning</span>
          </div>
          <div className={`ni ${activeScreen === 'dry-dock' ? 'active' : ''}`} onClick={() => nav('dry-dock')} title="Dry Dock Schedule">
            <i className="fa-solid fa-wrench"></i>
            <span className="ni-text">Dry Dock Schedule</span>
          </div>
          <div className={`ni ${activeScreen === 'worldmap' ? 'active' : ''}`} onClick={() => nav('worldmap')} title="Fleet Map">
            <i className="fa-solid fa-earth-americas"></i>
            <span className="ni-text">Fleet Map</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">Performance</div>}
          <div className={`ni ${activeScreen === 'fleet-cost' ? 'active' : ''}`} onClick={() => nav('fleet-cost')} title="Fleet OPEX">
            <i className="fa-solid fa-chart-pie"></i>
            <span className="ni-text">Fleet OPEX</span>
          </div>
          <div className={`ni ${activeScreen === 'kpi' ? 'active' : ''}`} onClick={() => nav('kpi')} title="KPI Dashboard">
            <i className="fa-solid fa-bullseye"></i>
            <span className="ni-text">KPI Dashboard</span>
          </div>
          <div className={`ni ${activeScreen === 'cii' ? 'active' : ''}`} onClick={() => nav('cii')} title="CII / EEXI">
            <i className="fa-solid fa-leaf"></i>
            <span className="ni-text">CII / EEXI</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">Compliance & Safety</div>}
          <div className={`ni ${activeScreen === 'psc' ? 'active' : ''}`} onClick={() => nav('psc')} title="PSC Readiness">
            <i className="fa-solid fa-anchor"></i>
            <span className="ni-text">PSC Readiness</span>
          </div>
          <div className={`ni ${activeScreen === 'safety' ? 'active' : ''}`} onClick={() => nav('safety')} title="Safety & Incidents">
            <i className="fa-solid fa-helmet-safety"></i>
            <span className="ni-text">Safety & Incidents</span>
          </div>
          <div className={`ni ${activeScreen === 'certificates' ? 'active' : ''}`} onClick={() => nav('certificates')} title="Certificates">
            <i className="fa-solid fa-certificate"></i>
            <span className="ni-text">Certificates</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">Admin</div>}
          <div className={`ni ${activeScreen === 'tasks-delegation' ? 'active' : ''}`} onClick={() => nav('tasks-delegation')} title="Tasks & Delegation">
            <i className="fa-solid fa-clipboard-list"></i>
            <span className="ni-text">Tasks & Delegation</span>
          </div>
          <div className={`ni ${activeScreen === 'reports' ? 'active' : ''}`} onClick={() => nav('reports')} title="Reports">
            <i className="fa-solid fa-file-lines"></i>
            <span className="ni-text">Reports</span>
          </div>
          <div className={`ni ${activeScreen === 'audit-log' ? 'active' : ''}`} onClick={() => nav('audit-log')} title="Audit Log">
            <i className="fa-solid fa-clock-rotate-left"></i>
            <span className="ni-text">Audit Log</span>
          </div>
          <div className={`ni ${activeScreen === 'settings' ? 'active' : ''}`} onClick={() => nav('settings')} title="Settings">
            <i className="fa-solid fa-gear"></i>
            <span className="ni-text">Settings</span>
          </div>
        </div>

        <div className="user-block">
          <button className="user-profile-trigger" type="button" onClick={() => nav('profile')} title="Open profile">
            <div className="user-ava">
              {user?.profileImageUrl ? (
                <img src={user.profileImageUrl} alt="Ava" style={{ width: '100%', height: '100%', borderRadius: '50%', objectFit: 'cover' }} />
              ) : (
                displayInitials
              )}
            </div>
            {!sidebarCollapsed && (
              <div className="user-info">
                <div className="un">{displayName}</div>
                <div className="ur"><i className="fa-solid fa-compass" style={{ fontSize: '9px' }}></i> Fleet Director</div>
              </div>
            )}
          </button>
          <PortalLogoutButton onClick={handleLogout} />
        </div>
      </nav>

      {/* ═══════ MAIN ═══════ */}
      <div id="main">
        <div id="topbar">
          <div id="pg-title">
            <i className="fa-solid fa-compass ic"></i>
            <span id="pg-text">{activeScreen === 'dashboard' ? 'Fleet Dashboard' : activeScreen.replace('-', ' ').replace(/\b\w/g, l => l.toUpperCase())}</span>
          </div>
          <div className="sb2" style={{ maxWidth: '260px', flex: '0 0 260px' }}><i className="fa-solid fa-magnifying-glass"></i><input placeholder="Search vessels, crew, approvals..." /></div>
          <div className="topbar-menu-wrap">
            <button
              className={`tbtn fleet-vessels-btn ${activeScreen === 'fleet-vessels' ? 'active' : ''}`}
              onClick={() => {
                nav('fleet-vessels');
              }}
            >
              <i className="fa-solid fa-ship"></i>
              Fleet Vessels
              <span className="fleet-vessels-count">{vesselStats.length || fleetVesselsList.length}</span>
            </button>
          </div>
          <div className="fd-topbar-actions">
            <button className="tbtn blue" onClick={() => openModal('escalations')}><i className="fa-solid fa-arrow-up-right-from-square"></i> Escalate to MD <span style={{ background: 'var(--gold)', color: '#000', fontSize: '9px', padding: '1px 5px', borderRadius: '8px', marginLeft: '4px', fontWeight: 700 }}>2</span></button>
            <button className="tbtn" onClick={() => openModal('notifications')}><i className="fa-solid fa-bell"></i> <span style={{ background: 'var(--danger)', color: '#fff', fontSize: '9px', padding: '1px 5px', borderRadius: '8px', marginLeft: '2px', fontWeight: 700 }}>11</span></button>
            <select className="fsel" style={{ fontSize: '11px' }} defaultValue="Q2 2026"><option>Q2 2026</option><option>Q1 2026</option><option>Q4 2025</option></select>
            <button
              type="button"
              className="tbtn fd-theme-toggle-btn"
              onClick={() => setIsLightMode(!isLightMode)}
              title={isLightMode ? 'Switch to dark mode' : 'Switch to light mode'}
              aria-label={isLightMode ? 'Switch to dark mode' : 'Switch to light mode'}
            >
              <i className={`fa-solid ${isLightMode ? 'fa-moon' : 'fa-sun'}`} aria-hidden="true"></i>
            </button>
          </div>
        </div>

        <div id="content">

          {/* SCREEN 1: FLEET DASHBOARD */}
          <div className={`screen ${activeScreen === 'dashboard' ? 'active' : ''}`} id="sc-dashboard">
            <div className="sh"><div><h2>Fleet Dashboard</h2><div className="sub">Real-time fleet operations — 47 vessels under your command</div></div>
              <div className="sh-actions">
                <select className="fsel" defaultValue="All Vessels (47)"><option>All Vessels (47)</option><option>Bulk Carriers (18)</option><option>Tankers (12)</option><option>Containers (10)</option><option>Gas Carriers (7)</option></select>
                <button className="tbtn blue"><i className="fa-solid fa-file-export"></i> Export Fleet Report</button>
              </div>
            </div>

            <div className="row">
              <div className="sc c5" onClick={() => nav('vessel-overview')}><div className="si" style={{ background: 'rgba(26,143,227,.14)', color: 'var(--brand)' }}><i className="fa-solid fa-ship"></i></div><div className="sl">FLEET SIZE</div><div className="sv">47</div><div className="ss">43 operating · 4 dry dock</div></div>
              <div className="sc c5" onClick={() => nav('manning')}><div className="si" style={{ background: 'rgba(15,196,181,.14)', color: 'var(--accent2)' }}><i className="fa-solid fa-users"></i></div><div className="sl">TOTAL CREW</div><div className="sv">1,284</div><div className="ss">1,196 onboard · 88 on leave</div></div>
              <div className="sc c5" onClick={() => nav('manning')}><div className="si" style={{ background: 'rgba(46,204,113,.14)', color: 'var(--success)' }}><i className="fa-solid fa-chart-line"></i></div><div className="sl">MANNING LEVEL</div><div className="sv">96.4%</div><div className="ss">Target: 98% <span style={{ color: 'var(--gold)' }}>· ↓ 1.6%</span></div></div>
              <div className="sc c5" onClick={() => nav('fleet-cost')}><div className="si" style={{ background: 'rgba(244,185,66,.14)', color: 'var(--gold)' }}><i className="fa-solid fa-dollar-sign"></i></div><div className="sl">FLEET OPEX / DAY</div><div className="sv">$140K</div><div className="ss"><span style={{ color: 'var(--success)' }}>↓ 2.8%</span> vs budget</div></div>
              <div className="sc c5" onClick={() => nav('crew-changes')}><div className="si" style={{ background: 'rgba(232,69,69,.14)', color: 'var(--danger)' }}><i className="fa-solid fa-people-arrows"></i></div><div className="sl">CREW CHANGES DUE</div><div className="sv" style={{ color: 'var(--gold)' }}>{ccFleetSummary.due30Count}</div><div className="ss">Next 30 days · {ccFleetSummary.overdueCount} overdue</div></div>
            </div>

            <div className="row">
              <div className="sc c5" onClick={() => nav('cii')}><div className="si" style={{ background: 'rgba(46,204,113,.14)', color: 'var(--success)' }}><i className="fa-solid fa-leaf"></i></div><div className="sl">CII AVG RATING</div><div className="sv" style={{ color: 'var(--success)' }}>B</div><div className="ss">38 A/B · 9 C · 0 D/E</div></div>
              <div className="sc c5" onClick={() => nav('psc')}><div className="si" style={{ background: 'rgba(46,204,113,.14)', color: 'var(--success)' }}><i className="fa-solid fa-shield"></i></div><div className="sl">PSC DETENTIONS</div><div className="sv" style={{ color: 'var(--success)' }}>0</div><div className="ss">YTD zero tolerance</div></div>
              <div className="sc c5" onClick={() => nav('certificates')}><div className="si" style={{ background: 'rgba(232,69,69,.14)', color: 'var(--danger)' }}><i className="fa-solid fa-certificate"></i></div><div className="sl">CERTS EXPIRING ≤30D</div><div className="sv" style={{ color: 'var(--danger)' }}>37</div><div className="ss">7 already expired</div></div>
              <div className="sc c5" onClick={() => nav('dry-dock')}><div className="si" style={{ background: 'rgba(26,143,227,.14)', color: 'var(--brand)' }}><i className="fa-solid fa-wrench"></i></div><div className="sl">DRY DOCK</div><div className="sv">4</div><div className="ss">2 scheduled · 2 emergency</div></div>
              <div className="sc c5" onClick={() => nav('approvals')}><div className="si" style={{ background: 'rgba(244,185,66,.14)', color: 'var(--gold)' }}><i className="fa-solid fa-stamp"></i></div><div className="sl">PENDING APPROVALS</div><div className="sv" style={{ color: 'var(--gold)' }}>{approvalPendingCount}</div><div className="ss">Real-time live approvals queue</div></div>
            </div>

            <CollapsibleNotice className="al al-d"><i className="fa-solid fa-ship"></i> <strong>CRITICAL MANNING:</strong> MT Crimson Tide — 2 vacancies (C/O + Bosun) for 12 days. Below company standard. AI recommends cross-fleet transfer from MV Polar Explorer. <button className="tbtn danger" style={{ marginLeft: 'auto' }} onClick={() => openModal('approve-transfer')}>Assign Transfer</button></CollapsibleNotice>
            {ccFleetSummary.overdueCount > 0 && (
              <CollapsibleNotice className="al al-w"><i className="fa-solid fa-clock"></i> <strong>OVERDUE CREW CHANGES:</strong> {ccFleetSummary.overdueCount} crew change{ccFleetSummary.overdueCount === 1 ? '' : 's'} overdue. Review and expedite relief planning. <button className="tbtn gold" style={{ marginLeft: 'auto' }} onClick={() => nav('crew-changes')}>View All</button></CollapsibleNotice>
            )}

            <div className="row">
              <div className="card c2">
                <div className="ch"><h3><i className="fa-solid fa-chart-line" style={{ color: 'var(--brand)', marginRight: '5px' }}></i> Daily Fleet OPEX ($K)</h3><select className="fsel" defaultValue="Last 30 Days"><option>Last 30 Days</option><option>Last 90 Days</option></select></div>
                <div className="line-chart-container">
                  <svg viewBox="0 0 400 120" className="line-chart-svg">
                    <defs>
                      <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="0%" stopColor="var(--brand)" stopOpacity="0.3" />
                        <stop offset="100%" stopColor="var(--brand)" stopOpacity="0" />
                      </linearGradient>
                    </defs>
                    {/* Grid Lines */}
                    <line x1="20" y1="20" x2="380" y2="20" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="4,4" />
                    <line x1="20" y1="60" x2="380" y2="60" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="4,4" />
                    <line x1="20" y1="100" x2="380" y2="100" stroke="var(--border)" strokeWidth="0.5" strokeDasharray="4,4" />

                    {/* Area Fill */}
                    <path
                      d="M 20,60 C 45,65 55,50 70,55 C 85,60 105,45 120,48 C 135,51 155,65 170,68 C 185,71 205,58 220,62 C 235,66 255,75 270,78 C 285,81 305,55 320,58 C 335,61 355,64 370,66 L 370,110 L 20,110 Z"
                      fill="url(#chartGradient)"
                    />

                    {/* Trend Line */}
                    <path
                      d="M 20,60 C 45,65 55,50 70,55 C 85,60 105,45 120,48 C 135,51 155,65 170,68 C 185,71 205,58 220,62 C 235,66 255,75 270,78 C 285,81 305,55 320,58 C 335,61 355,64 370,66"
                      fill="none"
                      stroke="var(--brand)"
                      strokeWidth="2.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />

                    {/* Points */}
                    <circle cx="20" cy="60" r="3.5" fill="var(--brand)" stroke="var(--card)" strokeWidth="2" />
                    <circle cx="70" cy="55" r="3.5" fill="var(--brand)" stroke="var(--card)" strokeWidth="2" />
                    <circle cx="120" cy="48" r="3.5" fill="var(--brand)" stroke="var(--card)" strokeWidth="2" />
                    <circle cx="170" cy="68" r="3.5" fill="var(--brand)" stroke="var(--card)" strokeWidth="2" />
                    <circle cx="220" cy="62" r="3.5" fill="var(--brand)" stroke="var(--card)" strokeWidth="2" />
                    <circle cx="270" cy="78" r="3.5" fill="var(--brand)" stroke="var(--card)" strokeWidth="2" />
                    <circle cx="320" cy="58" r="3.5" fill="var(--brand)" stroke="var(--card)" strokeWidth="2" />
                    <circle cx="370" cy="66" r="3.5" fill="var(--brand)" stroke="var(--card)" strokeWidth="2" />
                  </svg>
                  <div className="line-chart-labels">
                    <div>$142<small>W1</small></div>
                    <div>$139<small>W2</small></div>
                    <div>$145<small>W3</small></div>
                    <div>$138<small>W4</small></div>
                    <div>$141<small>W5</small></div>
                    <div>$137<small>W6</small></div>
                    <div>$143<small>W7</small></div>
                    <div>$140<small>Now</small></div>
                  </div>
                </div>
              </div>
              <div className="card c2">
                <div className="ch"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--accent2)', marginRight: '5px' }}></i> Fleet Status</h3></div>
                <div className="donut-wrap">
                  <div className="donut" style={{ background: 'conic-gradient(var(--success) 0% 62%, var(--accent) 62% 79%, var(--gold) 79% 87%, var(--danger) 87% 91%, var(--purple) 91% 100%)' }}>
                    <div className="donut-center">47</div>
                  </div>
                  <div className="donut-legend">
                    <div className="dl"><div className="dot" style={{ background: 'var(--success)' }}></div> At Sea — 29 (62%)</div>
                    <div className="dl"><div className="dot" style={{ background: 'var(--accent)' }}></div> In Port — 8 (17%)</div>
                    <div className="dl"><div className="dot" style={{ background: 'var(--gold)' }}></div> Anchorage — 4 (8%)</div>
                    <div className="dl"><div className="dot" style={{ background: 'var(--danger)' }}></div> Dry Dock — 4 (8%)</div>
                    <div className="dl"><div className="dot" style={{ background: 'var(--purple)' }}></div> Crew Change Port — 2 (4%)</div>
                  </div>
                </div>
              </div>
            </div>

            <div className="row">
              <div className="card c2">
                <div className="ch"><h3><i className="fa-solid fa-sitemap" style={{ color: 'var(--brand)', marginRight: '5px' }}></i> Direct Reports Status</h3><button className="tbtn" onClick={() => nav('direct-reports')}>View All <i className="fa-solid fa-arrow-right"></i></button></div>
                <div className="tw"><table><thead><tr><th>Name</th><th>Role</th><th>Pending</th><th>Vessels</th><th>Status</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Julian Vance</strong></td><td>Crewing Manager</td><td><span className="b b-gold">5 items</span></td><td>All (47)</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td><strong>Nikola Horvat</strong></td><td>Superintendent — Bulk</td><td><span className="b b-blue">3 items</span></td><td>18 vessels</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td><strong>Hiroshi Nakamura</strong></td><td>Superintendent — Tanker/Gas</td><td><span className="b b-red">6 items</span></td><td>19 vessels</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td><strong>Sarah Jenkins</strong></td><td>Superintendent — Container</td><td><span className="b b-green">1 item</span></td><td>10 vessels</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td><strong>Liam Gallagher</strong></td><td>Port Captain</td><td><span className="b b-blue">2 items</span></td><td>Shanghai Hub</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td><strong>Stavros Kostas</strong></td><td>Technical Manager</td><td><span className="b b-green">0 items</span></td><td>All (47)</td><td><span className="b b-green">Active</span></td></tr>
                  </tbody></table></div>
              </div>
              <div className="card c2">
                <div className="ai-panel">
                  <div className="ai-label"><i className="fa-solid fa-robot"></i> AI FLEET INSIGHTS — April 2026</div>
                  <p><strong>Manning Alert:</strong> MT Crimson Tide below company standard for 12 days. AI identified 3 candidates from manning pool: C/O D. Kovac (94% match), Bosun R. Fernandez (91% match). Recommend immediate cross-fleet transfer.</p>
                  <p style={{ marginTop: '8px' }}><strong>Cost Optimization:</strong> Rotation planning optimizer suggests grouping crew changes for Tanker fleet — potential savings $18K/month by consolidating travel to 2 hub ports.</p>
                  <p style={{ marginTop: '8px' }}><strong>CII Warning:</strong> 3 vessels trending toward C→D rating: MT Desert Falcon, MV Equinox, MV Western Breeze. Recommend slow steaming adjustments.</p>
                </div>
              </div>
            </div>

            <div className="card">
              <div className="ch"><h3><i className="fa-solid fa-clock-rotate-left" style={{ color: 'var(--text2)', marginRight: '5px' }}></i> Recent Activity</h3></div>
              <div className="tl-item"><div className="tl-dot" style={{ background: 'rgba(232,69,69,.15)', borderColor: 'var(--danger)', color: 'var(--danger)' }}><i className="fa-solid fa-ship"></i></div><div className="tl-body"><div className="tt">MT Crimson Tide — Manning critical alert triggered</div><div className="tm">2 hours ago · Auto-escalated to MD after 24hr threshold</div></div></div>
              <div className="tl-item"><div className="tl-dot" style={{ background: 'rgba(46,204,113,.15)', borderColor: 'var(--success)', color: 'var(--success)' }}><i className="fa-solid fa-check"></i></div><div className="tl-body"><div className="tt">Approved: Crew change — MV Sea Guardian (4 crew)</div><div className="tm">5 hours ago · Shanghai port · Est. cost $8,400</div></div></div>
              <div className="tl-item"><div className="tl-dot" style={{ background: 'rgba(26,143,227,.15)', borderColor: 'var(--accent)', color: 'var(--accent)' }}><i className="fa-solid fa-rotate"></i></div><div className="tl-body"><div className="tt">Rotation plan updated for Bulk Carrier fleet — Q2 2026</div><div className="tm">1 day ago · 18 vessels · 126 crew changes planned</div></div></div>
              <div className="tl-item"><div className="tl-dot" style={{ background: 'rgba(244,185,66,.15)', borderColor: 'var(--gold)', color: 'var(--gold)' }}><i className="fa-solid fa-wrench"></i></div><div className="tl-body"><div className="tt">MV Aurora Borealis entered dry dock — crew redeployment scheduled</div><div className="tm">2 days ago · 22 crew to reassign · ETA 30 days</div></div></div>
            </div>
          </div>

          <div className={`screen ${activeScreen === 'fleet-vessels' ? 'active' : ''}`} id="sc-fleet-vessels">
            <CmFleetVesselsDatabaseScreen
              activeTabs={activeTabs}
              setActiveTabs={setActiveTabs}
              vesselStats={vesselStats}
              vesselStatsLoading={vesselStatsLoading}
              fetchVesselStats={fetchVesselStats}
              expandedVesselId={expandedFleetVesselId}
              setExpandedVesselId={setExpandedFleetVesselId}
              screenRootId="fleet-director-fleet-vessels"
              wrapClassName="fd-fleet-vessels"
            />
          </div>

          {/* SCREEN 2: VESSEL OVERVIEW */}
          <div className={`screen ${activeScreen === 'vessel-overview' ? 'active' : ''}`} id="sc-vessel-overview">
            <div className="sh"><div><h2>Vessel Overview</h2><div className="sub">All 47 vessels — status, manning, CII, cost, safety performance</div></div>
              <div className="sh-actions"><button className="tbtn blue"><i className="fa-solid fa-file-export"></i> Export</button></div>
            </div>

            <div className="tabs">
              <button className={`tb ${activeTabs['vo-tabs'] === 0 ? 'active' : ''}`} onClick={() => switchTab('vo-tabs', 0)}>All Vessels</button>
              <button className={`tb ${activeTabs['vo-tabs'] === 1 ? 'active' : ''}`} onClick={() => switchTab('vo-tabs', 1)}>By Segment</button>
              <button className={`tb ${activeTabs['vo-tabs'] === 2 ? 'active' : ''}`} onClick={() => switchTab('vo-tabs', 2)}>Vessel Cards</button>
              <button className={`tb ${activeTabs['vo-tabs'] === 3 ? 'active' : ''}`} onClick={() => switchTab('vo-tabs', 3)}>Vessel Ranking</button>
            </div>
            <div className="tab-panels" id="vo-tabs">
              <div className={`tp ${activeTabs['vo-tabs'] === 0 ? 'active' : ''}`}>
                <div className="fbar">
                  <div className="sb2" style={{ maxWidth: '260px' }}><i className="fa-solid fa-magnifying-glass"></i><input placeholder="Search vessel name..." /></div>
                  <select className="fsel" defaultValue="All Types"><option>All Types</option><option>Bulk Carriers (18)</option><option>Tankers (12)</option><option>Containers (10)</option><option>Gas Carriers (7)</option></select>
                  <select className="fsel" defaultValue="All Status"><option>All Status</option><option>At Sea</option><option>In Port</option><option>Anchorage</option><option>Dry Dock</option></select>
                  <select className="fsel" defaultValue="All CII"><option>All CII</option><option>A Rating</option><option>B Rating</option><option>C Rating</option></select>
                  <select className="fsel" defaultValue="Manning"><option>Manning</option><option>Below 95%</option><option>95-98%</option><option>Above 98%</option></select>
                </div>
                <div className="card"><div className="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Flag</th><th>Status</th><th>Position</th><th>POB</th><th>Manning</th><th>CII</th><th>Cost/Day</th><th>Master</th><th>Superintendent</th><th>Next Crew Change</th><th>Issues</th><th>Actions</th></tr></thead>
                  <tbody id="fd-vessel-overview-tbody">
                    <tr><td colSpan={14} style={{ textAlign: 'center', padding: '16px', color: 'var(--text2)' }}>Loading live vessel register…</td></tr>
                  </tbody></table></div>
                  <div style={{ textAlign: 'center', padding: '8px', color: 'var(--text2)', fontSize: '11px' }}>Live data from GET /api/vessels</div>
                </div>
              </div>
              <div className={`tp ${activeTabs['vo-tabs'] === 1 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Performance by Fleet Segment</h3></div>
                  <div className="tw"><table><thead><tr><th>Segment</th><th>Vessels</th><th>Crew</th><th>Avg Manning</th><th>Avg Cost/Day</th><th>Avg CII</th><th>Vacancies</th><th>PSC Deficiencies</th><th>Overdue Changes</th><th>Grade</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Bulk Carriers</strong></td><td>18</td><td>396</td><td>97%</td><td>$7,530</td><td>B</td><td>8</td><td>2</td><td>3</td><td><span className="b b-green">A</span></td></tr>
                      <tr><td><strong>Tankers</strong></td><td>12</td><td>324</td><td>95%</td><td>$9,860</td><td>B</td><td>14</td><td>5</td><td>3</td><td><span className="b b-gold">B</span></td></tr>
                      <tr><td><strong>Containers</strong></td><td>10</td><td>240</td><td>98%</td><td>$6,970</td><td>A</td><td>4</td><td>1</td><td>1</td><td><span className="b b-green">A+</span></td></tr>
                      <tr><td><strong>Gas Carriers</strong></td><td>7</td><td>196</td><td>99%</td><td>$10,090</td><td>A</td><td>2</td><td>0</td><td>1</td><td><span className="b b-green">A+</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['vo-tabs'] === 2 ? 'active' : ''}`}>
                <div className="fbar"><select className="fsel" defaultValue="All Types"><option>All Types</option><option>Bulk</option><option>Tanker</option><option>Container</option><option>Gas</option></select><select className="fsel" defaultValue="Sort: Name A-Z"><option>Sort: Name A-Z</option><option>Sort: Manning ↑</option><option>Sort: Cost ↓</option><option>Sort: CII ↑</option></select></div>
                <div className="row">
                  <div className="vessel-card c3"><div className="vn">MV Ocean Voyager</div><div className="vt">Bulk Carrier · Bahamas · At Sea</div><div className="vm"><span>POB <strong>22/23</strong></span><span>CII <strong style={{ color: 'var(--success)' }}>A</strong></span><span>$<strong>8,270</strong>/d</span><span>Master <strong>R. Ivanov</strong></span></div><div className="pb" style={{ marginTop: '8px' }}><div className="pf a" style={{ width: '96%' }}></div></div><div style={{ fontSize: '10px', color: 'var(--text2)', marginTop: '4px' }}>Manning: 96% · Next change: 28 Apr</div></div>
                  <div className="vessel-card c3" style={{ borderColor: 'var(--danger)' }}><div className="vn" style={{ color: 'var(--danger)' }}>MT Crimson Tide ⚠</div><div className="vt">Tanker · Panama · Anchorage (Rotterdam)</div><div className="vm"><span>POB <strong style={{ color: 'var(--danger)' }}>25/27</strong></span><span>CII <strong style={{ color: 'var(--gold)' }}>C</strong></span><span>$<strong>10,400</strong>/d</span><span>Master <strong>D. Petridis</strong></span></div><div className="pb" style={{ marginTop: '8px' }}><div className="pf r" style={{ width: '93%' }}></div></div><div style={{ fontSize: '10px', color: 'var(--danger)', marginTop: '4px' }}>CRITICAL: 2 vacancies (C/O + Bosun) — 12 days</div></div>
                  <div className="vessel-card c3"><div className="vn">MV Sea Guardian</div><div className="vt">Container · Marshall Is. · At Sea</div><div className="vm"><span>POB <strong>24/24</strong></span><span>CII <strong style={{ color: 'var(--success)' }}>A</strong></span><span>$<strong>8,830</strong>/d</span><span>Master <strong>J. Mendoza</strong></span></div><div className="pb" style={{ marginTop: '8px' }}><div className="pf g" style={{ width: '100%' }}></div></div><div style={{ fontSize: '10px', color: 'var(--success)', marginTop: '4px' }}>Manning: 100% · Top performer</div></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['vo-tabs'] === 3 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Vessel Ranking — Composite Score</h3></div>
                  <p style={{ color: 'var(--text2)', fontSize: '11px', marginBottom: '10px' }}>Ranked by: Manning 25% + Cost Efficiency 25% + Safety 25% + CII 25%</p>
                  <div className="tw"><table><thead><tr><th>#</th><th>Vessel</th><th>Type</th><th>Manning</th><th>Cost Eff.</th><th>Safety</th><th>CII</th><th>Composite</th><th>Trend</th><th>Superintendent</th></tr></thead>
                    <tbody>
                      <tr><td style={{ color: 'var(--brand)', fontWeight: 700 }}>1</td><td><strong>MV Sea Guardian</strong></td><td>Container</td><td>100</td><td>88</td><td>98</td><td>95</td><td><span className="b b-green">95.3</span></td><td>↑ +2</td><td>S. Jenkins</td></tr>
                      <tr><td style={{ color: 'var(--brand)', fontWeight: 700 }}>2</td><td><strong>MT Azure Gas</strong></td><td>Gas</td><td>100</td><td>72</td><td>96</td><td>98</td><td><span className="b b-green">91.5</span></td><td>→ 0</td><td>H. Nakamura</td></tr>
                      <tr><td>3</td><td><strong>MV Polar Explorer</strong></td><td>Reefer</td><td>100</td><td>92</td><td>94</td><td>88</td><td><span className="b b-green">93.5</span></td><td>↑ +1</td><td>N. Horvat</td></tr>
                      <tr><td style={{ color: 'var(--danger)' }}>47</td><td><strong>MT Crimson Tide</strong></td><td>Tanker</td><td>93</td><td>68</td><td>78</td><td>72</td><td><span className="b b-red">77.8</span></td><td>↓ -3</td><td>H. Nakamura</td></tr>
                    </tbody></table></div>
                </div>
              </div>
            </div>
          </div>

          {/* SCREEN 3: VESSEL DRILL-DOWN */}
          <div className={`screen ${activeScreen === 'vessel-drilldown' ? 'active' : ''}`} id="sc-vessel-drilldown">
            <div className="sh"><div><h2>Vessel Drill-Down</h2><div className="sub">Detailed crew, operations, and performance for a single vessel</div></div>
              <div className="sh-actions">
                <select className="fsel" id="drilldown-vessel" style={{ minWidth: '200px' }} defaultValue="MT Crimson Tide — Tanker"><option>MV Ocean Voyager — Bulk</option><option>MV Sea Guardian — Container</option><option>MT Crimson Tide — Tanker</option><option>MV Polar Explorer — Reefer</option><option>MT Azure Gas — Gas</option><option>MT Desert Falcon — Tanker</option><option>MV Equinox — Bulk (Dry Dock)</option></select>
                <button className="tbtn blue"><i className="fa-solid fa-sync"></i> Refresh</button>
              </div>
            </div>

            <div className="tabs">
              <button className={`tb ${activeTabs['vd-tabs'] === 0 ? 'active' : ''}`} onClick={() => switchTab('vd-tabs', 0)}>Vessel Info</button>
              <button className={`tb ${activeTabs['vd-tabs'] === 1 ? 'active' : ''}`} onClick={() => switchTab('vd-tabs', 1)}>Crew List</button>
              <button className={`tb ${activeTabs['vd-tabs'] === 2 ? 'active' : ''}`} onClick={() => switchTab('vd-tabs', 2)}>Crew Changes</button>
              <button className={`tb ${activeTabs['vd-tabs'] === 3 ? 'active' : ''}`} onClick={() => switchTab('vd-tabs', 3)}>Certificates</button>
              <button className={`tb ${activeTabs['vd-tabs'] === 4 ? 'active' : ''}`} onClick={() => switchTab('vd-tabs', 4)}>Costs</button>
              <button className={`tb ${activeTabs['vd-tabs'] === 5 ? 'active' : ''}`} onClick={() => switchTab('vd-tabs', 5)}>Safety</button>
            </div>
            <div className="tab-panels" id="vd-tabs">
              <div className={`tp ${activeTabs['vd-tabs'] === 0 ? 'active' : ''}`}>
                <div className="row">
                  <div className="sc c4"><div className="sl">VESSEL</div><div className="sv" style={{ fontSize: '18px' }}>MT Crimson Tide</div><div className="ss">Tanker · Panama Flag · IMO 9876543</div></div>
                  <div className="sc c4"><div className="sl">MANNING</div><div className="sv" style={{ color: 'var(--danger)' }}>25/27</div><div className="ss">93% — Below company standard</div><div className="pb"><div className="pf r" style={{ width: '93%' }}></div></div></div>
                  <div className="sc c4"><div className="sl">CII RATING</div><div className="sv" style={{ color: 'var(--gold)' }}>C</div><div className="ss">Trending D — action needed</div></div>
                  <div className="sc c4"><div className="sl">CREW COST / DAY</div><div className="sv">$10,400</div><div className="ss"><span style={{ color: 'var(--danger)' }}>+22%</span> vs fleet avg</div></div>
                </div>
                <div className="row">
                  <div className="card c2">
                    <div className="ch"><h3>Vessel Details</h3></div>
                    <div className="fg">
                      <div className="fgroup"><label>Master</label><input className="fc" value="Capt. Mario Rossi" readOnly /></div>
                      <div className="fgroup"><label>Superintendent</label><input className="fc" value="Hiroshi Nakamura" readOnly /></div>
                      <div className="fgroup"><label>Class</label><input className="fc" value="DNV GL" readOnly /></div>
                      <div className="fgroup"><label>DWT</label><input className="fc" value="74,500 MT" readOnly /></div>
                      <div className="fgroup"><label>Built</label><input className="fc" value="2018 — Hyundai Heavy Industries" readOnly /></div>
                      <div className="fgroup"><label>Last PSC</label><input className="fc" value="15 Feb 2026 — 3 deficiencies" readOnly /></div>
                      <div className="fgroup"><label>Next Dry Dock</label><input className="fc" value="Sep 2027 (scheduled)" readOnly /></div>
                      <div className="fgroup"><label>Current Position</label><input className="fc" value="Rotterdam Anchorage (25.12°N, 56.36°E)" readOnly /></div>
                    </div>
                  </div>
                  <div className="card c2">
                    <div className="ch"><h3>Open Issues (5)</h3></div>
                    <CollapsibleNotice className="al al-d"><i className="fa-solid fa-user-xmark"></i> <strong>C/O vacancy</strong> — 12 days. Relief: D. Kovac (94% match) pending approval</CollapsibleNotice>
                    <CollapsibleNotice className="al al-d"><i className="fa-solid fa-user-xmark"></i> <strong>Bosun vacancy</strong> — 12 days. Relief: R. Fernandez (91% match) pending approval</CollapsibleNotice>
                    <CollapsibleNotice className="al al-w"><i className="fa-solid fa-certificate"></i> <strong>3 NCRs open</strong> — ISM audit findings from Feb 2026</CollapsibleNotice>
                    <CollapsibleNotice className="al al-w"><i className="fa-solid fa-leaf"></i> <strong>CII trending C→D</strong> — Recommend slow steaming order</CollapsibleNotice>
                    <CollapsibleNotice className="al al-i"><i className="fa-solid fa-dollar-sign"></i> <strong>OT costs elevated</strong> — +22% due to vacancies. Will normalize with relief crew</CollapsibleNotice>
                  </div>
                </div>
              </div>
              <div className={`tp ${activeTabs['vd-tabs'] === 1 ? 'active' : ''}`}>
                <div className="fbar"><select className="fsel" defaultValue="All Departments"><option>All Departments</option><option>Deck</option><option>Engine</option><option>Catering</option></select><select className="fsel" defaultValue="All Status"><option>All Status</option><option>Onboard</option><option>Due Relief</option><option>Vacant</option></select></div>
                <div className="card"><div className="tw"><table><thead><tr><th>Rank</th><th>Name</th><th>Nationality</th><th>Joined</th><th>Contract End</th><th>Months Onboard</th><th>Cert Status</th><th>Status</th><th>Actions</th></tr></thead>
                  <tbody>
                    <tr><td><strong>Master</strong></td><td>Capt. M. Rossi</td><td>Greece</td><td>15 Oct 2025</td><td>15 Jul 2026</td><td>6</td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Onboard</span></td><td><button className="tbtn">Profile</button></td></tr>
                    <tr style={{ background: 'rgba(232,69,69,.05)' }}><td><strong>C/O</strong></td><td><em style={{ color: 'var(--danger)' }}>— VACANT —</em></td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td><span className="b b-red">Vacant 12d</span></td><td><button className="tbtn success" onClick={() => openModal('approve-transfer')}>Assign</button></td></tr>
                    <tr><td><strong>2/O</strong></td><td>C. Bautista</td><td>Philippines</td><td>02 Jan 2026</td><td>02 Oct 2026</td><td>3.5</td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Onboard</span></td><td><button className="tbtn">Profile</button></td></tr>
                    <tr><td><strong>3/O</strong></td><td>R. Sharma</td><td>India</td><td>18 Nov 2025</td><td>18 Aug 2026</td><td>5</td><td><span className="b b-gold">Expiring 45d</span></td><td><span className="b b-green">Onboard</span></td><td><button className="tbtn">Profile</button></td></tr>
                    <tr><td><strong>C/E</strong></td><td>I. Petrov</td><td>Ukraine</td><td>20 Sep 2025</td><td>20 Jun 2026</td><td>7</td><td><span class="b b-green">Valid</span></td><td><span className="b b-gold">Due Relief</span></td><td><button className="tbtn gold" onClick={() => openModal('crew-change')}>Plan Relief</button></td></tr>
                    <tr style={{ background: 'rgba(232,69,69,.05)' }}><td><strong>Bosun</strong></td><td><em style={{ color: 'var(--danger)' }}>— VACANT —</em></td><td>—</td><td>—</td><td>—</td><td>—</td><td>—</td><td><span className="b b-red">Vacant 12d</span></td><td><button className="tbtn success" onClick={() => openModal('approve-transfer')}>Assign</button></td></tr>
                    <tr><td><strong>AB 1</strong></td><td>M. Cruz</td><td>Philippines</td><td>10 Dec 2025</td><td>10 Sep 2026</td><td>4</td><td><span className="b b-green">Valid</span></td><td><span className="b b-green">Onboard</span></td><td><button className="tbtn">Profile</button></td></tr>
                  </tbody></table></div>
                  <div style={{ textAlign: 'center', padding: '8px', color: 'var(--text2)', fontSize: '11px' }}>Showing 7 of 25 crew · <a href="#" style={{ color: 'var(--brand)' }} onClick={(e) => e.preventDefault()}>View All →</a></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['vd-tabs'] === 2 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Planned Crew Changes — MT Crimson Tide</h3><button className="tbtn success" onClick={() => openModal('crew-change')}><i className="fa-solid fa-plus"></i> Plan New Change</button></div>
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Rank</th><th>Off-signer</th><th>On-signer</th><th>Port</th><th>Date</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody></tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['vd-tabs'] === 3 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Certificate Status — MT Crimson Tide</h3></div>
                  <div className="tw"><table><thead><tr><th>Crew Member</th><th>Rank</th><th>Certificate</th><th>Issue Date</th><th>Expiry</th><th>Days Left</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td>R. Sharma</td><td>3/O</td><td>STCW COC</td><td>18 May 2021</td><td>18 May 2026</td><td style={{ color: 'var(--gold)' }}>26</td><td><span className="b b-gold">Expiring</span></td><td><button className="tbtn gold">Schedule Renewal</button></td></tr>
                      <tr><td>R. Sharma</td><td>3/O</td><td>ECDIS Type-Specific</td><td>10 Jan 2021</td><td>10 Jan 2026</td><td style={{ color: 'var(--danger)' }}>Expired</td><td><span className="b b-red">Expired</span></td><td><button className="tbtn danger">Urgent Renewal</button></td></tr>
                      <tr><td>C. Bautista</td><td>2/O</td><td>GMDSS GOC</td><td>02 Aug 2021</td><td>02 Aug 2026</td><td>102</td><td><span className="b b-green">Valid</span></td><td>—</td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['vd-tabs'] === 4 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Crew Cost Breakdown — MT Crimson Tide (Q1 2026)</h3></div>
                  <div className="tw"><table><thead><tr><th>Category</th><th>Q1 Budget</th><th>Q1 Actual</th><th>Variance</th><th>Reason</th></tr></thead>
                    <tbody>
                      <tr><td>Wages & Allotments</td><td>$208K</td><td>$224K</td><td style={{ color: 'var(--danger)' }}>+$16K</td><td>OT from vacancies</td></tr>
                      <tr><td>Travel & Crew Change</td><td>$28K</td><td>$32K</td><td style={{ color: 'var(--danger)' }}>+$4K</td><td>Emergency relief attempts</td></tr>
                      <tr><td>Victualling</td><td>$18K</td><td>$19K</td><td style={{ color: 'var(--danger)' }}>+$1K</td><td>Food cost inflation</td></tr>
                      <tr style={{ background: 'var(--card2)', fontWeight: 700 }}><td><strong>Total</strong></td><td><strong>$284K</strong></td><td><strong>$312K</strong></td><td style={{ color: 'var(--danger)' }}><strong>+$28K (+10%)</strong></td><td></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['vd-tabs'] === 5 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Safety Record — MT Crimson Tide</h3></div>
                  <div className="row" style={{ marginBottom: '14px' }}>
                    <div className="sc c3"><div className="sl">LTIF</div><div className="sv">0.45</div><div className="ss">Fleet avg: 0.32</div></div>
                    <div className="sc c3"><div className="sl">INCIDENTS (YTD)</div><div className="sv">2</div><div className="ss">1 slip/trip · 1 near miss</div></div>
                    <div className="sc c3"><div className="sl">PSC DEFICIENCIES</div><div className="sv" style={{ color: 'var(--gold)' }}>3</div><div className="ss">Last inspection: 15 Feb 2026</div></div>
                  </div>
                  <div className="tw"><table><thead><tr><th>Date</th><th>Type</th><th>Description</th><th>Severity</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>12 Apr 2026</td><td>Slip/Trip</td><td>AB slipped on wet deck — minor ankle sprain</td><td><span className="b b-gold">Medium</span></td><td><span className="b b-green">Closed</span></td></tr>
                      <tr><td>28 Feb 2026</td><td>Near Miss</td><td>Mooring line parted during operations</td><td><span className="b b-blue">Low</span></td><td><span className="b b-green">Closed</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
            </div>
          </div>

          {/* SCREEN 4: CREW CHANGES */}
          <div className={`screen ${activeScreen === 'crew-changes' ? 'active' : ''}`} id="sc-crew-changes">
            <CrewChangePlanningScreen
              preset="fleet"
              canWrite={false}
              defaultSection="records"
              title="Crew Changes"
              subtitle={`Fleet-wide crew change planning — ${ccFleetSummary.due30Count} due in next 30 days, ${ccFleetSummary.overdueCount} overdue (view only).`}
            />
          </div>

          {/* SCREEN 5: APPROVALS CENTER */}
          <div className={`screen ${activeScreen === 'approvals' ? 'active' : ''}`} id="sc-approvals">
            <div className="sh"><div><h2>Approvals</h2><div className="sub">Items requiring Fleet Director authorization — budget ≤$10K, crew changes, transfers, operational</div></div>
              <div className="sh-actions"><span className="b b-blue">{approvalPendingCount} Pending</span></div>
            </div>
            <div className="tabs">
              <button className={`tb ${activeTabs['ap-tabs'] === 0 ? 'active' : ''}`} onClick={() => switchTab('ap-tabs', 0)}>Pending ({approvalPendingCount})</button>
              <button className={`tb ${activeTabs['ap-tabs'] === 1 ? 'active' : ''}`} onClick={() => switchTab('ap-tabs', 1)}>Approved</button>
              <button className={`tb ${activeTabs['ap-tabs'] === 2 ? 'active' : ''}`} onClick={() => switchTab('ap-tabs', 2)}>Rejected</button>
              <button className={`tb ${activeTabs['ap-tabs'] === 3 ? 'active' : ''}`} onClick={() => switchTab('ap-tabs', 3)}>Escalated to MD</button>
              <button className={`tb ${activeTabs['ap-tabs'] === 4 ? 'active' : ''}`} onClick={() => switchTab('ap-tabs', 4)}>History</button>
            </div>
            <div className="tab-panels" id="ap-tabs">
              <div className={`tp ${activeTabs['ap-tabs'] === 0 ? 'active' : ''}`}>
                <div className="fbar">
                  <select className="fsel" defaultValue="All Types"><option>All Types</option><option>Crew Change</option><option>Budget (≤$10K)</option><option>Transfer</option><option>Operational</option></select>
                  <select className="fsel" defaultValue="All Priority"><option>All Priority</option><option>Critical</option><option>High</option><option>Normal</option></select>
                  <select className="fsel" defaultValue="Submitted By"><option>Submitted By</option><option>Crewing Manager</option><option>Superintendent</option><option>Port Captain</option><option>Master</option></select>
                </div>
                <div className="card"><div className="tw"><table><thead><tr><th>ID</th><th>Type</th><th>Subject</th><th>Amount</th><th>Submitted By</th><th>Date</th><th>SLA</th><th>Actions</th></tr></thead>
                  <tbody>
                    <tr><td colSpan={8} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>Loading approvals…</td></tr>
                  </tbody></table></div></div>
              </div>
              <div className={`tp ${activeTabs['ap-tabs'] === 1 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Recently Approved by Fleet Director</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Subject</th><th>Amount</th><th>Approved</th><th>Executed By</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>Loading approvals…</td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['ap-tabs'] === 2 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Rejected Approvals</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Type</th><th>Subject</th><th>Amount</th><th>Submitted By</th><th>Rejected</th><th>Rejected By</th><th>Reason</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td colSpan={9} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>Loading approvals…</td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['ap-tabs'] === 3 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Escalated to MD (Above $10K or Policy)</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Subject</th><th>Amount</th><th>Escalated</th><th>Reason</th><th>MD Status</th></tr></thead>
                    <tbody>
                      <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>Loading approvals…</td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['ap-tabs'] === 4 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Approval History</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Type</th><th>Subject</th><th>Submitted By</th><th>Date</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td colSpan={6} style={{ textAlign: 'center', padding: 16, color: 'var(--text2)' }}>Loading approvals…</td></tr>
                    </tbody></table></div>
                </div>
              </div>
            </div>
          </div>

          {/* SCREEN 6: DIRECT REPORTS */}
          <div className={`screen ${activeScreen === 'direct-reports' ? 'active' : ''}`} id="sc-direct-reports">
            <div className="sh"><div><h2>Direct Reports</h2><div className="sub">Your team — Crewing Manager, Superintendents, Port Captains, Technical Manager, Vetting Coordinator</div></div></div>
            <div className="tabs">
              <button className={`tb ${activeTabs['dr-tabs'] === 0 ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 0)}>Overview</button>
              <button className={`tb ${activeTabs['dr-tabs'] === 1 ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 1)}>Crewing Manager</button>
              <button className={`tb ${activeTabs['dr-tabs'] === 2 ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 2)}>Superintendents</button>
              <button className={`tb ${activeTabs['dr-tabs'] === 3 ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 3)}>Port Captains</button>
              <button className={`tb ${activeTabs['dr-tabs'] === 4 ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 4)}>Hierarchy</button>
            </div>
            <div className="tab-panels" id="dr-tabs">
              <div className={`tp ${activeTabs['dr-tabs'] === 0 ? 'active' : ''}`}>
                <div className="row">
                  <div className="card c3" style={{ borderLeft: '3px solid var(--brand)' }}>
                    <h3 style={{ marginBottom: '10px' }}><i className="fa-solid fa-users-gear" style={{ color: 'var(--brand)' }}></i> Julian Vance — Crewing Manager</h3>
                    <div style={{ fontSize: '11px', color: 'var(--text2)', marginBottom: '8px' }}>Crew operations for all 47 vessels. Manning pool, rotation, contracts.</div>
                    <div className="tw"><table><tbody>
                      <tr><td style={{ color: 'var(--text2)', width: '130px' }}>Pending Actions</td><td><span className="b b-gold">5 items</span></td></tr>
                      <tr><td style={{ color: 'var(--text2)' }}>Manning Level</td><td>96.4% (target 98%)</td></tr>
                      <tr><td style={{ color: 'var(--text2)' }}>Overdue Changes</td><td><span style={{ color: 'var(--danger)' }}>8</span></td></tr>
                      <tr><td style={{ color: 'var(--text2)' }}>KPI Score (Q1)</td><td><span className="b b-gold">84/100</span></td></tr>
                    </tbody></table></div>
                  </div>
                  <div className="card c3" style={{ borderLeft: '3px solid var(--accent2)' }}>
                    <h3 style={{ marginBottom: '10px' }}><i className="fa-solid fa-hard-hat" style={{ color: 'var(--accent2)' }}></i> Superintendents (3)</h3>
                    <div style={{ fontSize: '11px', color: 'var(--text2)', marginBottom: '8px' }}>Vessel group oversight — technical, crew, operational matters.</div>
                    <div className="tw"><table><tbody>
                      <tr><td style={{ color: 'var(--text2)', width: '130px' }}>N. Horvat — Bulk</td><td>18 vessels · <span className="b b-green">3 items</span></td></tr>
                      <tr><td style={{ color: 'var(--text2)' }}>H. Nakamura — Tanker/Gas</td><td>19 vessels · <span className="b b-red">6 items</span></td></tr>
                      <tr><td style={{ color: 'var(--text2)' }}>S. Jenkins — Container</td><td>10 vessels · <span className="b b-green">1 item</span></td></tr>
                    </tbody></table></div>
                  </div>
                  <div className="card c3" style={{ borderLeft: '3px solid var(--gold)' }}>
                    <h3 style={{ marginBottom: '10px' }}><i className="fa-solid fa-anchor" style={{ color: 'var(--gold)' }}></i> Other Direct Reports</h3>
                    <div style={{ fontSize: '11px', color: 'var(--text2)', marginBottom: '8px' }}>Port operations, technical, and vetting.</div>
                    <div className="tw"><table><tbody>
                      <tr><td style={{ color: 'var(--text2)', width: '130px' }}>M. O'Brien — Port Capt</td><td>Shanghai Hub · <span className="b b-blue">2 items</span></td></tr>
                      <tr><td style={{ color: 'var(--text2)' }}>S. Kostas — Tech Mgr</td><td>All vessels · <span className="b b-green">0 items</span></td></tr>
                      <tr><td style={{ color: 'var(--text2)' }}>Wei Chen — Vetting Coord</td><td>SIRE/CDI · <span className="b b-blue">4 inspections</span></td></tr>
                    </tbody></table></div>
                  </div>
                </div>
              </div>
              <div className={`tp ${activeTabs['dr-tabs'] === 1 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Julian Vance — Crewing Manager — Performance</h3></div>
                  <div className="tw"><table><thead><tr><th>Metric</th><th>Target</th><th>Actual</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>Fleet Manning Level</td><td>98%</td><td>96.4%</td><td><span className="b b-gold">Below</span></td></tr>
                      <tr><td>On-time Crew Changes</td><td>95%</td><td>89%</td><td><span className="b b-red">Below</span></td></tr>
                      <tr><td>Manning Pool Size</td><td>200</td><td>186</td><td><span className="b b-gold">Below</span></td></tr>
                      <tr><td>Contract Processing Time</td><td>5 days</td><td>4.2 days</td><td><span className="b b-green">Above</span></td></tr>
                      <tr><td>Overdue Crew Changes</td><td>0</td><td>8</td><td><span className="b b-red">Action Needed</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['dr-tabs'] === 2 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Superintendent Performance Matrix</h3></div>
                  <div className="tw"><table><thead><tr><th>Superintendent</th><th>Segment</th><th>Vessels</th><th>Avg Manning</th><th>Overdue Changes</th><th>PSC Deficiencies</th><th>NCRs Open</th><th>KPI Score</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Nikola Horvat</strong></td><td>Bulk</td><td>18</td><td>97%</td><td>3</td><td>2</td><td>1</td><td><span className="b b-green">91/100</span></td></tr>
                      <tr><td><strong>Hiroshi Nakamura</strong></td><td>Tanker/Gas</td><td>19</td><td>96%</td><td>3</td><td>5</td><td>4</td><td><span className="b b-gold">78/100</span></td></tr>
                      <tr><td><strong>Sarah Jenkins</strong></td><td>Container</td><td>10</td><td>98%</td><td>1</td><td>1</td><td>0</td><td><span className="b b-green">95/100</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['dr-tabs'] === 3 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Port Captains</h3></div>
                  <div className="tw"><table><thead><tr><th>Name</th><th>Hub Port</th><th>Vessels Handled (Q1)</th><th>Crew Changes (Q1)</th><th>Avg Change Time</th><th>Issues</th><th>KPI</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Liam Gallagher</strong></td><td>Shanghai</td><td>18</td><td>42</td><td>6.2 hrs</td><td>1 visa delay</td><td><span className="b b-green">92/100</span></td></tr>
                      <tr><td><strong>Ahmed Khalil</strong></td><td>Rotterdam/Antwerp</td><td>14</td><td>28</td><td>8.1 hrs</td><td>2 port delays</td><td><span className="b b-gold">85/100</span></td></tr>
                      <tr><td><strong>Carlos Vega</strong></td><td>Rotterdam/Bremerhaven</td><td>12</td><td>24</td><td>5.8 hrs</td><td>—</td><td><span className="b b-green">94/100</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['dr-tabs'] === 4 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Fleet Director Hierarchy</h3></div>
                  <div className="hierarchy-flow">
                    <div className="h-node" style={{ background: 'rgba(244,185,66,.15)', border: '1px solid var(--gold)', color: 'var(--gold)' }}><i className="fa-solid fa-crown"></i> Managing Director (MD)<small>Alistair Reed — Strategic approvals &gt;$10K</small></div>
                    <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                    <div className="h-node" style={{ background: 'linear-gradient(135deg,var(--brand),#1270b8)', color: '#fff' }}><i className="fa-solid fa-compass"></i> Fleet Director (You)<small>Marcus Sterling — 47 vessels, ≤$10K approvals</small></div>
                    <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                    <div className="h-row">
                      <div className="h-node" style={{ background: 'rgba(26,143,227,.12)', border: '1px solid var(--brand)', color: 'var(--text)' }}><i className="fa-solid fa-users-gear"></i> Crewing Manager<small>J. Vance — Manning & rotation</small></div>
                      <div className="h-node" style={{ background: 'rgba(15,196,181,.12)', border: '1px solid var(--accent2)', color: 'var(--text)' }}><i className="fa-solid fa-hard-hat"></i> Superintendents (3)<small>Vessel group oversight</small></div>
                      <div className="h-node" style={{ background: 'rgba(244,185,66,.12)', border: '1px solid var(--gold)', color: 'var(--text)' }}><i className="fa-solid fa-anchor"></i> Port Captains (3)<small>Hub port operations</small></div>
                    </div>
                    <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                    <div className="h-row">
                      <div className="h-node" style={{ background: 'rgba(152,175,199,.08)', border: '1px solid var(--border)', color: 'var(--text2)', fontSize: '11px' }}><i className="fa-solid fa-wrench"></i> Technical Manager<small>S. Kostas</small></div>
                      <div className="h-node" style={{ background: 'rgba(152,175,199,.08)', border: '1px solid var(--border)', color: 'var(--text2)', fontSize: '11px' }}><i className="fa-solid fa-clipboard-check"></i> Vetting Coordinator<small>Wei Chen — SIRE/CDI</small></div>
                    </div>
                    <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                    <div className="h-row">
                      <div className="h-node" style={{ background: 'rgba(152,175,199,.05)', border: '1px solid var(--border)', color: 'var(--text2)', fontSize: '11px' }}>47 Masters (vessel level)</div>
                      <div className="h-node" style={{ background: 'rgba(152,175,199,.05)', border: '1px solid var(--border)', color: 'var(--text2)', fontSize: '11px' }}>HODs → Officers → Ratings</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* SCREEN 7: MASTERS */}
          <div className={`screen ${activeScreen === 'masters' ? 'active' : ''}`} id="sc-masters">
            <div className="sh"><div><h2>Masters — All 47 Vessels</h2><div class="sub">Master performance, contracts, PSC record, and vessel assignment</div></div></div>
            <div className="fbar"><div className="sb2" style={{ maxWidth: '260px' }}><i className="fa-solid fa-magnifying-glass"></i><input placeholder="Search master name..." /></div><select className="fsel" defaultValue="All Segments"><option>All Segments</option><option>Bulk</option><option>Tanker</option><option>Container</option><option>Gas</option></select><select className="fsel" defaultValue="All Status"><option>All Status</option><option>Active Onboard</option><option>Due Relief</option><option>On Leave</option></select></div>
            <div className="card"><div className="tw"><table><thead><tr><th>Crew Code</th><th>Name</th><th>Rank</th><th>Nationality</th><th>Vessel</th><th>Status</th></tr></thead>
              <tbody>
                {liveCrewRows.length ? liveCrewRows.map((c) => (
                  <tr key={c._id || c.crewCode}>
                    <td style={{ fontWeight: 600 }}>{c.crewCode || '—'}</td>
                    <td><strong>{c.fullName || `${c.firstName || ''} ${c.lastName || ''}`.trim()}</strong></td>
                    <td>{c.rank || '—'}</td>
                    <td>{c.nationality || '—'}</td>
                    <td>{c.vessel || c.currentVessel?.name || '—'}</td>
                    <td><span className="b b-green">{c.operationalStatus || c.status || '—'}</span></td>
                  </tr>
                )) : (
                  <tr><td colSpan="6" style={{ textAlign: 'center', padding: '16px', color: 'var(--text2)' }}>No shared crew records</td></tr>
                )}
              </tbody></table></div>
              <div style={{ textAlign: 'center', padding: '8px', color: 'var(--text2)', fontSize: '11px' }}>Showing {liveCrewRows.length} crew from GET /api/crew</div>
            </div>
          </div>

          {/* SCREEN 8: SUPERINTENDENTS */}
          <div className={`screen ${activeScreen === 'superintendents' ? 'active' : ''}`} id="sc-superintendents">
            <SuperintendentsScreen
              ref={superintendentsRef}
              active={activeScreen === 'superintendents'}
              user={user}
            />
          </div>

          {/* SCREEN 9: MANNING STATUS */}
          <div className={`screen ${activeScreen === 'manning' ? 'active' : ''}`} id="sc-manning">
            <div className="sh"><div><h2>Manning Status</h2><div className="sub">Manning scale, assignments, and vessel crew levels (read-only)</div></div></div>
            {activeScreen === 'manning' ? (
              <ManningPlanScreen embedded canWrite={false} initialSection="status" title="Manning Status" />
            ) : null}
          </div>

          {/* SCREEN 10: ROTATION PLANNING */}
          <div className={`screen ${activeScreen === 'rotation' ? 'active' : ''}`} id="sc-rotation">
            <AssignmentsContractsScreen
              preset="rotation"
              canWrite={false}
              defaultSection="rotation"
              screenRootId="sc-rotation"
            />
          </div>

          {/* SCREEN 11: DRY DOCK SCHEDULE */}
          <div className={`screen ${activeScreen === 'dry-dock' ? 'active' : ''}`} id="sc-dry-dock">
            <div className="sh" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', flexWrap: 'wrap', gap: '10px' }}>
              <div>
                <h2>Dry Dock Schedule</h2>
                <div className="sub">Vessels in/scheduled for dry dock — crew redeployment planning & technical defects</div>
              </div>
              <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                <input
                  type="text"
                  className="fc"
                  id="search-drydock-record"
                  style={{ width: '220px', padding: '6px 12px', fontSize: '12px' }}
                  placeholder="Search New Record..."
                  value={dryDockSearch}
                  onChange={(e) => {
                    setDryDockSearch(e.target.value);
                  }}
                />
                <button
                  type="button"
                  className="tbtn pri"
                  id="btn-add-drydock"
                  onClick={() => openModal('add-dry-dock')}
                >
                  <i className="fa-solid fa-plus" /> Add / New
                </button>
                <button
                  type="button"
                  className="tbtn"
                  onClick={() => reloadDryDock(dryDockSearch)}
                  title="Refresh list"
                >
                  <i className={`fa-solid fa-arrows-rotate ${dryDockLoading ? 'fa-spin' : ''}`} />
                </button>
              </div>
            </div>

            {savedDefectId && (
              <div style={{ marginBottom: '12px', padding: '8px 12px', borderRadius: '6px', background: 'rgba(244, 185, 66, 0.12)', border: '1px solid rgba(244, 185, 66, 0.3)', color: 'var(--gold)', fontSize: '12px', display: 'flex', alignItems: 'center', gap: '8px' }}>
                <i className="fa-solid fa-circle-check" />
                <span>Last created record ID: <strong>{savedDefectId}</strong>. Use the search bar above to filter.</span>
              </div>
            )}

            <div className="card">
              <div className="ch" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <h3>Current & Upcoming Dry Docks & Defects</h3>
                <span style={{ fontSize: '12px', color: 'var(--text2)' }}>Live from /api/technical</span>
              </div>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Record ID</th>
                      <th>Vessel</th>
                      <th>Equipment</th>
                      <th>Severity</th>
                      <th>Description</th>
                      <th>Status</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dryDockLoading ? (
                      <tr>
                        <td colSpan="7" style={{ textAlign: 'center', padding: '24px', color: 'var(--text2)' }}>
                          <i className="fa-solid fa-arrows-rotate fa-spin" style={{ marginRight: '6px' }} />
                          Loading dry dock & defect records from /api/technical...
                        </td>
                      </tr>
                    ) : dryDockList.length === 0 ? (
                      <tr>
                        <td colSpan="7" style={{ textAlign: 'center', padding: '24px', color: 'var(--text2)' }}>
                          No records found. Click <strong>Add / New</strong> to add a defect or dry dock schedule item.
                        </td>
                      </tr>
                    ) : (
                      dryDockList
                        .filter((d) => {
                          if (!dryDockSearch.trim()) return true;
                          const q = dryDockSearch.toLowerCase();
                          return (
                            (d.defectId && d.defectId.toLowerCase().includes(q)) ||
                            (d.description && d.description.toLowerCase().includes(q)) ||
                            (d.equipment && d.equipment.toLowerCase().includes(q)) ||
                            (d.vesselName && d.vesselName.toLowerCase().includes(q)) ||
                            (d.vessel?.name && d.vessel.name.toLowerCase().includes(q))
                          );
                        })
                        .map((d) => (
                          <tr key={d.defectId || d._id}>
                            <td>
                              <strong style={{ color: 'var(--gold)', fontFamily: 'monospace' }}>
                                {d.defectId}
                              </strong>
                            </td>
                            <td>
                              <strong>{d.vessel?.name || d.vesselName || '—'}</strong>
                            </td>
                            <td>{d.equipment || 'General System'}</td>
                            <td>
                              <span
                                className={`b ${
                                  d.severity === 'Critical' || d.severity === 'High'
                                    ? 'b-red'
                                    : d.severity === 'Medium'
                                    ? 'b-gold'
                                    : 'b-blue'
                                }`}
                              >
                                {d.severity || 'Medium'}
                              </span>
                            </td>
                            <td style={{ maxWidth: '320px' }}>{d.description}</td>
                            <td>
                              <span
                                className={`b ${
                                  d.status === 'closed' || d.status === 'completed'
                                    ? 'b-green'
                                    : d.status === 'open'
                                    ? 'b-gold'
                                    : 'b-blue'
                                }`}
                              >
                                {d.status === 'open' ? 'open' : d.status === 'closed' ? 'closed' : d.status}
                              </span>
                            </td>
                            <td>
                              {d.status !== 'closed' ? (
                                <button
                                  type="button"
                                  className="tbtn"
                                  style={{ fontSize: '11px', padding: '4px 8px' }}
                                  onClick={() => handleCloseDefect(d.defectId || d._id)}
                                >
                                  Close
                                </button>
                              ) : (
                                <span style={{ color: 'var(--success)', fontSize: '11px', fontWeight: 600 }}>
                                  ✓ Closed
                                </span>
                              )}
                            </td>
                          </tr>
                        ))
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>

          {/* SCREEN 12: WORLD MAP */}
          <div className={`screen ${activeScreen === 'worldmap' ? 'active' : ''}`} id="sc-worldmap">
            <div className="sh"><div><h2>Fleet Map</h2><div className="sub">Real-time vessel positions across global trade routes</div></div></div>
            <div className="row">
              <div className="sc c4"><div className="si" style={{ background: 'rgba(15,196,181,.14)', color: 'var(--accent2)' }}><i className="fa-solid fa-earth-americas"></i></div><div className="sl">TRACKED LIVE</div><div className="sv">{processedFleetMapData.length}</div><div className="ss">Fleet vessels visible on world map</div></div>
              <div className="sc c4"><div className="si" style={{ background: 'rgba(46,204,113,.14)', color: 'var(--success)' }}><i className="fa-solid fa-ship"></i></div><div className="sl">AT SEA</div><div className="sv">{mapOperatingCount}</div><div className="ss">Underway on active routes</div></div>
              <div className="sc c4"><div className="si" style={{ background: 'rgba(26,143,227,.14)', color: 'var(--accent)' }}><i className="fa-solid fa-anchor"></i></div><div className="sl">IN PORT</div><div className="sv">{mapInPortCount}</div><div className="ss">Loading, crew change or standby</div></div>
              <div className="sc c4"><div className="si" style={{ background: 'rgba(232,69,69,.14)', color: 'var(--danger)' }}><i className="fa-solid fa-triangle-exclamation"></i></div><div className="sl">ALERTS</div><div className="sv">{mapIssueCount + mapDryDockCount}</div><div className="ss">Issues and dry dock watchlist</div></div>
            </div>
            <div className="card world-map-card">
              <div className="world-map-surface">
                <div id="fleet-director-world-map" className="fd-world-map-leaflet"></div>
                {vesselMapLoading && (
                  <div className="fd-world-map-loading">
                    <div className="fd-world-map-spinner"></div>
                    <span>Loading vessel positions...</span>
                  </div>
                )}
                {!vesselMapLoading && vesselMapError && (
                  <div className="fd-world-map-loading">
                    <span>{vesselMapError}</span>
                  </div>
                )}
                {!vesselMapLoading && !vesselMapError && vesselConnectionState === 'reconnecting' && (
                  <div className="fd-world-map-loading">
                    <div className="fd-world-map-spinner"></div>
                    <span>Reconnecting...</span>
                  </div>
                )}

                <div className="map-top-controls">
                  <div className="map-style-toggle" role="tablist" aria-label="Map style selector">
                    <button type="button" className={`map-style-btn ${mapStyle === 'default' ? 'active' : ''}`} onClick={() => setMapStyle('default')}>
                      Default
                    </button>
                    <button type="button" className={`map-style-btn ${mapStyle === 'satellite' ? 'active' : ''}`} onClick={() => setMapStyle('satellite')}>
                      Satellite+
                    </button>
                  </div>
                  <div className="map-top-chip">
                    <i className="fa-regular fa-clock"></i>
                    {connectionLabel(vesselConnectionState)} · {liveMapUpdatedAt}
                  </div>
                </div>

                <div className="fleet-legend-box">
                  <div className="fleet-legend-title">Fleet Legend</div>
                  <div className="fleet-legend-items">
                    <span><span className="legend-dot" style={{ background: 'var(--success)' }}></span>Operating ({mapOperatingCount})</span>
                    <span><span className="legend-dot" style={{ background: 'var(--accent)' }}></span>In Port ({mapInPortCount})</span>
                    <span><span className="legend-dot" style={{ background: 'var(--danger)' }}></span>Issues ({mapIssueCount})</span>
                    <span><span className="legend-dot" style={{ background: 'var(--gold)' }}></span>Dry Dock ({mapDryDockCount})</span>
                  </div>
                </div>
              </div>

              <div className="world-map-sidebar">
                <div className="world-map-sidebar-head">
                  <div>
                    <h3>All Vessel Positions</h3>
                    <span>{processedFleetMapData.length} tracked vessels</span>
                  </div>
                  {totalVesselPages > 1 && (
                    <div className="vessel-pagination">
                      <button className="p-btn" onClick={() => setVesselPage((page) => Math.max(1, page - 1))} disabled={vesselPage === 1}>
                        <i className="fa-solid fa-chevron-left"></i>
                      </button>
                      <span className="p-info">{vesselPage} / {totalVesselPages}</span>
                      <button className="p-btn" onClick={() => setVesselPage((page) => Math.min(totalVesselPages, page + 1))} disabled={vesselPage === totalVesselPages}>
                        <i className="fa-solid fa-chevron-right"></i>
                      </button>
                    </div>
                  )}
                </div>

                <div className="world-vessel-list">
                  {paginatedVessels.length === 0 ? (
                    <div className="world-vessel-empty">
                      No live vessel locations available yet. Login from the vessel portal to publish the latest position on this map.
                    </div>
                  ) : (
                    paginatedVessels.map((vessel) => (
                      <div className="world-vessel-item" key={`${vessel.vesselName}-card`} onClick={() => focusOnVessel(vessel)}>
                        <div className="world-vessel-top">
                          <div>
                            <strong>{vessel.vesselName}</strong>
                            <span>{vessel.location}</span>
                          </div>
                          <span className="world-vessel-status" style={{ color: vessel.color, borderColor: vessel.color }}>
                            {vessel.status}
                          </span>
                        </div>
                        <div className="world-vessel-meta">
                          <span>{vessel.route}</span>
                          <span>Speed {vessel.speed}</span>
                          <span>ETA {vessel.eta}</span>
                          <span>Crew {vessel.crew}</span>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* SCREEN 13: FLEET OPEX */}
                    <div className={`screen ${activeScreen === 'fleet-cost' ? 'active' : ''}`} id="sc-fleet-cost">
            <BudgetCostExpensesScreen
              embedded
              canWrite={false}
              title="Fleet OPEX"
              subtitle="Shared live budget and expense data (read-only)."
            />
          </div>

          {/* SCREEN 14: KPI DASHBOARD */}
          {activeScreen === 'kpi' ? (
            <div className="screen active kpi-executive-stack" id="sc-kpi">
              <div className="sh">
                <div>
                  <h2>KPI Dashboard</h2>
                  <div className="sub">Fleet Director performance metrics — live from crewing operations</div>
                </div>
              </div>
              <StrategicKpiTable rowsKey="fleet" title="Fleet KPI Scorecard — Live" />
              <KpiDashboardScreen screenRootId="fleet-kpi-detail" />
            </div>
          ) : null}

          {/* SCREEN 15: CII / EEXI */}
          <div className={`screen ${activeScreen === 'cii' ? 'active' : ''}`} id="sc-cii">
            {activeScreen === 'cii' ? (
              <EnvironmentalMarpolScreen
                preset="fleet_director"
                title="CII / EEXI Compliance & Environmental Fleet Register"
                subtitle="Live Carbon Intensity Indicator & MARPOL records shared across portals (VIEW ONLY)"
                embedded
              />
            ) : null}
          </div>

          {/* SCREEN 16: PSC READINESS */}
          <div className={`screen ${activeScreen === 'psc' ? 'active' : ''}`} id="sc-psc">
            <div className="sh"><div><h2>STCW / MLC / Flag / PSC Compliance</h2><div className="sub">STCW, MLC, flag state, and PSC readiness overview</div></div></div>
            {activeScreen === 'psc' ? <ComplianceReadinessScreen embedded /> : null}
          </div>

          {/* SCREEN 17: SAFETY & INCIDENTS */}
          <div className={`screen ${activeScreen === 'safety' ? 'active' : ''}`} id="sc-safety">
            <div className="sh"><div><h2>Safety & Incidents</h2><div className="sub">Fleet-wide safety monitoring — incidents, near misses, LTIF</div></div></div>
            <div className="row"><div className="sc c4"><div className="sl">LTIF (YTD)</div><div className="sv" style={{ color: 'var(--success)' }}>0.32</div></div><div className="sc c4"><div className="sl">INCIDENTS (YTD)</div><div className="sv">7</div></div><div className="sc c4"><div className="sl">NEAR MISSES</div><div className="sv">5</div></div><div className="sc c4"><div className="sl">SAFETY SCORE</div><div className="sv" style={{ color: 'var(--success)' }}>4.2/5</div></div></div>
            <div className="card"><div className="ch"><h3>Recent Incidents</h3><button className="tbtn success" onClick={() => openModal('report-incident')}><i className="fa-solid fa-plus"></i> Report Incident</button></div>
              <div className="tw"><table><thead><tr><th>Date</th><th>Vessel</th><th>Type</th><th>Severity</th><th>Description</th><th>Superintendent</th><th>Status</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td>12 Apr</td><td>MT Crimson Tide</td><td>Slip/Trip</td><td><span className="b b-gold">Medium</span></td><td>AB slipped on wet deck — minor ankle sprain</td><td>H. Nakamura</td><td><span className="b b-green">Closed</span></td><td><button className="tbtn">Report</button></td></tr>
                  <tr><td>05 Apr</td><td>MV Ocean Voyager</td><td>Near Miss</td><td><span className="b b-blue">Low</span></td><td>Unsecured hatch cover during cargo ops</td><td>N. Horvat</td><td><span className="b b-green">Closed</span></td><td><button className="tbtn">Report</button></td></tr>
                  <tr><td>28 Mar</td><td>MT Desert Falcon</td><td>LTI</td><td><span className="b b-red">High</span></td><td>2/E hand injury during maintenance — 5 days off</td><td>H. Nakamura</td><td><span className="b b-gold">Under Investigation</span></td><td><button className="tbtn gold">Review</button></td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/* SCREEN 18: CERTIFICATES */}
          <div className={`screen ${activeScreen === 'certificates' ? 'active' : ''}`} id="sc-certificates">
            <div className="sh"><div><h2>Certificates</h2><div className="sub">Fleet-wide certificate compliance overview — read-only at your position.</div></div></div>
            {activeScreen === 'certificates' ? (
              <CertificatesExpiryScreen
                embedded
                canWrite={false}
                preset="reader"
                title="Certificates"
              />
            ) : null}
          </div>

          {/* SCREEN 19: REPORTS */}
          <div className={`screen ${activeScreen === 'reports' ? 'active' : ''}`} id="sc-reports">
            <ReportsAnalyticsScreen title="Reports" subtitle="Generate fleet reports for MD and board review." />
          </div>

          {/* SCREEN 19a: TASKS & DELEGATION */}
          <div className={`screen ${activeScreen === 'tasks-delegation' ? 'active' : ''}`} id="sc-tasks-delegation">
            {activeScreen === 'tasks-delegation' ? (
              <TasksDelegationScreen
                title="Tasks & Delegation"
                subtitle="Create, assign, and track tasks across your team."
              />
            ) : null}
          </div>

          {/* SCREEN 19b: AUDIT LOG */}
          <div className={`screen ${activeScreen === 'audit-log' ? 'active' : ''}`} id="sc-audit-log">
            {activeScreen === 'audit-log' ? (
              <AuditActivityHistoryScreen
                title="Audit Log"
                subtitle="Recent system activity and changes across connected portals."
              />
            ) : null}
          </div>

          {/* SCREEN 20: SETTINGS */}
          <div className={`screen ${activeScreen === 'settings' ? 'active' : ''}`} id="sc-settings">
            <div className="sh"><div><h2>Settings</h2><div className="sub">Fleet Director portal configuration</div></div></div>
            <div className="tabs">
              <button className={`tb ${activeTabs['st-tabs'] === 0 ? 'active' : ''}`} onClick={() => switchTab('st-tabs', 0)}>Notifications</button>
              <button className={`tb ${activeTabs['st-tabs'] === 1 ? 'active' : ''}`} onClick={() => switchTab('st-tabs', 1)}>Approval Thresholds</button>
              <button className={`tb ${activeTabs['st-tabs'] === 2 ? 'active' : ''}`} onClick={() => switchTab('st-tabs', 2)}>Default Assignments</button>
            </div>
            <div className="tab-panels" id="st-tabs">
              <div className={`tp ${activeTabs['st-tabs'] === 0 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Notification Preferences</h3></div>
                  <div className="fg">
                    <div className="fgroup"><label>Manning Critical Alert</label><select className="fc" defaultValue="SMS + Email + Dashboard (Immediate)"><option>SMS + Email + Dashboard (Immediate)</option><option>Email + Dashboard</option></select></div>
                    <div className="fgroup"><label>Crew Change Overdue</label><select className="fc" defaultValue="Email + Dashboard (Daily)"><option>Email + Dashboard (Daily)</option><option>Dashboard Only</option></select></div>
                    <div className="fgroup"><label>PSC Inspection Alert</label><select className="fc" defaultValue="SMS + Email (Immediate)"><option>SMS + Email (Immediate)</option><option>Email + Dashboard</option></select></div>
                    <div className="fgroup"><label>Budget Approvals</label><select className="fc" defaultValue="Email + Dashboard"><option>Email + Dashboard</option><option>Dashboard Only</option></select></div>
                    <div className="fgroup"><label>CII Degradation Warning</label><select className="fc" defaultValue="Email (Weekly)"><option>Email (Weekly)</option><option>Dashboard Only</option></select></div>
                    <div className="fgroup"><label>Safety Incidents</label><select className="fc" defaultValue="SMS + Email (Immediate for High/Critical)"><option>SMS + Email (Immediate for High/Critical)</option><option>Email + Dashboard</option></select></div>
                    <div className="fgroup"><label>Weekly Fleet Summary</label><select className="fc" defaultValue="Monday 07:00 — Email"><option>Monday 07:00 — Email</option><option>Friday 17:00 — Email</option><option>Disabled</option></select></div>
                    <div className="fgroup"><label>Email</label><input className="fc" type="email" defaultValue="j.henderson@DexCentral-shipping.com" /></div>
                    <div className="fgroup"><label>SMS</label><input className="fc" type="tel" defaultValue="+44 7700 123456" /></div>
                  </div>
                  <div style={{ marginTop: '14px' }}><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Notifications</button></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['st-tabs'] === 1 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Approval Thresholds</h3></div>
                  <div className="fg">
                    <div className="fgroup"><label>Max Budget Authority ($)</label><input className="fc" type="number" defaultValue="10000" readOnly /><small style={{ color: 'var(--text2)' }}>Set by MD — above this auto-escalates</small></div>
                    <div className="fgroup"><label>Crew Change Auto-Approve Below ($)</label><input className="fc" type="number" defaultValue="3000" /><small style={{ color: 'var(--text2)' }}>Routine changes below this approved by Superintendent</small></div>
                    <div className="fgroup"><label>SLA for Crew Changes</label><select className="fc" defaultValue="24 hours"><option>12 hours</option><option>24 hours</option><option>48 hours</option></select></div>
                    <div className="fgroup"><label>SLA for Budget Items</label><select className="fc" defaultValue="48 hours"><option>24 hours</option><option>48 hours</option><option>72 hours</option></select></div>
                    <div className="fgroup"><label>Manning Alert Trigger</label><select className="fc" defaultValue="Below company standard — 24 hours"><option>Below flag state minimum — Immediate</option><option>Below company standard — 24 hours</option><option>Both levels</option></select></div>
                    <div className="fgroup"><label>Auto-Escalate to MD After</label><select className="fc" defaultValue="8 hours past SLA"><option>8 hours past SLA</option><option>24 hours past SLA</option><option>Manual only</option></select></div>
                  </div>
                  <div style={{ marginTop: '14px' }}><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Thresholds</button></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['st-tabs'] === 2 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Default Vessel-Superintendent Assignment</h3></div>
                  <div className="fg">
                    <div className="fgroup"><label>Bulk Carriers (18)</label><select className="fc" defaultValue="Nikola Horvat"><option>Nikola Horvat</option><option>Hiroshi Nakamura</option><option>Sarah Jenkins</option></select></div>
                    <div className="fgroup"><label>Tankers (12)</label><select className="fc" defaultValue="Hiroshi Nakamura"><option>Nikola Horvat</option><option>Hiroshi Nakamura</option><option>Sarah Jenkins</option></select></div>
                    <div className="fgroup"><label>Gas Carriers (7)</label><select className="fc" defaultValue="Hiroshi Nakamura"><option>Nikola Horvat</option><option>Hiroshi Nakamura</option><option>Sarah Jenkins</option></select></div>
                    <div className="fgroup"><label>Containers (10)</label><select className="fc" defaultValue="Sarah Jenkins"><option>Nikola Horvat</option><option>Hiroshi Nakamura</option><option>Sarah Jenkins</option></select></div>
                    <div className="fgroup"><label>Default Port Captain — Asia</label><select className="fc" defaultValue="Liam Gallagher — Shanghai"><option>Liam Gallagher — Shanghai</option><option>Ahmed Khalil — Rotterdam</option></select></div>
                    <div className="fgroup"><label>Default Port Captain — Middle East</label><select className="fc" defaultValue="Ahmed Khalil — Rotterdam"><option>Liam Gallagher — Shanghai</option><option>Ahmed Khalil — Rotterdam</option></select></div>
                    <div className="fgroup"><label>Default Port Captain — Europe</label><select className="fc" defaultValue="Carlos Vega — Rotterdam"><option>Carlos Vega — Rotterdam</option></select></div>
                  </div>
                  <div style={{ marginTop: '14px' }}><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Assignments</button></div>
                </div>
              </div>
            </div>
          </div>

          {/* SCREEN: PROFILE */}
          <div className={`screen ${activeScreen === 'profile' ? 'active' : ''}`} id="sc-profile">
            <div className="sh"><div><h2>My Profile</h2><div className="sub">Manage your account details and profile settings</div></div></div>
            <div className="card profile-card">
              <div
                className="profile-banner"
                style={{
                  backgroundImage: profileBannerUrl ? `url(${profileBannerUrl})` : 'none',
                  backgroundColor: 'var(--navy2)',
                  backgroundSize: 'cover',
                  backgroundPosition: 'center'
                }}
              >
                <div className="banner-actions">
                  <button type="button" className="banner-edit-btn" onClick={() => setIsBannerPickerOpen(!isBannerPickerOpen)}>
                    <i className="fa-solid fa-pen"></i> Select Background
                  </button>
                  <button type="button" className="banner-edit-btn" onClick={() => bannerInputRef.current?.click()}>
                    <i className="fa-solid fa-camera"></i> Upload
                  </button>
                  <input type="file" ref={bannerInputRef} hidden accept="image/*" onChange={handleBannerUpload} />
                </div>

                {isBannerPickerOpen && (
                  <div className="banner-picker-popover">
                    <div className="picker-header">
                      <span>Maritime Themes</span>
                      <button onClick={() => setIsBannerPickerOpen(false)}><i className="fa-solid fa-times"></i></button>
                    </div>
                    <div className="picker-grid">
                      {predefinedBanners.map(b => (
                        <div key={b.id} className="picker-item" onClick={() => selectPredefinedBanner(b.url)}>
                          <img src={b.url.includes('unsplash.com') ? `${b.url}&w=400` : b.url} alt={b.name} />
                          <div className="picker-item-label">{b.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="profile-hero">
                <div className="profile-avatar-container" onClick={() => avatarInputRef.current?.click()}>
                  <div className="profile-avatar-button">
                    {profileImageUrl ? (
                      <img src={profileImageUrl} alt="Profile" className="profile-img-preview" />
                    ) : (
                      <span className="profile-avatar-fallback">{displayInitials}</span>
                    )}
                    <div className="avatar-overlay">
                      <i className="fa-solid fa-camera"></i>
                    </div>
                  </div>
                  <input type="file" ref={avatarInputRef} hidden accept="image/*" onChange={handleAvatarUpload} />
                </div>

                <div className="profile-summary">
                  <div className="profile-summary-head">
                    <div>
                      <h3>{displayName}</h3>
                      <div className="profile-role-tag">Fleet Director</div>
                    </div>
                    <span className="profile-status-chip active">
                      <i className="fa-solid fa-circle-check"></i> Active
                    </span>
                  </div>
                  <div className="profile-action-row">
                    <button type="button" className="tbtn pri" onClick={() => avatarInputRef.current?.click()}>
                      <i className="fa-solid fa-camera"></i> Change Photo
                    </button>
                    <button type="button" className="tbtn" onClick={() => nav('settings')}><i className="fa-solid fa-gear"></i> Settings</button>
                  </div>
                </div>
              </div>
              <div className="profile-stats-row">
                <div className="profile-stat-tile">
                  <div className="st-val">{vesselsList.length}</div>
                  <div className="st-lbl"><i className="fa-solid fa-ship"></i> Vessels Managed</div>
                </div>
                <div className="profile-stat-tile">
                  <div className="st-val">12</div>
                  <div className="st-lbl"><i className="fa-solid fa-users"></i> Direct Reports</div>
                </div>
                <div className="profile-stat-tile">
                  <div className="st-val">98%</div>
                  <div className="st-lbl"><i className="fa-solid fa-shield-check"></i> Compliance Rate</div>
                </div>
                <div className="profile-stat-tile">
                  <div className="st-val">4</div>
                  <div className="st-lbl"><i className="fa-solid fa-triangle-exclamation"></i> Active Escalations</div>
                </div>
              </div>
              <div className="profile-grid">
                <div className="profile-info-card">
                  <i className="fa-solid fa-user"></i>
                  <div><span>Full Name</span><strong>{displayName}</strong></div>
                </div>
                <div className="profile-info-card">
                  <i className="fa-solid fa-at"></i>
                  <div><span>Username / Staff ID</span><strong>{user?.username || user?.staffId || 'FD-10293'}</strong></div>
                </div>
                <div className="profile-info-card">
                  <i className="fa-solid fa-envelope"></i>
                  <div><span>Email</span><strong>{user?.email || 'N/A'}</strong></div>
                </div>
                <div className="profile-info-card">
                  <i className="fa-solid fa-phone"></i>
                  <div><span>Phone</span><strong>{user?.phoneNumber || user?.phone || 'N/A'}</strong></div>
                </div>
                <div className="profile-info-card">
                  <i className="fa-solid fa-building"></i>
                  <div><span>Company / Department</span><strong>CFM Group / Fleet Operations</strong></div>
                </div>
                <div className="profile-info-card">
                  <i className="fa-solid fa-crown"></i>
                  <div><span>Designation</span><strong>{user?.designation || 'Fleet Director'}</strong></div>
                </div>
                <div className="profile-info-card">
                  <i className="fa-solid fa-calendar"></i>
                  <div><span>Member Since</span><strong>{user?.createdAt ? new Date(user.createdAt).toLocaleDateString() : '12 Jan 2024'}</strong></div>
                </div>
                <div className="profile-info-card">
                  <i className="fa-solid fa-clock-rotate-left"></i>
                  <div><span>Last Login</span><strong>{user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : new Date().toLocaleString()}</strong></div>
                </div>
              </div>
            </div>
          </div>

          <LiveUsersHierarchySync
            active={activeScreen === 'direct-reports'}
            screenRootId="sc-direct-reports"
            preset="hierarchy"
            actorRoleKey="fleet_director"
            canWrite
          />
          <LiveVesselsRegisterSync
            active={activeScreen === 'vessel-overview'}
            screenRootId="sc-vessel-overview"
            preset="vessel-overview"
            canWrite
          />
        </div>{/* end content */}
      </div>{/* end main */}

      {/* ═══════ MODALS ═══════ */}
      {activeModal && (
        <div id="modal-overlay" className="modal-overlay open" onClick={(e) => { if (e.target.id === 'modal-overlay') closeModal(); }}>

          {/* Crew Change Modal */}
          {activeModal === 'crew-change' && (
            <div id="modal-crew-change" className="modal show">
              <div className="mhdr"><h3><i className="fa-solid fa-people-arrows" style={{ color: 'var(--brand)' }}></i> Plan / Edit Crew Change</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
              <div className="mbody">
                <div className="card approval-chain-card">
                  <div className="approval-chain-label"><i className="fa-solid fa-route"></i> Approval Chain</div>
                  <div className="approval-chain-row">
                    <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: '8px' }}></i> Superintendent — Submitted</span>
                    <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                    <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: '8px' }}></i> Fleet Director — Pending (You)</span>
                    <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                    <span className="b b-gray">Crewing Mgr — Execute</span>
                  </div>
                </div>
                <div className="fg">
                  <div className="fgroup"><label>Vessel</label><select className="fc" defaultValue="MT Crimson Tide"><option>Select vessel...</option><option>MV Ocean Voyager</option><option>MT Crimson Tide</option><option>MV Sea Guardian</option><option>MT Azure Gas</option><option>MV Polar Explorer</option><option>MT Desert Falcon</option></select></div>
                  <div className="fgroup"><label>Change Type</label><select className="fc" defaultValue="Scheduled Relief"><option>Scheduled Relief</option><option>Emergency Relief</option><option>Cross-fleet Transfer</option><option>Medical Repatriation</option><option>New Hire Embarkation</option></select></div>
                  <div className="fgroup"><label>Off-signer Name</label><input className="fc" type="text" placeholder="Crew member leaving..." /></div>
                  <div className="fgroup"><label>Off-signer Rank</label><select className="fc" defaultValue="C/E"><option>Master</option><option>C/O</option><option>2/O</option><option>3/O</option><option>C/E</option><option>2/E</option><option>3/E</option><option>Bosun</option><option>AB</option><option>OS</option><option>Oiler</option><option>Cook</option><option>Steward</option></select></div>
                  <div className="fgroup"><label>On-signer Name</label><input className="fc" type="text" placeholder="Relief crew member..." /></div>
                  <div className="fgroup"><label>On-signer Source</label><select className="fc" defaultValue="Manning Pool"><option>Manning Pool</option><option>Cross-fleet Transfer</option><option>New Recruitment</option><option>Agency Hire</option></select></div>
                  <div className="fgroup"><label>Port of Change</label><select className="fc" defaultValue="Rotterdam"><option>Rotterdam</option><option>Shanghai</option><option>Rotterdam</option><option>Antwerp</option><option>Busan</option><option>Tokyo</option><option>Jakarta</option><option>Other</option></select></div>
                  <div className="fgroup"><label>Planned Date</label><input className="fc" type="date" defaultValue="2026-04-28" /></div>
                  <div className="fgroup"><label>Travel Booking</label><select className="fc" defaultValue="Pending Booking"><option>Not Booked</option><option>Pending Booking</option><option>Booked — Confirmed</option></select></div>
                  <div className="fgroup"><label>Estimated Cost</label><input className="fc" type="text" defaultValue="$3,200" /></div>
                  <div className="fgroup"><label>Priority</label><select className="fc" defaultValue="High"><option>Critical</option><option>High</option><option>Normal</option></select></div>
                  <div className="fgroup"><label>Assign Execution To</label><select className="fc" defaultValue="Julian Vance — Crewing Manager"><option>Julian Vance — Crewing Manager</option><option>Liam Gallagher — Port Captain (SG)</option><option>Ahmed Khalil — Port Captain (Rotterdam)</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Notes</label><textarea className="fc" rows="2" placeholder="Additional notes for this crew change..."></textarea></div>
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}><i className="fa-solid fa-clock"></i> Save Draft</button>
                <button className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject</button>
                <button className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve Crew Change</button>
              </div>
            </div>
          )}

          {/* Transfer Approval Modal */}
          {activeModal === 'approve-transfer' && (
            <div id="modal-approve-transfer" className="modal show">
              <div className="mhdr"><h3><i className="fa-solid fa-right-left" style={{ color: 'var(--accent2)' }}></i> Crew Transfer / Assignment Approval</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
              <div className="mbody">
                <CollapsibleNotice className="al al-d"><i className="fa-solid fa-triangle-exclamation"></i> <strong>URGENT:</strong> MT Crimson Tide below company manning standard for 12 days</CollapsibleNotice>
                <div className="card approval-chain-card">
                  <div className="approval-chain-label"><i className="fa-solid fa-route"></i> Approval Chain</div>
                  <div className="approval-chain-row">
                    <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: '8px' }}></i> Crewing Manager — Identified Candidate</span>
                    <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                    <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: '8px' }}></i> Fleet Director — Pending (You)</span>
                  </div>
                </div>
                <div className="fg">
                  <div className="fgroup"><label>Transfer Type</label><select className="fc" defaultValue="Cross-fleet Transfer"><option>Cross-fleet Transfer</option><option>Manning Pool Assignment</option><option>Emergency Hire</option></select></div>
                  <div className="fgroup"><label>Priority</label><select className="fc" defaultValue="Critical — Overdue"><option>Critical — Overdue</option><option>High</option><option>Normal</option></select></div>
                  <div className="fgroup"><label>Destination Vessel</label><input className="fc" value="MT Crimson Tide — Tanker" readOnly /></div>
                  <div className="fgroup"><label>Vacant Rank</label><select className="fc" defaultValue="Chief Officer"><option>Chief Officer</option><option>Bosun</option></select></div>
                  <div className="fgroup"><label>Candidate Name</label><input className="fc" value="Viktor Sokolov" readOnly /></div>
                  <div className="fgroup"><label>Current Vessel / Status</label><input className="fc" value="MV Polar Explorer — available for transfer" readOnly /></div>
                  <div className="fgroup"><label>AI Match Score</label><input className="fc" value="94% — Excellent Match" readOnly /></div>
                  <div className="fgroup"><label>Nationality</label><input className="fc" value="Ukraine" readOnly /></div>
                  <div className="fgroup"><label>Experience</label><input className="fc" value="12 years C/O, 2 years tanker" readOnly /></div>
                  <div className="fgroup"><label>Certification Status</label><select className="fc" defaultValue="All valid — Tanker endorsed"><option>All valid — Tanker endorsed</option><option>Pending 1 certificate</option><option>Needs endorsement</option></select></div>
                  <div className="fgroup"><label>Transfer Port</label><select className="fc" defaultValue="Rotterdam (nearest to vessel)"><option>Rotterdam (nearest to vessel)</option><option>Shanghai</option><option>Antwerp</option></select></div>
                  <div className="fgroup"><label>Transfer Date</label><input className="fc" type="date" defaultValue="2026-04-20" /></div>
                  <div className="fgroup"><label>Est. Travel Cost</label><input className="fc" value="$2,400" readOnly /></div>
                  <div className="fgroup"><label>Impact on Source Vessel</label><select className="fc" defaultValue="Relief available — no gap on Nordic Star"><option>Relief available — no gap on Nordic Star</option><option>Gap created — needs backfill within 14 days</option><option>Manning remains above standard</option></select></div>
                  <div className="fgroup"><label>Assign Execution To</label><select className="fc" defaultValue="Julian Vance — Crewing Manager"><option>Julian Vance — Crewing Manager</option><option>Ahmed Khalil — Port Captain (Rotterdam)</option></select></div>
                  <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="Superintendent H. Nakamura"><option>Superintendent H. Nakamura</option><option>Master — MT Crimson Tide</option><option>Master — MV Polar Explorer</option><option>HR Director</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Fleet Director Notes</label><textarea className="fc" rows="2" placeholder="Enter your notes..."></textarea></div>
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}><i className="fa-solid fa-clock"></i> Defer</button>
                <button className="tbtn" onClick={closeModal}><i className="fa-solid fa-arrow-up"></i> Escalate to MD</button>
                <button className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject Transfer</button>
                <button className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve Transfer</button>
              </div>
            </div>
          )}

          {/* Budget Approval Modal */}
          {activeModal === 'approve-budget' && (
            <div id="modal-approve-budget" className="modal show">
              <div className="mhdr"><h3><i className="fa-solid fa-coins" style={{ color: 'var(--gold)' }}></i> Budget Approval (≤$10K)</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
              <div className="mbody">
                <div className="card approval-chain-card">
                  <div className="approval-chain-label"><i className="fa-solid fa-route"></i> Approval Chain</div>
                  <div className="approval-chain-row">
                    <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: '8px' }}></i> Originator — Submitted</span>
                    <i className="fa-solid fa-arrow-right" style={{ color: 'var(--text2)', fontSize: '9px' }}></i>
                    <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: '8px' }}></i> Fleet Director — Pending (You)</span>
                  </div>
                </div>
                <div className="fg">
                  <div className="fgroup"><label>Approval ID</label><input className="fc" value="FD-2026-086" readOnly /></div>
                  <div className="fgroup"><label>Priority</label><select className="fc" defaultValue="High"><option>Critical</option><option>High</option><option>Normal</option></select></div>
                  <div className="fgroup"><label>Subject</label><input className="fc" value="Emergency spare parts — MV Ocean Voyager" readOnly /></div>
                  <div className="fgroup"><label>Amount</label><input className="fc" value="$8,500" readOnly /></div>
                  <div className="fgroup"><label>Submitted By</label><input className="fc" value="Stavros Kostas — Technical Manager" readOnly /></div>
                  <div className="fgroup"><label>Cost Center</label><select className="fc" defaultValue="Vessel Maintenance — Spares"><option>Crew Wages</option><option>Travel</option><option>Training</option><option>Vessel Maintenance — Spares</option><option>Manning Agency</option><option>Welfare</option></select></div>
                  <div className="fgroup"><label>Vessel</label><input className="fc" value="MV Ocean Voyager" readOnly /></div>
                  <div className="fgroup"><label>Urgency</label><select className="fc" defaultValue="Emergency — vessel safety"><option>Emergency — vessel safety</option><option>Routine — scheduled</option><option>Planned — can wait</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Justification</label><textarea className="fc" rows="2" readOnly value="Steering gear hydraulic pump failure. Spare pump required for safe operation. Current backup operational but single-point-of-failure risk. Vendor: Wärtsilä Shanghai — delivery 3 days."></textarea></div>
                  <div className="fgroup"><label>Approved Amount</label><input className="fc" type="text" defaultValue="$8,500" /></div>
                  <div className="fgroup"><label>Assign Execution To</label><select className="fc" defaultValue="S. Kostas — Technical Manager"><option>S. Kostas — Technical Manager</option><option>J. Vance — Crewing Manager</option><option>Superintendent — N. Horvat</option></select></div>
                  <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="Technical Manager"><option>Technical Manager</option><option>Superintendent</option><option>Master</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter notes..."></textarea></div>
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}><i className="fa-solid fa-arrow-up"></i> Escalate to MD (&gt;$10K)</button>
                <button className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject</button>
                <button className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve</button>
              </div>
            </div>
          )}

          {/* Operational Approval Modal */}
          {activeModal === 'approve-ops' && (
            <div id="modal-approve-ops" className="modal show">
              <div className="mhdr"><h3><i className="fa-solid fa-ship" style={{ color: 'var(--purple)' }}></i> Operational Order Approval</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
              <div className="mbody">
                <div className="fg">
                  <div className="fgroup"><label>Order Type</label><select className="fc" defaultValue="Slow Steaming Order"><option>Slow Steaming Order</option><option>Route Change</option><option>Speed Adjustment</option><option>Bunkering Order</option><option>Vessel Redeployment</option></select></div>
                  <div className="fgroup"><label>Vessel</label><input className="fc" value="MT Desert Falcon" readOnly /></div>
                  <div className="fgroup"><label>Submitted By</label><input className="fc" value="H. Nakamura — Superintendent" readOnly /></div>
                  <div className="fgroup"><label>Reason</label><select className="fc" defaultValue="CII Improvement (C→B target)"><option>CII Improvement (C→B target)</option><option>Fuel Savings</option><option>Weather Routing</option><option>Charterer Request</option></select></div>
                  <div className="fgroup"><label>Speed Reduction</label><input className="fc" value="From 14.5 kn → 12.0 kn (-17%)" readOnly /></div>
                  <div className="fgroup"><label>Duration</label><select className="fc" defaultValue="Until further notice"><option>1 month trial</option><option>Until further notice</option><option>Until CII improves to B</option></select></div>
                  <div className="fgroup"><label>Impact on Schedule</label><input className="fc" value="+1.5 days on current voyage" readOnly /></div>
                  <div className="fgroup"><label>Est. Fuel Savings</label><input className="fc" value="$12,400/month" readOnly /></div>
                  <div className="fgroup"><label>Notify</label><select className="fc" defaultValue="Master — MT Desert Falcon"><option>Master — MT Desert Falcon</option><option>Charterer (if applicable)</option><option>Technical Manager</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Notes</label><textarea className="fc" rows="2" placeholder="Enter notes..."></textarea></div>
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}><i className="fa-solid fa-clock"></i> Defer</button>
                <button className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Reject</button>
                <button className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve Order</button>
              </div>
            </div>
          )}

          {/* Master Evaluation Modal */}
          {activeModal === 'master-eval' && (
            <div id="modal-master-eval" className="modal show">
              <div className="mhdr"><h3><i className="fa-solid fa-user-shield" style={{ color: 'var(--brand)' }}></i> Master Performance Evaluation</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
              <div className="mbody">
                <div className="fg">
                  <div className="fgroup"><label>Master</label><input className="fc" value="Capt. M. Rossi" readOnly /></div>
                  <div className="fgroup"><label>Vessel</label><input className="fc" value="MT Crimson Tide — Tanker" readOnly /></div>
                  <div className="fgroup"><label>Evaluation Period</label><select className="fc" defaultValue="Q1 2026 (Jan-Mar)"><option>Q1 2026 (Jan-Mar)</option><option>Q4 2025</option><option>Annual 2025</option></select></div>
                  <div className="fgroup"><label>Overall Rating</label><select className="fc" defaultValue="Meets Expectations (3)"><option>Outstanding (5)</option><option>Exceeds Expectations (4)</option><option>Meets Expectations (3)</option><option>Below Expectations (2)</option><option>Unsatisfactory (1)</option></select></div>
                  <div className="fgroup"><label>Navigation & Seamanship</label><select className="fc" defaultValue="4"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Safety Leadership</label><select className="fc" defaultValue="3"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Crew Management</label><select className="fc" defaultValue="3"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>PSC Readiness</label><select className="fc" defaultValue="2"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Vessel Maintenance Oversight</label><select className="fc" defaultValue="4"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Communication & Reporting</label><select className="fc" defaultValue="4"><option>5</option><option>4</option><option>3</option><option>2</option><option>1</option></select></div>
                  <div className="fgroup"><label>Recommend for Promotion?</label><select className="fc" defaultValue="Yes — after next contract"><option>No</option><option>Not yet — needs improvement</option><option>Yes — after next contract</option><option>Yes — immediate</option></select></div>
                  <div className="fgroup"><label>Recommend Contract Renewal?</label><select className="fc" defaultValue="Yes — standard terms"><option>Yes — standard terms</option><option>Yes — with premium</option><option>No — do not renew</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Comments & Observations</label><textarea className="fc" rows="3" placeholder="Detailed evaluation comments..."></textarea></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Development Areas</label><textarea className="fc" rows="2" placeholder="Areas for improvement, training recommendations..."></textarea></div>
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}><i className="fa-solid fa-save"></i> Save Draft</button>
                <button className="tbtn pri" onClick={closeModal}><i className="fa-solid fa-check"></i> Submit Evaluation</button>
              </div>
            </div>
          )}

          {/* Dry Dock Plan Modal */}
          {activeModal === 'dd-plan' && (
            <div id="modal-dd-plan" className="modal show">
              <div className="mhdr"><h3><i className="fa-solid fa-wrench" style={{ color: 'var(--gold)' }}></i> Dry Dock Crew Plan</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
              <div className="mbody">
                <div className="fg">
                  <div className="fgroup"><label>Vessel</label><select className="fc" defaultValue="MV Equinox — Bulk"><option>MV Equinox — Bulk</option><option>MV Starlight — Bulk</option><option>MV Western Breeze — Container</option></select></div>
                  <div className="fgroup"><label>Dry Dock Duration</label><input className="fc" value="30 days (05 Apr — 05 May 2026)" readOnly /></div>
                  <div className="fgroup"><label>Skeleton Crew Size</label><input className="fc" type="number" defaultValue="5" /></div>
                  <div className="fgroup"><label>Crew to Redeploy</label><input className="fc" value="17 crew" readOnly /></div>
                  <div className="fgroup"><label>Redeployment Strategy</label><select className="fc" defaultValue="Transfer to fleet vessels with vacancies"><option>Transfer to fleet vessels with vacancies</option><option>Place on standby (paid leave)</option><option>Split — some transfer, some standby</option></select></div>
                  <div className="fgroup"><label>Crew Budget During DD</label><input className="fc" value="$48,000 (skeleton + standby)" readOnly /></div>
                  <div className="fgroup"><label>Assign Coordination To</label><select className="fc" defaultValue="Julian Vance — Crewing Manager"><option>Julian Vance — Crewing Manager</option><option>Superintendent — N. Horvat</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Notes</label><textarea className="fc" rows="2" placeholder="Dry dock crew planning notes..."></textarea></div>
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}>Cancel</button>
                <button className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve DD Plan</button>
              </div>
            </div>
          )}

          {/* Incident Report Modal */}
          {activeModal === 'report-incident' && (
            <div id="modal-report-incident" className="modal show">
              <div className="mhdr"><h3><i className="fa-solid fa-helmet-safety" style={{ color: 'var(--danger)' }}></i> Report Safety Incident</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
              <div className="mbody">
                <div className="fg">
                  <div className="fgroup"><label>Vessel</label><select className="fc"><option>Select vessel...</option><option>MV Ocean Voyager</option><option>MT Crimson Tide</option><option>MV Sea Guardian</option><option>MT Desert Falcon</option></select></div>
                  <div className="fgroup"><label>Incident Date</label><input className="fc" type="date" /></div>
                  <div className="fgroup"><label>Incident Type</label><select className="fc"><option>Slip / Trip / Fall</option><option>Struck by Object</option><option>Burn / Scald</option><option>Machinery Contact</option><option>Near Miss</option><option>LTI (Lost Time Injury)</option><option>Man Overboard</option><option>Fire / Explosion</option><option>Collision / Grounding</option></select></div>
                  <div className="fgroup"><label>Severity</label><select className="fc" defaultValue="Medium"><option>Low</option><option>Medium</option><option>High</option><option>Critical</option></select></div>
                  <div className="fgroup"><label>Affected Crew Member</label><input className="fc" type="text" placeholder="Name and rank..." /></div>
                  <div className="fgroup"><label>Reported By</label><select className="fc" defaultValue="Superintendent"><option>Master</option><option>Superintendent</option><option>C/O</option><option>C/E</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Description</label><textarea className="fc" rows="3" placeholder="Detailed incident description..."></textarea></div>
                  <div className="fgroup"><label>Immediate Action Taken</label><input className="fc" type="text" placeholder="First aid, medical, etc..." /></div>
                  <div className="fgroup"><label>Escalate to DPA?</label><select className="fc" defaultValue="Yes — requires DPA review"><option>No — routine</option><option>Yes — requires DPA review</option><option>Yes — requires MD notification</option></select></div>
                  <div className="fgroup"><label>Assign Investigation To</label><select className="fc" defaultValue="Superintendent (assigned to vessel)"><option>Superintendent (assigned to vessel)</option><option>Technical Manager</option><option>Port Captain</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Initial Remarks</label><textarea className="fc" rows="2" placeholder="Initial findings..."></textarea></div>
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-times"></i> Cancel</button>
                <button className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Submit Report</button>
              </div>
            </div>
          )}

          {/* Escalations to MD Modal */}
          {activeModal === 'escalations' && (
            <div id="modal-escalations" className="modal show">
              <div className="mhdr"><h3><i className="fa-solid fa-arrow-up-right-from-square" style={{ color: 'var(--gold)' }}></i> Escalate to Managing Director</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
              <div className="mbody">
                <div className="card" style={{ marginBottom: '18px' }}>
                  <div className="ch" style={{ marginBottom: '10px' }}><h3>Items Pending MD Attention (2)</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Subject</th><th>Amount</th><th>Reason</th><th>Action</th></tr></thead>
                    <tbody>
                      <tr><td>FD→MD-039</td><td>Fleet-wide Wi-Fi upgrade</td><td>$82,000</td><td>Budget &gt; $10K</td><td><button className="tbtn gold">Review</button></td></tr>
                      <tr><td>FD→MD-038</td><td>Medevac insurance upgrade</td><td>$112,000</td><td>Budget &gt; $10K</td><td><button className="tbtn gold">Review</button></td></tr>
                    </tbody></table></div>
                </div>
                <div className="sh" style={{ marginBottom: '14px', marginTop: '4px' }}><div><h3>New Escalation</h3><div className="sub">Manually escalate an operational or budget issue to the MD</div></div></div>
                <div className="fg">
                  <div className="fgroup"><label>Reference Item</label><select className="fc"><option>Select item to escalate...</option><option>FD-2026-089: C/O cross-fleet transfer</option><option>Safety Incident: MT Desert Falcon LTI</option><option>Custom / New Subject</option></select></div>
                  <div className="fgroup"><label>Escalation Type</label><select className="fc"><option>Budget &gt; $10K</option><option>Policy Exception</option><option>Critical Safety Incident</option><option>Commercial Impact</option></select></div>
                  <div className="fgroup"><label>Urgency</label><select className="fc"><option>Standard (48 hrs)</option><option>High (24 hrs)</option><option>Immediate</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Justification &amp; Notes to MD</label><textarea className="fc" rows="3" placeholder="Provide clear reasoning for this escalation..."></textarea></div>
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}>Cancel</button>
                <button className="tbtn success" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Submit Escalation</button>
              </div>
            </div>
          )}

          {/* Add Defect / Dry Dock Item Modal */}
          {activeModal === 'add-dry-dock' && (
            <div id="modal-add-dry-dock" className="modal show" style={{ maxWidth: '620px', margin: 'auto', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.5)' }}>
              <div className="mhdr" style={{ padding: '18px 24px', borderBottom: '1px solid var(--border)', background: isLightMode ? '#ffffff' : 'var(--card2)', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{ width: '38px', height: '38px', borderRadius: '10px', background: 'rgba(26, 143, 227, 0.12)', color: 'var(--brand)', display: 'flex', alignItems: 'center', justifyContent: 'center', fontSize: '16px' }}>
                    <i className="fa-solid fa-wrench" />
                  </div>
                  <div>
                    <h3 style={{ margin: 0, fontSize: '16px', fontWeight: 700, color: 'var(--heading, var(--text))' }}>
                      Add Defect / Dry Dock Item
                    </h3>
                    <div style={{ fontSize: '12px', color: 'var(--text2)', marginTop: '2px' }}>
                      Record technical defect and schedule dry dock maintenance
                    </div>
                  </div>
                </div>
                <button
                  type="button"
                  className="tbtn"
                  style={{ width: '32px', height: '32px', borderRadius: '50%', padding: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}
                  onClick={closeModal}
                  aria-label="Close modal"
                >
                  <i className="fa-solid fa-times" />
                </button>
              </div>

              <div className="mbody" style={{ padding: '24px', maxHeight: 'calc(80vh - 140px)', overflowY: 'auto' }}>
                <form id="form-dry-dock-defect" onSubmit={handleSaveDryDock}>
                  <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>
                        Vessel <span style={{ color: 'var(--danger)' }}>*</span>
                      </label>
                      <select
                        className="fc"
                        id="form-vesselId"
                        style={{ width: '100%', height: '42px', padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: isLightMode ? '#ffffff' : 'var(--card)', color: 'var(--text)', fontSize: '13px' }}
                        value={dryDockForm.vesselId}
                        onChange={(e) => setDryDockForm({ ...dryDockForm, vesselId: e.target.value })}
                        required
                      >
                        <option value="">Select Vessel...</option>
                        {vesselStats.map((v) => (
                          <option key={v._id} value={v._id}>
                            {v.name} {v.vesselType ? `(${v.vesselType})` : ''}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>
                        Equipment
                      </label>
                      <input
                        type="text"
                        className="fc"
                        id="form-equipment"
                        placeholder="e.g. Auxiliary Boiler No. 1, Main Engine #2"
                        style={{ width: '100%', height: '42px', padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: isLightMode ? '#ffffff' : 'var(--card)', color: 'var(--text)', fontSize: '13px' }}
                        value={dryDockForm.equipment}
                        onChange={(e) => setDryDockForm({ ...dryDockForm, equipment: e.target.value })}
                      />
                    </div>

                    <div>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>
                        Severity
                      </label>
                      <select
                        className="fc"
                        id="form-severity"
                        style={{ width: '100%', height: '42px', padding: '8px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: isLightMode ? '#ffffff' : 'var(--card)', color: 'var(--text)', fontSize: '13px' }}
                        value={dryDockForm.severity}
                        onChange={(e) => setDryDockForm({ ...dryDockForm, severity: e.target.value })}
                      >
                        <option value="Low">Low</option>
                        <option value="Medium">Medium</option>
                        <option value="High">High</option>
                        <option value="Critical">Critical</option>
                      </select>
                    </div>

                    <div style={{ gridColumn: '1 / -1' }}>
                      <label style={{ display: 'block', fontSize: '12px', fontWeight: 600, marginBottom: '6px', color: 'var(--text)' }}>
                        Description <span style={{ color: 'var(--danger)' }}>*</span>
                      </label>
                      <textarea
                        className="fc"
                        id="form-description"
                        rows="3"
                        placeholder="Describe the defect or dry dock work required..."
                        style={{ width: '100%', padding: '10px 14px', borderRadius: '8px', border: '1px solid var(--border)', background: isLightMode ? '#ffffff' : 'var(--card)', color: 'var(--text)', fontSize: '13px', lineHeight: '1.4' }}
                        value={dryDockForm.description}
                        onChange={(e) => setDryDockForm({ ...dryDockForm, description: e.target.value })}
                        required
                      />
                    </div>
                  </div>
                </form>
              </div>

              <div className="mfoot" style={{ padding: '16px 24px', borderTop: '1px solid var(--border)', background: isLightMode ? '#f8fafc' : 'var(--card2)', display: 'flex', justifyContent: 'flex-end', gap: '10px' }}>
                <button
                  type="button"
                  className="tbtn"
                  style={{ padding: '8px 18px', borderRadius: '8px' }}
                  onClick={closeModal}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  form="form-dry-dock-defect"
                  className="tbtn pri"
                  id="btn-save-drydock-item"
                  style={{ padding: '8px 24px', borderRadius: '8px', display: 'inline-flex', alignItems: 'center', gap: '8px' }}
                  disabled={dryDockSubmitting}
                >
                  <i className="fa-solid fa-floppy-disk" />
                  {dryDockSubmitting ? 'Saving...' : 'Save'}
                </button>
              </div>
            </div>
          )}

          {/* Notifications Modal */}
          {activeModal === 'notifications' && (
            <div id="modal-notifications" className="modal show" style={{ maxWidth: '540px' }}>
              <div className="mhdr">
                <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                  <i className="fa-solid fa-bell" style={{ color: 'var(--brand)', fontSize: '18px' }}></i>
                  <h3 style={{ fontSize: '16px' }}>Notifications</h3>
                </div>
                <button className="tbtn" style={{ borderRadius: '50%', width: '32px', height: '32px', padding: 0, justifyContent: 'center' }} onClick={closeModal}>
                  <i className="fa-solid fa-times"></i>
                </button>
              </div>
              <div className="mbody" style={{ padding: '10px 25px' }}>
                <div className="notif-list">
                  <div className="notif-item">
                    <div className="notif-icon-box red"><i className="fa-solid fa-gavel"></i></div>
                    <div className="notif-content">
                      <div className="notif-title">Legal escalation requires immediate action</div>
                      <div className="notif-time">2 hours ago</div>
                    </div>
                  </div>
                  <div className="notif-item">
                    <div className="notif-icon-box gold"><i className="fa-solid fa-dollar-sign"></i></div>
                    <div className="notif-content">
                      <div className="notif-title">Budget approval SLA due today — STCW Training $45K</div>
                      <div className="notif-time">4 hours ago</div>
                    </div>
                  </div>
                  <div className="notif-item">
                    <div className="notif-icon-box blue"><i className="fa-solid fa-file-lines"></i></div>
                    <div className="notif-content">
                      <div className="notif-title">Q1 Safety Report ready for your review</div>
                      <div className="notif-time">1 day ago</div>
                    </div>
                  </div>
                  <div className="notif-item">
                    <div className="notif-icon-box green"><i className="fa-solid fa-check"></i></div>
                    <div className="notif-content">
                      <div className="notif-title">DPA monthly report submitted — no escalations</div>
                      <div className="notif-time">2 days ago</div>
                    </div>
                  </div>
                  <div className="notif-item">
                    <div className="notif-icon-box teal"><i className="fa-solid fa-robot"></i></div>
                    <div className="notif-content">
                      <div className="notif-title">AI weekly digest: 3 cost-saving recommendations</div>
                      <div className="notif-time">3 days ago</div>
                    </div>
                  </div>
                </div>
              </div>
              <div className="mfoot" style={{ padding: '15px 25px', background: 'var(--card2)', borderTop: '1px solid var(--border)' }}>
                <button className="tbtn" style={{ padding: '8px 16px', borderRadius: '8px' }} onClick={closeModal}>Close</button>
                <button className="tbtn pri" style={{ padding: '8px 20px', borderRadius: '8px', marginLeft: 'auto' }} onClick={closeModal}>Mark All Read</button>
              </div>
            </div>
          )}
        </div>
      )}
      {/* TOAST NOTIFICATION */}
      {toast && (
        <div className={`toast-popup ${toast.type}`}>
          <i className={`fa-solid ${toast.type === 'success' ? 'fa-circle-check' : 'fa-circle-exclamation'}`}></i>
          <span>{toast.message}</span>
        </div>
      )}
      <CrewChangeActionModal
        open={Boolean(detailCcId)}
        crewChangeId={detailCcId}
        mode="manager"
        onClose={() => setDetailCcId('')}
        onChanged={() => setPhase1RefreshTick((n) => n + 1)}
      />
    </div>
  );
};

export default FleetDirectorPortal;
