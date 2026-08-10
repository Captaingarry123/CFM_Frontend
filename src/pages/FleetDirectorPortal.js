import React, { useState, useEffect, useRef, useCallback } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api, getFullApiUrl } from '../utils/api';
import './FleetDirectorPortal.css';
import { CollapsibleNotice } from './DPAPortalModals';
import { CmFleetVesselsDatabaseScreen } from './CmFleetVesselsDatabaseScreen';
import PortalLogoutButton from '../components/PortalLogoutButton';
import PortalSidebarLogo from '../components/PortalSidebarLogo';
import {
  fetchCrewChangesForTab,
  paintCrewChangeTable,
  paintLoadingTable as paintCcLoading,
  paintApprovalTable,
  decideApproval,
} from '../services/crewChangeWiring';
import {
  loadCertificates,
  paintCertificatesTable,
  paintLoadingTable as paintCertLoading,
  computeCertificateStats,
} from '../services/assignmentsWiring';
import { listApprovals } from '../services/crewChangesApi';

const FleetDirectorPortal = () => {
  const { user, logout, setUser } = useAuth();
  const navigate = useNavigate();
  const [activeScreen, setActiveScreen] = useState('dashboard');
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
  const [vesselLocations, setVesselLocations] = useState([]);
  const [locationNames, setLocationNames] = useState({});
  const [vesselMapLoading, setVesselMapLoading] = useState(false);
  const [vesselPage, setVesselPage] = useState(1);
  const [vesselStats, setVesselStats] = useState([]);
  const [vesselStatsLoading, setVesselStatsLoading] = useState(false);
  const [expandedFleetVesselId, setExpandedFleetVesselId] = useState(null);
  const [phase1RefreshTick, setPhase1RefreshTick] = useState(0);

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

  const fetchVesselLocations = async ({ silent = false } = {}) => {
    try {
      if (!silent) setVesselMapLoading(true);
      const response = await api.get('/admin/vessels/locations');
      const fetchedLocations = response.data.locations || [];
      setVesselLocations(fetchedLocations);

      const names = { ...locationNamesRef.current };
      for (let i = 0; i < fetchedLocations.length; i += 1) {
        const loc = fetchedLocations[i];
        if (!Number.isFinite(Number(loc.latitude)) || !Number.isFinite(Number(loc.longitude))) continue;

        const locationKey = `${loc.latitude},${loc.longitude}`;
        if (!names[locationKey]) {
          names[locationKey] = await getLocationName(loc.latitude, loc.longitude);
        }

        if (i < fetchedLocations.length - 1) {
          await new Promise((resolve) => setTimeout(resolve, 250));
        }
      }
      setLocationNames(names);
    } catch (error) {
      setVesselLocations([]);
      setLocationNames({});
    } finally {
      if (!silent) setVesselMapLoading(false);
    }
  };

  useEffect(() => {
    fetchVesselLocations({ silent: activeScreen !== 'worldmap' });
  }, [activeScreen]);

  useEffect(() => {
    fetchVesselLocations({ silent: activeScreen !== 'worldmap' });

    const interval = setInterval(() => {
      fetchVesselLocations({ silent: activeScreen !== 'worldmap' });
    }, 15000);

    const handleWindowFocus = () => {
      fetchVesselLocations({ silent: activeScreen !== 'worldmap' });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchVesselLocations({ silent: activeScreen !== 'worldmap' });
      }
    };

    window.addEventListener('focus', handleWindowFocus);
    document.addEventListener('visibilitychange', handleVisibilityChange);

    return () => {
      clearInterval(interval);
      window.removeEventListener('focus', handleWindowFocus);
      document.removeEventListener('visibilitychange', handleVisibilityChange);
    };
  }, [activeScreen]);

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
    setActiveScreen(screenId);
    window.scrollTo(0, 0);
  };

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
  const fetchVesselStats = useCallback(async () => {
    try {
      setVesselStatsLoading(true);
      const res = await api.get('/client/crewing/fleet-vessels-stats');
      setVesselStats(res.data?.vessels || []);
    } catch {
      showToast('Failed to load fleet vessels stats', 'error');
    } finally {
      setVesselStatsLoading(false);
    }
  }, []);

  useEffect(() => {
    if (activeScreen === 'dashboard' || activeScreen === 'fleet-vessels') {
      fetchVesselStats();
    }
  }, [activeScreen, fetchVesselStats]);

  // Phase 1 live fetch — crew changes / certificates / approvals (tables only)
  useEffect(() => {
    let cancelled = false;

    const paint = async () => {
      if (activeScreen === 'crew-changes') {
        const panel = document.getElementById('sc-crew-changes')?.querySelector('.tp.active')
          || document.getElementById('sc-crew-changes');
        if (!panel) return;
        paintCcLoading(panel, 'Loading crew changes…');
        try {
          const tab = activeTabs['cc-tabs'];
          const map = { 0: 'upcoming', 1: 'upcoming', 2: 'upcoming', 3: 'completed' };
          let items = await fetchCrewChangesForTab(map[tab] || 'upcoming');
          if (cancelled) return;
          const today = new Date();
          today.setHours(0, 0, 0, 0);
          if (tab === 0) {
            items = items.filter((c) => {
              if (!c.targetDate) return false;
              const d = new Date(c.targetDate);
              return d < today && !['completed', 'cancelled'].includes(String(c.status || '').toLowerCase());
            });
          } else if (tab === 1) {
            const in30 = new Date(today);
            in30.setDate(in30.getDate() + 30);
            items = items.filter((c) => {
              if (!c.targetDate) return true;
              const d = new Date(c.targetDate);
              return d >= today && d <= in30;
            });
          } else if (tab === 2) {
            const in30 = new Date(today);
            in30.setDate(in30.getDate() + 30);
            const in90 = new Date(today);
            in90.setDate(in90.getDate() + 90);
            items = items.filter((c) => {
              if (!c.targetDate) return false;
              const d = new Date(c.targetDate);
              return d > in30 && d <= in90;
            });
          }
          paintCrewChangeTable(panel, items);
        } catch (err) {
          console.error('[FleetDir] crew-changes load failed', err);
          if (!cancelled) paintCcLoading(panel, 'Failed to load crew changes.');
        }
        return;
      }

      if (activeScreen === 'certificates') {
        const panel = document.getElementById('sc-certificates');
        if (!panel) return;
        paintCertLoading(panel, 'Loading certificates…');
        try {
          const certs = await loadCertificates();
          if (cancelled) return;
          const stats = computeCertificateStats(certs);
          panel.querySelectorAll('.sc .sv').forEach((el) => {
            const label = el.closest('.sc')?.querySelector('.sl')?.textContent?.toLowerCase() || '';
            if (label.includes('total')) el.textContent = String(stats.total);
            if (label.includes('valid')) el.textContent = String(stats.valid);
            if (label.includes('expiring')) el.textContent = String(stats.expiring30);
            if (label.includes('expired')) el.textContent = String(stats.expired);
          });
          paintCertificatesTable(panel, certs);
        } catch (err) {
          console.error('[FleetDir] certificates load failed', err);
          if (!cancelled) paintCertLoading(panel, 'Failed to load certificates.');
        }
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
          const res = await listApprovals({
            status: statusMap[tab],
            type: 'crew_change',
            mineOnly: 'false',
          });
          if (cancelled) return;
          const items = res?.data?.data || res?.data?.approvals || [];
          paintApprovalTable(panel, items);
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

  // Activate Approve / Reject / View on painted tables
  useEffect(() => {
    const root = document.getElementById('sc-approvals')
      || document.getElementById('sc-crew-changes')
      || document.querySelector('.portal-body, .main, #root');
    if (!root) return undefined;

    const onClick = (event) => {
      const actionBtn = event.target.closest('[data-approval-act]');
      if (actionBtn) {
        event.preventDefault();
        const quickAct = actionBtn.getAttribute('data-approval-act');
        const approvalId =
          actionBtn.getAttribute('data-approval-id')
          || actionBtn.closest('tr')?.getAttribute('data-approval-id')
          || '';
        if (quickAct !== 'approved' && quickAct !== 'rejected') return;
        (async () => {
          try {
            actionBtn.disabled = true;
            await decideApproval(approvalId, quickAct);
            setPhase1RefreshTick((n) => n + 1);
          } catch (err) {
            console.error('[FleetDir] approval action failed', err);
            showToast(err?.response?.data?.message || 'Approval action failed', 'error');
          } finally {
            actionBtn.disabled = false;
          }
        })();
        return;
      }

      const viewBtn = event.target.closest('[data-cc-view]');
      if (viewBtn) {
        event.preventDefault();
        const id = viewBtn.getAttribute('data-cc-view');
        if (id) showToast(`Opening crew change ${id}`, 'info');
      }
    };

    document.addEventListener('click', onClick);
    return () => document.removeEventListener('click', onClick);
  }, []);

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
            <span className="nb bl">47</span>
          </div>
          <div className={`ni ${activeScreen === 'vessel-drilldown' ? 'active' : ''}`} onClick={() => nav('vessel-drilldown')} title="Vessel Drill-Down">
            <i className="fa-solid fa-magnifying-glass-chart"></i>
            <span className="ni-text">Vessel Drill-Down</span>
          </div>
          <div className={`ni ${activeScreen === 'crew-changes' ? 'active' : ''}`} onClick={() => nav('crew-changes')} title="Crew Changes">
            <i className="fa-solid fa-people-arrows"></i>
            <span className="ni-text">Crew Changes</span>
            <span className="nb">8</span>
          </div>
          <div className={`ni ${activeScreen === 'approvals' ? 'active' : ''}`} onClick={() => nav('approvals')} title="Approvals">
            <i className="fa-solid fa-stamp"></i>
            <span className="ni-text">Approvals</span>
            <span className="nb">7</span>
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
            <span className="nb t">96.4%</span>
          </div>
          <div className={`ni ${activeScreen === 'rotation' ? 'active' : ''}`} onClick={() => nav('rotation')} title="Rotation Planning">
            <i className="fa-solid fa-rotate"></i>
            <span className="ni-text">Rotation Planning</span>
          </div>
          <div className={`ni ${activeScreen === 'dry-dock' ? 'active' : ''}`} onClick={() => nav('dry-dock')} title="Dry Dock Schedule">
            <i className="fa-solid fa-wrench"></i>
            <span className="ni-text">Dry Dock Schedule</span>
            <span className="nb g">4</span>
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
            <span className="nb">37</span>
          </div>

          {!sidebarCollapsed && <div className="sbl">Admin</div>}
          <div className={`ni ${activeScreen === 'reports' ? 'active' : ''}`} onClick={() => nav('reports')} title="Reports">
            <i className="fa-solid fa-file-lines"></i>
            <span className="ni-text">Reports</span>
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
              <div className="sc c5" onClick={() => nav('crew-changes')}><div className="si" style={{ background: 'rgba(232,69,69,.14)', color: 'var(--danger)' }}><i className="fa-solid fa-people-arrows"></i></div><div className="sl">CREW CHANGES DUE</div><div className="sv" style={{ color: 'var(--gold)' }}>38</div><div className="ss">Next 30 days · 8 overdue</div></div>
            </div>

            <div className="row">
              <div className="sc c5" onClick={() => nav('cii')}><div className="si" style={{ background: 'rgba(46,204,113,.14)', color: 'var(--success)' }}><i className="fa-solid fa-leaf"></i></div><div className="sl">CII AVG RATING</div><div className="sv" style={{ color: 'var(--success)' }}>B</div><div className="ss">38 A/B · 9 C · 0 D/E</div></div>
              <div className="sc c5" onClick={() => nav('psc')}><div className="si" style={{ background: 'rgba(46,204,113,.14)', color: 'var(--success)' }}><i className="fa-solid fa-shield"></i></div><div className="sl">PSC DETENTIONS</div><div className="sv" style={{ color: 'var(--success)' }}>0</div><div className="ss">YTD zero tolerance</div></div>
              <div className="sc c5" onClick={() => nav('certificates')}><div className="si" style={{ background: 'rgba(232,69,69,.14)', color: 'var(--danger)' }}><i className="fa-solid fa-certificate"></i></div><div className="sl">CERTS EXPIRING ≤30D</div><div className="sv" style={{ color: 'var(--danger)' }}>37</div><div className="ss">7 already expired</div></div>
              <div className="sc c5" onClick={() => nav('dry-dock')}><div className="si" style={{ background: 'rgba(26,143,227,.14)', color: 'var(--brand)' }}><i className="fa-solid fa-wrench"></i></div><div className="sl">DRY DOCK</div><div className="sv">4</div><div className="ss">2 scheduled · 2 emergency</div></div>
              <div className="sc c5" onClick={() => nav('approvals')}><div className="si" style={{ background: 'rgba(244,185,66,.14)', color: 'var(--gold)' }}><i className="fa-solid fa-stamp"></i></div><div className="sl">PENDING APPROVALS</div><div className="sv" style={{ color: 'var(--gold)' }}>7</div><div className="ss">3 crew change · 2 budget · 2 transfer</div></div>
            </div>

            <CollapsibleNotice className="al al-d"><i className="fa-solid fa-ship"></i> <strong>CRITICAL MANNING:</strong> MT Crimson Tide — 2 vacancies (C/O + Bosun) for 12 days. Below company standard. AI recommends cross-fleet transfer from MV Polar Explorer. <button className="tbtn danger" style={{ marginLeft: 'auto' }} onClick={() => openModal('approve-transfer')}>Assign Transfer</button></CollapsibleNotice>
            <CollapsibleNotice className="al al-w"><i className="fa-solid fa-clock"></i> <strong>OVERDUE CREW CHANGES:</strong> 8 crew changes overdue across 5 vessels. Longest: AB on MV Ocean Voyager (14 days past contract). <button className="tbtn gold" style={{ marginLeft: 'auto' }} onClick={() => nav('crew-changes')}>View All</button></CollapsibleNotice>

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
                  <tbody>
                    <tr><td><strong>MV Ocean Voyager</strong></td><td>Bulk</td><td>Bahamas</td><td><span className="b b-green">At Sea</span></td><td>N. Atlantic</td><td>22/23</td><td>96%</td><td><span className="b b-green">A</span></td><td>$8,270</td><td>Capt. O. Sokolov</td><td>N. Horvat</td><td>28 Apr</td><td><span className="b b-gold">1 vacancy</span></td><td><button className="tbtn" onClick={() => nav('vessel-drilldown')}>View</button></td></tr>
                    <tr><td><strong>MV Sea Guardian</strong></td><td>Container</td><td>Marshall Is.</td><td><span className="b b-green">At Sea</span></td><td>S. China Sea</td><td>24/24</td><td>100%</td><td><span className="b b-green">A</span></td><td>$8,830</td><td>Capt. E. Ramos</td><td>S. Jenkins</td><td>15 May</td><td>—</td><td><button className="tbtn" onClick={() => nav('vessel-drilldown')}>View</button></td></tr>
                    <tr><td><strong>MT Crimson Tide</strong></td><td>Tanker</td><td>Panama</td><td><span className="b b-blue">Anchorage</span></td><td>Rotterdam</td><td>25/27</td><td style={{ color: 'var(--danger)' }}>93%</td><td><span className="b b-gold">C</span></td><td>$10,400</td><td>Capt. M. Rossi</td><td>H. Nakamura</td><td><span style={{ color: 'var(--danger)' }}>OVERDUE</span></td><td><span className="b b-red">2 vacancies · 3 NCRs</span></td><td><button className="tbtn danger" onClick={() => openModal('approve-transfer')}>Urgent</button></td></tr>
                    <tr><td><strong>MV Polar Explorer</strong></td><td>Reefer</td><td>Bahamas</td><td><span className="b b-green">At Sea</span></td><td>Indian Ocean</td><td>20/20</td><td>100%</td><td><span className="b b-green">B</span></td><td>$7,200</td><td>Capt. L. Nielsen</td><td>N. Horvat</td><td>10 May</td><td>—</td><td><button className="tbtn" onClick={() => nav('vessel-drilldown')}>View</button></td></tr>
                    <tr><td><strong>MT Azure Gas</strong></td><td>Gas</td><td>Marshall Is.</td><td><span className="b b-green">At Sea</span></td><td>Pacific</td><td>30/30</td><td>100%</td><td><span className="b b-green">A</span></td><td>$11,500</td><td>Capt. J. Lee</td><td>H. Nakamura</td><td>22 May</td><td>—</td><td><button className="tbtn" onClick={() => nav('vessel-drilldown')}>View</button></td></tr>
                    <tr><td><strong>MT Desert Falcon</strong></td><td>Tanker</td><td>Panama</td><td><span className="b b-green">At Sea</span></td><td>Arabian Gulf</td><td>27/27</td><td>100%</td><td><span className="b b-gold">C</span></td><td>$9,930</td><td>Capt. K. Ali</td><td>H. Nakamura</td><td>05 May</td><td><span className="b b-gold">CII trending down</span></td><td><button className="tbtn" onClick={() => nav('vessel-drilldown')}>View</button></td></tr>
                    <tr><td><strong>MV Equinox</strong></td><td>Bulk</td><td>Liberia</td><td><span className="b b-gold">Dry Dock</span></td><td>Shanghai</td><td>5/22</td><td>23%</td><td><span className="b b-gray">N/A</span></td><td>$2,100</td><td>Capt. F. Silva</td><td>N. Horvat</td><td>—</td><td><span className="b b-blue">Dry dock — 17 crew redeployed</span></td><td><button className="tbtn" onClick={() => nav('dry-dock')}>DD Plan</button></td></tr>
                  </tbody></table></div>
                  <div style={{ textAlign: 'center', padding: '8px', color: 'var(--text2)', fontSize: '11px' }}>Showing 7 of 47 vessels · <a href="#" style={{ color: 'var(--brand)' }} onClick={(e) => e.preventDefault()}>Load All →</a></div>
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
                  <div className="tw"><table><thead><tr><th>Rank</th><th>Off-signer</th><th>On-signer</th><th>Port</th><th>Date</th><th>Status</th><th>Travel</th><th>Est. Cost</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td>C/O</td><td><em>Vacant</em></td><td>D. Kovac (transfer)</td><td>Rotterdam</td><td>20 Apr</td><td><span className="b b-gold">Pending Approval</span></td><td><span className="b b-blue">Booked</span></td><td>$2,400</td><td><button className="tbtn success" onClick={() => openModal('approve-transfer')}>Approve</button></td></tr>
                      <tr><td>Bosun</td><td><em>Vacant</em></td><td>R. Fernandez (pool)</td><td>Rotterdam</td><td>22 Apr</td><td><span className="b b-gold">Pending Approval</span></td><td><span className="b b-gold">Pending</span></td><td>$1,800</td><td><button className="tbtn success" onClick={() => openModal('approve-transfer')}>Approve</button></td></tr>
                      <tr><td>C/E</td><td>I. Petrov</td><td>S. Morozov</td><td>Rotterdam</td><td>28 Apr</td><td><span className="b b-blue">Planned</span></td><td><span className="b b-gray">Not booked</span></td><td>$3,200</td><td><button className="tbtn" onClick={() => openModal('crew-change')}>Edit</button></td></tr>
                    </tbody></table></div>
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
            <div className="sh"><div><h2>Crew Changes</h2><div className="sub">Fleet-wide crew change planning — 38 due in next 30 days, 8 overdue</div></div>
              <div className="sh-actions"><button className="tbtn success" onClick={() => openModal('crew-change')}><i className="fa-solid fa-plus"></i> Plan Crew Change</button></div>
            </div>
            <div className="tabs">
              <button className={`tb ${activeTabs['cc-tabs'] === 0 ? 'active' : ''}`} onClick={() => switchTab('cc-tabs', 0)}>Overdue (8)</button>
              <button className={`tb ${activeTabs['cc-tabs'] === 1 ? 'active' : ''}`} onClick={() => switchTab('cc-tabs', 1)}>Due ≤30 Days (38)</button>
              <button className={`tb ${activeTabs['cc-tabs'] === 2 ? 'active' : ''}`} onClick={() => switchTab('cc-tabs', 2)}>Upcoming 30-90 Days</button>
              <button className={`tb ${activeTabs['cc-tabs'] === 3 ? 'active' : ''}`} onClick={() => switchTab('cc-tabs', 3)}>Completed (Q1)</button>
            </div>
            <div className="tab-panels" id="cc-tabs">
              <div className={`tp ${activeTabs['cc-tabs'] === 0 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3 style={{ color: 'var(--danger)' }}><i className="fa-solid fa-triangle-exclamation"></i> Overdue Crew Changes</h3></div>
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Rank</th><th>Crew Member</th><th>Contract End</th><th>Days Overdue</th><th>Relief Status</th><th>Reason for Delay</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td>MT Crimson Tide</td><td>C/O</td><td><em>Vacant — previous resigned</em></td><td>10 Apr</td><td style={{ color: 'var(--danger)' }}><strong>12 days</strong></td><td><span className="b b-gold">Transfer pending</span></td><td>Resignation mid-contract</td><td><button className="tbtn success" onClick={() => openModal('approve-transfer')}>Approve Transfer</button></td></tr>
                      <tr><td>MT Crimson Tide</td><td>Bosun</td><td><em>Vacant — medical repatriation</em></td><td>10 Apr</td><td style={{ color: 'var(--danger)' }}><strong>12 days</strong></td><td><span className="b b-gold">Pool candidate ready</span></td><td>Medical emergency</td><td><button className="tbtn success" onClick={() => openModal('approve-transfer')}>Approve Assignment</button></td></tr>
                      <tr><td>MV Ocean Voyager</td><td>AB</td><td>J. Dela Cruz</td><td>08 Apr</td><td style={{ color: 'var(--danger)' }}><strong>14 days</strong></td><td><span className="b b-blue">Relief identified</span></td><td>Travel visa delay</td><td><button className="tbtn" onClick={() => openModal('crew-change')}>Expedite</button></td></tr>
                    </tbody></table></div>
                  <div style={{ textAlign: 'center', padding: '8px', color: 'var(--text2)', fontSize: '11px' }}>Showing 3 of 8 overdue</div>
                </div>
              </div>
              <div className={`tp ${activeTabs['cc-tabs'] === 1 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Due Within 30 Days</h3></div>
                  <div className="fbar"><select className="fsel" defaultValue="All Vessels"><option>All Vessels</option><option>Bulk Carriers</option><option>Tankers</option><option>Containers</option><option>Gas</option></select><select className="fsel" defaultValue="All Ranks"><option>All Ranks</option><option>Officers</option><option>Ratings</option></select></div>
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Rank</th><th>Off-signer</th><th>Contract End</th><th>On-signer</th><th>Port</th><th>Travel</th><th>Est. Cost</th><th>Status</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td>MV Sea Guardian</td><td>2/E</td><td>W. Wang</td><td>28 Apr</td><td>P. Villanueva</td><td>Shanghai</td><td><span className="b b-green">Booked</span></td><td>$2,800</td><td><span className="b b-green">Confirmed</span></td><td><button className="tbtn">View</button></td></tr>
                      <tr><td>MT Desert Falcon</td><td>AB</td><td>M. Tariq</td><td>05 May</td><td>A. Aguilar</td><td>Antwerp</td><td><span className="b b-gold">Pending</span></td><td>$1,600</td><td><span className="b b-blue">Planned</span></td><td><button className="tbtn" onClick={() => openModal('crew-change')}>Edit</button></td></tr>
                      <tr><td>MV Polar Explorer</td><td>Cook</td><td>L. Mendoza</td><td>10 May</td><td>TBD</td><td>Busan</td><td><span className="b b-gray">Not booked</span></td><td>$2,100</td><td><span className="b b-gold">Needs On-signer</span></td><td><button className="tbtn success" onClick={() => openModal('crew-change')}>Assign</button></td></tr>
                    </tbody></table></div>
                  <div style={{ textAlign: 'center', padding: '8px', color: 'var(--text2)', fontSize: '11px' }}>Showing 3 of 38 due</div>
                </div>
              </div>
              <div className={`tp ${activeTabs['cc-tabs'] === 2 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Upcoming 30-90 Days</h3></div>
                  <div className="row"><div className="sc c3"><div className="sl">TOTAL DUE</div><div className="sv">84</div><div className="ss">30-90 day window</div></div><div className="sc c3"><div className="sl">RELIEF IDENTIFIED</div><div className="sv" style={{ color: 'var(--success)' }}>62</div><div className="ss">74% coverage</div></div><div className="sc c3"><div className="sl">NEEDS PLANNING</div><div className="sv" style={{ color: 'var(--gold)' }}>22</div><div className="ss">No relief assigned yet</div></div></div>
                </div>
              </div>
              <div className={`tp ${activeTabs['cc-tabs'] === 3 ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Completed Crew Changes — Q1 2026</h3></div>
                  <div className="row"><div className="sc c4"><div className="sl">TOTAL COMPLETED</div><div className="sv">142</div></div><div className="sc c4"><div class="sl">ON-TIME</div><div className="sv" style={{ color: 'var(--success)' }}>126</div><div className="ss">89%</div></div><div className="sc c4"><div className="sl">DELAYED</div><div className="sv" style={{ color: 'var(--gold)' }}>12</div><div className="ss">8.5%</div></div><div className="sc c4"><div className="sl">CANCELLED</div><div className="sv">4</div><div className="ss">2.8%</div></div></div>
                </div>
              </div>
            </div>
          </div>

          {/* SCREEN 5: APPROVALS CENTER */}
          <div className={`screen ${activeScreen === 'approvals' ? 'active' : ''}`} id="sc-approvals">
            <div className="sh"><div><h2>Approvals</h2><div className="sub">Items requiring Fleet Director authorization — budget ≤$10K, crew changes, transfers, operational</div></div>
              <div className="sh-actions"><span className="b b-blue">7 Pending</span></div>
            </div>
            <div className="tabs">
              <button className={`tb ${activeTabs['ap-tabs'] === 0 ? 'active' : ''}`} onClick={() => switchTab('ap-tabs', 0)}>Pending (7)</button>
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
            <div className="card"><div className="tw"><table><thead><tr><th>Vessel</th><th>Master</th><th>Nationality</th><th>Experience</th><th>Joined Vessel</th><th>Contract End</th><th>PSC Record</th><th>KPI Score</th><th>Status</th><th>Actions</th></tr></thead>
              <tbody>
                <tr><td>MV Ocean Voyager</td><td><strong>Capt. O. Sokolov</strong></td><td>Russia</td><td>18 yrs</td><td>10 Jan 2026</td><td>10 Oct 2026</td><td><span className="b b-green">0 detentions</span></td><td><span className="b b-green">94</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn">Profile</button> <button className="tbtn" onClick={() => openModal('master-eval')}>Evaluate</button></td></tr>
                <tr><td>MV Sea Guardian</td><td><strong>Capt. E. Ramos</strong></td><td>Philippines</td><td>15 yrs</td><td>01 Mar 2026</td><td>01 Dec 2026</td><td><span className="b b-green">0 detentions</span></td><td><span className="b b-green">97</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn">Profile</button> <button className="tbtn" onClick={() => openModal('master-eval')}>Evaluate</button></td></tr>
                <tr><td>MT Crimson Tide</td><td><strong>Capt. M. Rossi</strong></td><td>Greece</td><td>22 yrs</td><td>15 Oct 2025</td><td>15 Jul 2026</td><td><span className="b b-gold">3 deficiencies (Feb)</span></td><td><span className="b b-gold">79</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn">Profile</button> <button className="tbtn" onClick={() => openModal('master-eval')}>Evaluate</button></td></tr>
                <tr><td>MT Azure Gas</td><td><strong>Capt. J. Lee</strong></td><td>Japan</td><td>20 yrs</td><td>01 Feb 2026</td><td>01 Nov 2026</td><td><span className="b b-green">0 detentions</span></td><td><span className="b b-green">96</span></td><td><span className="b b-green">Active</span></td><td><button className="tbtn">Profile</button> <button className="tbtn" onClick={() => openModal('master-eval')}>Evaluate</button></td></tr>
              </tbody></table></div>
              <div style={{ textAlign: 'center', padding: '8px', color: 'var(--text2)', fontSize: '11px' }}>Showing 4 of 47 masters</div>
            </div>
          </div>

          {/* SCREEN 8: SUPERINTENDENTS */}
          <div className={`screen ${activeScreen === 'superintendents' ? 'active' : ''}`} id="sc-superintendents">
            <div className="sh"><div><h2>Superintendents</h2><div className="sub">Vessel group oversight — performance, workload, and vessel assignments</div></div>
              <div className="sh-actions"><button className="tbtn blue" onClick={() => openModal('assign-vessel')}><i className="fa-solid fa-plus"></i> Reassign Vessel</button></div>
            </div>
            <div className="card">
              <div className="tw"><table><thead><tr><th>Name</th><th>Segment</th><th>Vessels Assigned</th><th>Total Crew</th><th>Avg Manning</th><th>Open NCRs</th><th>PSC Deficiencies</th><th>Overdue Changes</th><th>Workload Score</th><th>KPI</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td><strong>Nikola Horvat</strong></td><td>Bulk Carriers</td><td>18</td><td>396</td><td>97%</td><td>1</td><td>2</td><td>3</td><td><span className="b b-gold">High</span></td><td><span className="b b-green">91</span></td><td><button className="tbtn">Details</button> <button className="tbtn blue" onClick={() => openModal('assign-vessel')}>Vessels</button></td></tr>
                  <tr><td><strong>Hiroshi Nakamura</strong></td><td>Tanker & Gas</td><td>19</td><td>520</td><td>96%</td><td>4</td><td>5</td><td>3</td><td><span className="b b-red">Overloaded</span></td><td><span className="b b-gold">78</span></td><td><button className="tbtn">Details</button> <button className="tbtn blue" onClick={() => openModal('assign-vessel')}>Vessels</button></td></tr>
                  <tr><td><strong>Sarah Jenkins</strong></td><td>Container</td><td>10</td><td>240</td><td>98%</td><td>0</td><td>1</td><td>1</td><td><span className="b b-green">Normal</span></td><td><span className="b b-green">95</span></td><td><button className="tbtn">Details</button> <button className="tbtn blue" onClick={() => openModal('assign-vessel')}>Vessels</button></td></tr>
                </tbody></table></div>
            </div>
            <div className="ai-panel" style={{ marginTop: '14px' }}><div className="ai-label"><i className="fa-solid fa-robot"></i> AI WORKLOAD ANALYSIS</div>
              <p><strong>H. Nakamura is overloaded</strong> — 19 vessels (Tanker + Gas) with 4 open NCRs and 5 PSC deficiencies. AI recommends reassigning 3-4 Gas Carriers to a new Superintendent or splitting Tanker/Gas into separate groups. This would reduce his workload by 21% and improve response time for the high-value Gas Carrier segment.</p>
            </div>
          </div>

          {/* SCREEN 9: MANNING STATUS */}
          <div className={`screen ${activeScreen === 'manning' ? 'active' : ''}`} id="sc-manning">
            <div className="sh"><div><h2>Manning Status</h2><div className="sub">Fleet-wide manning matrix — 1,284 crew across 47 vessels</div></div></div>
            <div className="row">
              <div className="sc c4"><div className="sl">AUTHORIZED</div><div className="sv">1,332</div></div>
              <div className="sc c4"><div className="sl">FILLED</div><div className="sv">1,284</div></div>
              <div className="sc c4"><div className="sl">VACANCIES</div><div className="sv" style={{ color: 'var(--danger)' }}>48</div></div>
              <div className="sc c4"><div className="sl">FILL RATE</div><div className="sv">96.4%</div><div className="pb"><div className="pf o" style={{ width: '96%' }}></div></div></div>
            </div>
            <div className="card"><div className="ch"><h3>Vacancies by Rank</h3></div>
              <div className="tw"><table><thead><tr><th>Rank Category</th><th>Authorized</th><th>Filled</th><th>Vacant</th><th>Fill Rate</th><th>Critical?</th></tr></thead>
                <tbody>
                  <tr><td><strong>Masters</strong></td><td>47</td><td>47</td><td>0</td><td><span className="b b-green">100%</span></td><td>—</td></tr>
                  <tr><td><strong>Chief Officers</strong></td><td>47</td><td>45</td><td style={{ color: 'var(--danger)' }}>2</td><td><span className="b b-gold">96%</span></td><td><span className="b b-red">Yes — MT Crimson Tide</span></td></tr>
                  <tr><td><strong>Chief Engineers</strong></td><td>47</td><td>46</td><td>1</td><td><span className="b b-gold">98%</span></td><td>—</td></tr>
                  <tr><td><strong>2nd/3rd Officers</strong></td><td>141</td><td>134</td><td>7</td><td><span className="b b-gold">95%</span></td><td>—</td></tr>
                  <tr><td><strong>Ratings (Deck)</strong></td><td>376</td><td>362</td><td>14</td><td><span className="b b-gold">96%</span></td><td><span className="b b-gold">1 Bosun — MT Crimson Tide</span></td></tr>
                  <tr><td><strong>Ratings (Engine)</strong></td><td>235</td><td>228</td><td>7</td><td><span className="b b-gold">97%</span></td><td>—</td></tr>
                  <tr><td><strong>Catering</strong></td><td>141</td><td>135</td><td>6</td><td><span className="b b-gold">96%</span></td><td>—</td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/* SCREEN 10: ROTATION PLANNING */}
          <div className={`screen ${activeScreen === 'rotation' ? 'active' : ''}`} id="sc-rotation">
            <div className="sh"><div><h2>Rotation Planning</h2><div className="sub">Crew rotation schedules — optimize changes and reduce costs</div></div>
              <div className="sh-actions"><button className="tbtn blue"><i className="fa-solid fa-robot"></i> AI Optimize</button></div>
            </div>
            <div className="card"><div className="ch"><h3>Rotation Summary — Q2 2026</h3></div>
              <div className="row"><div className="sc c4"><div className="sl">PLANNED CHANGES</div><div className="sv">168</div></div><div className="sc c4"><div className="sl">RELIEF CONFIRMED</div><div className="sv" style={{ color: 'var(--success)' }}>124</div></div><div className="sc c4"><div className="sl">PENDING RELIEF</div><div className="sv" style={{ color: 'var(--gold)' }}>44</div></div><div className="sc c4"><div className="sl">EST. TRAVEL COST</div><div className="sv">$312K</div></div></div>
              <div className="ai-panel"><div className="ai-label"><i className="fa-solid fa-robot"></i> AI ROTATION OPTIMIZER</div>
                <p>AI identified 12 crew changes that can be consolidated to 3 hub ports (Shanghai, Rotterdam, Rotterdam). Potential savings: <strong>$18,400</strong> in travel costs. Recommend grouping: 6 changes at Shanghai (28-30 Apr), 4 at Rotterdam (22-25 Apr), 2 at Rotterdam (01-03 May).</p>
              </div>
            </div>
          </div>

          {/* SCREEN 11: DRY DOCK SCHEDULE */}
          <div className={`screen ${activeScreen === 'dry-dock' ? 'active' : ''}`} id="sc-dry-dock">
            <div className="sh"><div><h2>Dry Dock Schedule</h2><div className="sub">Vessels in/scheduled for dry dock — crew redeployment planning</div></div></div>
            <div className="card"><div className="ch"><h3>Current & Upcoming Dry Docks</h3></div>
              <div className="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Yard</th><th>Start</th><th>Est. End</th><th>Crew Status</th><th>Redeployed</th><th>On Standby</th><th>Budget</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td><strong>MV Equinox</strong></td><td>Bulk</td><td>Shanghai (Keppel)</td><td>05 Apr</td><td>05 May</td><td><span className="b b-blue">Skeleton crew (5)</span></td><td>17</td><td>0</td><td>$48K crew</td><td><button className="tbtn" onClick={() => openModal('dd-plan')}>DD Plan</button></td></tr>
                  <tr><td><strong>MV Starlight</strong></td><td>Bulk</td><td>Qingdao (COSCO)</td><td>10 Apr</td><td>20 May</td><td><span className="b b-blue">Skeleton crew (4)</span></td><td>14</td><td>4</td><td>$52K crew</td><td><button className="tbtn" onClick={() => openModal('dd-plan')}>DD Plan</button></td></tr>
                  <tr><td><strong>MV Western Breeze</strong></td><td>Container</td><td>—</td><td>15 Jun (planned)</td><td>15 Jul</td><td><span className="b b-gray">Not started</span></td><td>—</td><td>—</td><td>Est. $44K</td><td><button className="tbtn" onClick={() => openModal('dd-plan')}>Plan</button></td></tr>
                </tbody></table></div>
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
                    Live updated {liveMapUpdatedAt}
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
            <div className="sh"><div><h2>Fleet OPEX</h2><div className="sub">Crew operating expenditure — budget vs actual, cost per vessel</div></div></div>
            <div className="row">
              <div className="sc c4"><div className="sl">Q1 BUDGET</div><div className="sv">$12.60M</div></div>
              <div className="sc c4"><div className="sl">Q1 ACTUAL</div><div className="sv">$12.17M</div></div>
              <div className="sc c4"><div className="sl">VARIANCE</div><div className="sv" style={{ color: 'var(--success)' }}>-$430K</div><div className="ss">3.4% under budget</div></div>
              <div className="sc c4"><div className="sl">AVG COST / VESSEL / DAY</div><div className="sv">$8,210</div><div className="ss">Target: $8,500</div></div>
            </div>
            <div className="card"><div className="ch"><h3>Top 5 Costliest Vessels</h3></div>
              <div className="tw"><table><thead><tr><th>#</th><th>Vessel</th><th>Type</th><th>Cost/Day</th><th>vs Fleet Avg</th><th>Main Driver</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td>1</td><td><strong>MT Azure Gas</strong></td><td>Gas</td><td>$11,500</td><td><span className="b b-red">+35%</span></td><td>LNG crew premium</td><td><button className="tbtn">Analyze</button></td></tr>
                  <tr><td>2</td><td><strong>MT Crimson Tide</strong></td><td>Tanker</td><td>$10,400</td><td><span className="b b-red">+22%</span></td><td>OT from vacancies</td><td><button className="tbtn">Analyze</button></td></tr>
                  <tr><td>3</td><td><strong>MT Desert Falcon</strong></td><td>Tanker</td><td>$9,930</td><td><span className="b b-gold">+17%</span></td><td>Tanker allowances</td><td><button className="tbtn">Analyze</button></td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/* SCREEN 14: KPI DASHBOARD */}
          <div className={`screen ${activeScreen === 'kpi' ? 'active' : ''}`} id="sc-kpi">
            <div className="sh"><div><h2>KPI Dashboard</h2><div className="sub">Fleet Director performance metrics — quarterly targets</div></div></div>
            <div className="card"><div className="tw"><table><thead><tr><th>KPI</th><th>Target</th><th>Actual</th><th>Variance</th><th>Trend</th><th>Status</th><th>Responsible</th></tr></thead>
              <tbody>
                <tr><td><strong>Fleet Utilization</strong></td><td>95%</td><td>94.7%</td><td>-0.3%</td><td>→</td><td><span className="b b-gold">Near</span></td><td>Fleet Director</td></tr>
                <tr><td><strong>Manning Level</strong></td><td>98%</td><td>96.4%</td><td>-1.6%</td><td>→</td><td><span className="b b-gold">Below</span></td><td>Crewing Manager</td></tr>
                <tr><td><strong>On-time Crew Changes</strong></td><td>95%</td><td>89%</td><td>-6%</td><td>↓</td><td><span className="b b-red">Action Needed</span></td><td>Crewing Manager</td></tr>
                <tr><td><strong>Fleet OPEX vs Budget</strong></td><td>≤100%</td><td>96.6%</td><td>-3.4%</td><td>↓</td><td><span className="b b-green">Under Budget</span></td><td>Fleet Director</td></tr>
                <tr><td><strong>CII Fleet Average</strong></td><td>B or better</td><td>B</td><td>—</td><td>→</td><td><span className="b b-green">On Target</span></td><td>Technical Mgr</td></tr>
                <tr><td><strong>PSC Detentions</strong></td><td>0</td><td>0</td><td>0</td><td>→</td><td><span className="b b-green">Clean</span></td><td>Superintendents</td></tr>
                <tr><td><strong>Vessel Ranking Avg Score</strong></td><td>≥85</td><td>88.2</td><td>+3.2</td><td>↑</td><td><span className="b b-green">Above</span></td><td>Fleet Director</td></tr>
                <tr><td><strong>Certificate Compliance</strong></td><td>100%</td><td>97.2%</td><td>-2.8%</td><td>→</td><td><span className="b b-gold">7 expired</span></td><td>Crewing Manager</td></tr>
              </tbody></table></div></div>
          </div>

          {/* SCREEN 15: CII / EEXI */}
          <div className={`screen ${activeScreen === 'cii' ? 'active' : ''}`} id="sc-cii">
            <div className="sh"><div><h2>CII / EEXI Compliance</h2><div className="sub">Carbon Intensity Indicator — fleet environmental performance</div></div></div>
            <div className="row">
              <div className="sc c5"><div className="sl">A RATING</div><div className="sv" style={{ color: 'var(--success)' }}>18</div></div>
              <div className="sc c5"><div className="sl">B RATING</div><div className="sv" style={{ color: 'var(--success)' }}>20</div></div>
              <div className="sc c5"><div className="sl">C RATING</div><div className="sv" style={{ color: 'var(--gold)' }}>9</div></div>
              <div className="sc c5"><div className="sl">D RATING</div><div className="sv" style={{ color: 'var(--danger)' }}>0</div></div>
              <div className="sc c5"><div className="sl">TRENDING DOWN</div><div className="sv" style={{ color: 'var(--danger)' }}>3</div></div>
            </div>
            <div className="card"><div className="ch"><h3>Vessels Requiring CII Attention</h3></div>
              <div className="tw"><table><thead><tr><th>Vessel</th><th>Current CII</th><th>Trend</th><th>Predicted 2026</th><th>Action Required</th><th>Owner</th></tr></thead>
                <tbody>
                  <tr><td><strong>MT Desert Falcon</strong></td><td><span className="b b-gold">C</span></td><td>↓ C→D</td><td><span className="b b-red">D</span></td><td>Slow steaming order + hull cleaning</td><td>H. Nakamura</td></tr>
                  <tr><td><strong>MV Equinox</strong></td><td><span className="b b-gold">C</span></td><td>→</td><td><span className="b b-gold">C</span></td><td>Propeller polishing scheduled (dry dock)</td><td>N. Horvat</td></tr>
                  <tr><td><strong>MT Crimson Tide</strong></td><td><span className="b b-gold">C</span></td><td>↓ C→D</td><td><span className="b b-red">D</span></td><td>Engine tuning + speed reduction</td><td>H. Nakamura</td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/* SCREEN 16: PSC READINESS */}
          <div className={`screen ${activeScreen === 'psc' ? 'active' : ''}`} id="sc-psc">
            <div className="sh"><div><h2>PSC Readiness</h2><div className="sub">Port State Control inspection preparedness — fleet-wide</div></div></div>
            <div className="row"><div className="sc c4"><div className="sl">INSPECTIONS YTD</div><div className="sv">12</div></div><div className="sc c4"><div className="sl">DEFICIENCIES</div><div className="sv" style={{ color: 'var(--gold)' }}>8</div></div><div className="sc c4"><div className="sl">DETENTIONS</div><div className="sv" style={{ color: 'var(--success)' }}>0</div></div><div className="sc c4"><div className="sl">HIGH RISK VESSELS</div><div className="sv" style={{ color: 'var(--danger)' }}>2</div></div></div>
            <div className="card"><div className="ch"><h3>PSC Risk Assessment</h3></div>
              <div className="tw"><table><thead><tr><th>Vessel</th><th>Flag</th><th>Last PSC</th><th>Deficiencies</th><th>Risk Score</th><th>Next Port</th><th>Readiness</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td><strong>MT Crimson Tide</strong></td><td>Panama</td><td>15 Feb 2026</td><td>3</td><td><span className="b b-gold">Medium (62)</span></td><td>Rotterdam</td><td><span className="b b-gold">Action Needed</span></td><td><button className="tbtn gold">Prep Checklist</button></td></tr>
                  <tr><td><strong>MT Desert Falcon</strong></td><td>Panama</td><td>28 Jan 2026</td><td>2</td><td><span className="b b-gold">Medium (48)</span></td><td>Antwerp</td><td><span className="b b-blue">In Progress</span></td><td><button className="tbtn">Prep Checklist</button></td></tr>
                  <tr><td><strong>MV Ocean Voyager</strong></td><td>Bahamas</td><td>10 Mar 2026</td><td>1</td><td><span className="b b-green">Low (28)</span></td><td>Rotterdam</td><td><span className="b b-green">Ready</span></td><td><button className="tbtn">View</button></td></tr>
                </tbody></table></div>
            </div>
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
            <div className="sh"><div><h2>Certificates</h2><div className="sub">Fleet-wide crew certification status — 37 expiring within 30 days</div></div></div>
            <div className="row"><div className="sc c4"><div className="sl">TOTAL CERTIFICATES</div><div className="sv">4,820</div></div><div className="sc c4"><div className="sl">VALID</div><div className="sv" style={{ color: 'var(--success)' }}>4,776</div></div><div className="sc c4"><div className="sl">EXPIRING ≤30D</div><div className="sv" style={{ color: 'var(--gold)' }}>37</div></div><div className="sc c4"><div className="sl">EXPIRED</div><div className="sv" style={{ color: 'var(--danger)' }}>7</div></div></div>
            <div className="card"><div className="ch"><h3>Expired & Expiring Certificates</h3></div>
              <div className="fbar"><select className="fsel" defaultValue="All Status"><option>All Status</option><option>Expired</option><option>Expiring ≤30 days</option></select><select className="fsel" defaultValue="All Vessels"><option>All Vessels</option><option>MT Crimson Tide</option><option>MV Ocean Voyager</option></select></div>
              <div className="tw"><table><thead><tr><th>Crew</th><th>Rank</th><th>Vessel</th><th>Certificate</th><th>Expiry</th><th>Days Left</th><th>Status</th><th>Renewal Plan</th><th>Actions</th></tr></thead>
                <tbody>
                  <tr><td>R. Sharma</td><td>3/O</td><td>MT Crimson Tide</td><td>ECDIS Type-Specific</td><td>10 Jan 2026</td><td style={{ color: 'var(--danger)' }}>Expired</td><td><span className="b b-red">Expired</span></td><td><span className="b b-gold">Training scheduled</span></td><td><button className="tbtn danger">Urgent</button></td></tr>
                  <tr><td>R. Sharma</td><td>3/O</td><td>MT Crimson Tide</td><td>STCW COC</td><td>18 May 2026</td><td style={{ color: 'var(--gold)' }}>26</td><td><span className="b b-gold">Expiring</span></td><td><span className="b b-blue">Planned</span></td><td><button className="tbtn">Schedule</button></td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/* SCREEN 19: REPORTS */}
          <div className={`screen ${activeScreen === 'reports' ? 'active' : ''}`} id="sc-reports">
            <div className="sh"><div><h2>Reports</h2><div className="sub">Generate fleet reports for MD and board</div></div>
              <div className="sh-actions"><button className="tbtn blue"><i className="fa-solid fa-magic-wand-sparkles"></i> AI Generate Report</button></div>
            </div>
            <div className="card"><div className="ch"><h3>Generate Report</h3></div>
              <div className="fg">
                <div className="fgroup"><label>Report Type</label><select className="fc" defaultValue="Weekly Fleet Summary"><option>Weekly Fleet Summary</option><option>Monthly Operations Report</option><option>Crew Change Report</option><option>Manning Status Report</option><option>Cost Analysis Report</option><option>PSC Readiness Report</option><option>CII Fleet Report</option></select></div>
                <div className="fgroup"><label>Period</label><select className="fc" defaultValue="This Week"><option>This Week</option><option>This Month</option><option>Q2 2026</option><option>Q1 2026</option><option>Custom</option></select></div>
                <div className="fgroup"><label>Prepared By</label><select className="fc" defaultValue="Marcus Sterling — Fleet Director"><option>Marcus Sterling — Fleet Director</option><option>Julian Vance — Crewing Manager</option><option>System Auto-generated</option></select></div>
                <div className="fgroup"><label>Submitted To</label><select className="fc" defaultValue="Alistair Reed — Managing Director"><option>Alistair Reed — Managing Director</option><option>Board of Directors</option><option>HR Director</option><option>DPA</option></select></div>
                <div className="fgroup"><label>Include Sections</label><select className="fc" defaultValue="Fleet Status Summary"><option>Fleet Status Summary</option><option>Manning & Crew Changes</option><option>Cost Analysis</option><option>CII / Environmental</option><option>PSC & Safety</option><option>Vessel Ranking</option></select></div>
                <div className="fgroup"><label>Format</label><select className="fc" defaultValue="PDF + DOCX"><option>PDF + DOCX</option><option>PDF Only</option><option>PowerPoint</option></select></div>
              </div>
              <div style={{ marginTop: '14px', display: 'flex', gap: '8px' }}><button className="tbtn pri"><i className="fa-solid fa-magic-wand-sparkles"></i> Generate</button><button className="tbtn"><i className="fa-solid fa-eye"></i> Preview</button></div>
            </div>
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

          {/* Vessel Assignment Modal */}
          {activeModal === 'assign-vessel' && (
            <div id="modal-assign-vessel" className="modal show">
              <div className="mhdr"><h3><i className="fa-solid fa-sitemap" style={{ color: 'var(--accent2)' }}></i> Reassign Vessel to Superintendent</h3><button className="tbtn" onClick={closeModal}><i className="fa-solid fa-times"></i></button></div>
              <div className="mbody">
                <div className="fg">
                  <div className="fgroup"><label>Vessel</label><select className="fc"><option>Select vessel...</option><option>MT Azure Gas — Gas</option><option>MT Noble Gas — Gas</option><option>MT Arctic Pioneer — Gas</option></select></div>
                  <div className="fgroup"><label>Current Superintendent</label><input className="fc" value="Hiroshi Nakamura" readOnly /></div>
                  <div className="fgroup"><label>Reassign To</label><select className="fc"><option>Select new superintendent...</option><option>Nikola Horvat</option><option>Sarah Jenkins</option><option>New Hire (TBD)</option></select></div>
                  <div className="fgroup"><label>Effective Date</label><input className="fc" type="date" defaultValue="2026-05-01" /></div>
                  <div className="fgroup"><label>Reason</label><select className="fc" defaultValue="Workload rebalancing"><option>Workload rebalancing</option><option>Specialization change</option><option>Performance issue</option><option>Superintendent request</option></select></div>
                  <div className="fgroup" style={{ gridColumn: '1/-1' }}><label>Notes</label><textarea className="fc" rows="2" placeholder="Reason for reassignment..."></textarea></div>
                </div>
              </div>
              <div className="mfoot">
                <button className="tbtn" onClick={closeModal}>Cancel</button>
                <button className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Reassign</button>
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
    </div>
  );
};

export default FleetDirectorPortal;
