import React, { useEffect, useRef, useState } from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate } from "react-router-dom";
import { api } from "../utils/api";
import toast from "react-hot-toast";
import {
  ResponsiveContainer,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  Tooltip as RechartsTooltip,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid
} from "recharts";
import {
  Gauge,
  PieChart,
  ClipboardCheck,
  Network,
  FileText,
  Ship,
  Users,
  Globe,
  ShieldCheck,
  HardHat,
  Anchor,
  Target,
  Bot,
  Briefcase,
  History,
  Settings,
  ChevronLeft,
  ChevronRight,
  ChevronDown,
  LogOut,
  Search,
  AlertTriangle,
  Bell,
  Download,
  Gavel,
  DollarSign,
  BarChart3,
  ArrowRight,
  Crown,
  Check,
  Clock3,
  X,
  Eye,
  RefreshCcw,
  PenSquare,
  User,
  Camera,
  Mail,
  Phone,
  Building2,
  BadgeCheck,
  Calendar,
  AtSign,
  Sun,
  Moon
} from "lucide-react";
import "./MDDirectorPortal.css";
import { CollapsibleNotice } from "./DPAPortalModals";

const SCREEN_TITLES = {
  dashboard: 'Executive Dashboard',
  financials: 'Financial Overview',
  approvals: 'Approvals Center',
  'direct-reports': 'Direct Reports',
  'board-reports': 'Board Reports',
  'fleet-overview': 'Fleet Performance',
  'crew-overview': 'Crew Summary',
  worldmap: 'World Map',
  compliance: 'Compliance Status',
  safety: 'Safety & Incidents',
  psc: 'PSC Readiness',
  'kpi-targets': 'KPI & Targets',
  'ai-insights': 'AI Insights',
  strategy: 'Strategic Planning',
  'audit-log': 'Audit Log',
  settings: 'Settings',
  profile: 'Profile',
};

const MDDirectorPortal = () => {
  const { user, userType, logout, checkAuthStatus } = useAuth();
  const navigate = useNavigate();
  const portalScreenStorageKey = "mdDirectorPortal.activeScreen";
  const portalTabsStorageKey = "mdDirectorPortal.activeTabs";

  const resolveDisplayName = (u) => {
    const raw =
      u?.staffName ??
      u?.contactPerson ??
      u?.fullName ??
      u?.loginName ??
      u?.username ??
      (u?.firstName || u?.lastName ? `${u?.firstName || ''} ${u?.lastName || ''}` : '') ??
      u?.email ??
      '';
    const name = String(raw || '').trim();
    return name || 'User';
  };

  const resolveInitials = (u, displayName) => {
    const first = String(u?.firstName || '').trim();
    const last = String(u?.lastName || '').trim();
    if (first || last) {
      return `${first.charAt(0) || ''}${last.charAt(0) || ''}`.toUpperCase() || 'U';
    }
    const parts = String(displayName || '')
      .trim()
      .split(/\s+/)
      .filter(Boolean);
    const initials = `${parts[0]?.charAt(0) || ''}${parts[1]?.charAt(0) || ''}`.toUpperCase();
    return initials || 'U';
  };

  const resolveDisplayRole = (u) => {
    const raw = u?.staffDesignation ?? u?.designation ?? u?.role ?? '';
    const role = String(raw || '').trim();
    if (role) return role;
    if (u?.isStaff) return 'Staff';
    return 'User';
  };

  const displayName = resolveDisplayName(user);
  const displayRole = resolveDisplayRole(user);
  const displayInitials = resolveInitials(user, displayName);
  const profileImageUrl = user?.profileImageUrl || user?.photoUrl || '';
  const profileEmail = user?.email || '—';
  const profilePhone = user?.phone || user?.phoneNumber || user?.mobile || user?.contactNumber || '—';
  const profileCompany = user?.companyName || user?.company?.name || user?.department || 'CrewDex Shipping';
  const profileUsername = user?.username || user?.loginName || user?.staffId || '—';
  const profileStatus = user?.isActive !== false ? 'Active' : 'Inactive';
  const profileCreatedAt = user?.createdAt ? new Date(user.createdAt).toLocaleString() : '—';
  const profileLastLogin = user?.lastLogin ? new Date(user.lastLogin).toLocaleString() : '—';
  const profileAvatarEndpoint = userType === 'admin'
    ? '/admin/profile/avatar'
    : userType === 'vessel'
      ? '/vessel/profile/avatar'
      : '/client/profile/avatar';
  const profileBannerEndpoint = userType === 'client' || userType === 'operation'
    ? '/client/profile/banner'
    : null;
  const profileBannerPredefinedEndpoint = userType === 'client' || userType === 'operation'
    ? '/client/profile/banner-predefined'
    : null;

  const handleLogout = async () => {
    try {
      await logout();
      navigate('/login');
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handleProfileAvatarClick = () => {
    profileFileInputRef.current?.click();
  };

  const handleProfileFileChange = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Please select a valid image (JPEG, PNG, GIF or WebP)');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      event.target.value = '';
      return;
    }

    try {
      setProfileUploading(true);
      const formData = new FormData();
      formData.append('avatar', file);
      await api.post(profileAvatarEndpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });
      toast.success('Profile image updated');
      await checkAuthStatus();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to upload profile image');
    } finally {
      setProfileUploading(false);
      event.target.value = '';
    }
  };

  const [profileBannerUrl, setProfileBannerUrl] = useState(user?.profileBannerUrl || '');
  const [isBannerPickerOpen, setIsBannerPickerOpen] = useState(false);

  const predefinedBanners = [
    { id: 1, name: 'Crystal Coast Aerial', url: 'https://images.unsplash.com/photo-1507525428034-b723cf961d3e?auto=format&fit=crop&w=1600&q=80' },
    { id: 2, name: 'Deep Sea Horizon', url: 'https://images.unsplash.com/photo-1439405326854-014607f694d7?auto=format&fit=crop&w=1600&q=80' },
    { id: 3, name: 'Tropical Island Shore', url: 'https://images.unsplash.com/photo-1506929194757-81d7017f5499?auto=format&fit=crop&w=1600&q=80' },
    { id: 4, name: 'Sunset Marine Voyage', url: 'https://images.unsplash.com/photo-1517373116369-9bdb8ccddedc?auto=format&fit=crop&w=1600&q=80' },
    { id: 5, name: 'Golden Sand Serenity', url: 'https://images.unsplash.com/photo-1473116763249-2faaef81ccda?auto=format&fit=crop&w=1600&q=80' },
    { id: 6, name: 'Modern Cruise Liner', url: 'https://images.unsplash.com/photo-1548574505-5e239809ee19?auto=format&fit=crop&w=1600&q=80' },
    { id: 7, name: 'Turquoise Bay Morning', url: 'https://images.unsplash.com/photo-1519046904884-53103b34b206?auto=format&fit=crop&w=1600&q=80' },
    { id: 8, name: 'Coastal Lighthouse', url: 'https://images.unsplash.com/photo-1504280390367-361c6d9f38f4?auto=format&fit=crop&w=1600&q=80' }
  ];

  const handleBannerUpload = async (event) => {
    const file = event.target.files?.[0];
    if (!file) return;

    if (!profileBannerEndpoint) {
      toast.error('Banner update is not available for this account type');
      event.target.value = '';
      return;
    }

    const allowed = ['image/jpeg', 'image/png', 'image/gif', 'image/webp'];
    if (!allowed.includes(file.type)) {
      toast.error('Please select a valid image (JPEG, PNG, GIF or WebP)');
      event.target.value = '';
      return;
    }

    if (file.size > 5 * 1024 * 1024) {
      toast.error('Image must be less than 5MB');
      event.target.value = '';
      return;
    }

    try {
      const formData = new FormData();
      formData.append('banner', file);
      const response = await api.post(profileBannerEndpoint, formData, {
        headers: { 'Content-Type': 'multipart/form-data' }
      });

      const nextBannerUrl = response.data?.profileBannerUrl || '';
      setProfileBannerUrl(nextBannerUrl);
      setIsBannerPickerOpen(false);
      toast.success('Background banner updated');
      await checkAuthStatus();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update banner');
    } finally {
      event.target.value = '';
    }
  };

  const selectPredefinedBanner = async (bannerUrl) => {
    if (!profileBannerPredefinedEndpoint) {
      toast.error('Banner update is not available for this account type');
      return;
    }

    try {
      await api.post(profileBannerPredefinedEndpoint, { bannerUrl });
      setProfileBannerUrl(bannerUrl);
      setIsBannerPickerOpen(false);
      toast.success('Background theme selected');
      await checkAuthStatus();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to update banner');
    }
  };

  const [activeScreen, setActiveScreen] = useState(() => {
    try {
      return localStorage.getItem(portalScreenStorageKey) || 'dashboard';
    } catch (error) {
      return 'dashboard';
    }
  });
  const [activeTabs, setActiveTabs] = useState(() => {
    try {
      const storedTabs = localStorage.getItem(portalTabsStorageKey);
      return storedTabs ? JSON.parse(storedTabs) : {};
    } catch (error) {
      return {};
    }
  });
  const [activeModal, setActiveModal] = useState(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState(false);
  const [mapLoaded, setMapLoaded] = useState(false);
  const [mapStyle, setMapStyle] = useState('default');
  const [vesselMapLoading, setVesselMapLoading] = useState(false);
  const [vesselLocations, setVesselLocations] = useState([]);
  const [locationNames, setLocationNames] = useState({});
  const [profileUploading, setProfileUploading] = useState(false);
  const [openTopbarMenu, setOpenTopbarMenu] = useState(null);
  const [selectedTopbarPeriod, setSelectedTopbarPeriod] = useState('Q2 2026');
  const [theme, setTheme] = useState(() => {
    try {
      return localStorage.getItem("mdDirectorPortal.theme") || 'light';
    } catch (error) {
      return 'light';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("mdDirectorPortal.theme", theme);
    } catch (error) {
      // Ignore storage failures
    }
  }, [theme]);
  useEffect(() => {
    setProfileBannerUrl(user?.profileBannerUrl || '');
  }, [user?.profileBannerUrl]);
  const [opexPeriod, setOpexPeriod] = useState('12m');
  const [fleetVesselsList, setFleetVesselsList] = useState([]);
  const [vesselPage, setVesselPage] = useState(1);
  const vesselsPerPage = 3;

  const pendingApprovals = [
    { id: 'MD-2026-041', type: 'Legal', typeColor: 'red', subject: 'MLC complaint resolution — MV Pacific Dawn crew member', amount: '$12,000', escalatedBy: 'HR Director', date: '17 Apr', sla: 'Overdue 1d', slaColor: 'red', priority: 'critical', modal: 'approve-legal' },
    { id: 'MD-2026-040', type: 'Budget', typeColor: 'gold', subject: 'STCW training budget increase — 12 officers', amount: '$45,000', escalatedBy: 'HR Director', date: '16 Apr', sla: 'Due Today', slaColor: 'gold', priority: 'critical', modal: 'approve-budget' },
    { id: 'MD-2026-039', type: 'Policy', typeColor: 'purple', subject: 'Fleet-wide Wi-Fi upgrade for crew welfare', amount: '$82,000', escalatedBy: 'Fleet Director', date: '15 Apr', sla: '1 day left', slaColor: 'gold', priority: 'critical', modal: 'approve-policy', desc: 'Upgrade satellite internet and crew Wi-Fi across all 47 vessels. Current system outdated — avg 0.5 Mbps. New system provides 10 Mbps dedicated crew bandwidth. Expected +5% retention improvement based on crew surveys.' },
    { id: 'MD-2026-038', type: 'Budget', typeColor: 'gold', subject: 'Medical evacuation insurance fleet-wide upgrade', amount: '$112,000', escalatedBy: 'Fleet Director', date: '14 Apr', sla: '3 days', slaColor: 'green', priority: 'standard', modal: 'approve-genbudget', desc: 'Upgrade medevac insurance from basic to comprehensive cover for all 47 vessels. Current policy has $50K max — upgrade to $250K per incident. 2 medevac cases in 2025 cost $78K out-of-pocket.', costCenter: 'Insurance & Medical — CC-1200', vendor: 'West of England P&I' },
    { id: 'MD-2026-037', type: 'Budget', typeColor: 'gold', subject: 'Recruitment drive — 15 officers (Philippines)', amount: '$68,000', escalatedBy: 'HR Director', date: '13 Apr', sla: '4 days', slaColor: 'green', priority: 'standard', modal: 'approve-genbudget', desc: 'Recruit 15 deck/engine officers from Philippines manning pool. Covers: agency fees ($2,800/officer), pre-employment medical ($400), PDOS ($200), travel ($1,200). Addresses 40 current vacancies fleet-wide.', costCenter: 'Manning Agency — CC-2400', vendor: 'Manila Maritime Services' },
    { id: 'MD-2026-036', type: 'Contract', typeColor: 'blue', subject: 'Master contract — Capt. Mendoza (special terms +10%)', amount: '$10,120/mo', escalatedBy: 'HR Director', date: '12 Apr', sla: '5 days', slaColor: 'green', priority: 'standard', modal: 'approve-contract' },
    { id: 'MD-2026-035', type: 'Termination', typeColor: 'red', subject: 'Crew termination — John Okafor (disciplinary)', amount: '$4,200 severance', escalatedBy: 'HR Director', date: '11 Apr', sla: '5 days', slaColor: 'green', priority: 'standard', modal: 'approve-termination' },
    { id: 'MD-2026-034', type: 'Policy', typeColor: 'purple', subject: 'New retention bonus scheme — senior officers', amount: '$96,000/yr', escalatedBy: 'HR Director', date: '10 Apr', sla: '6 days', slaColor: 'green', priority: 'standard', modal: 'approve-policy', desc: 'Introduce annual retention bonuses for senior officers (Master, C/O, C/E) with 3+ year tenure. $2,000-$4,000 per officer based on performance rating. Targets 15% reduction in senior officer turnover.' },
  ];

  const escalationsList = [
    { type: 'LEGAL', subject: 'MLC complaint — MV Pacific Dawn — $12,000 settlement', icon: <Gavel size={14} strokeWidth={2.2} />, color: 'danger', link: 'approve-legal' },
    { type: 'BUDGET', subject: 'STCW Training — $45,000', icon: <DollarSign size={14} strokeWidth={2.2} />, color: 'gold', link: 'approve-budget' },
    { type: 'MANNING', subject: 'MT Coral Sea — 2 critical vacancies for 12 days', icon: <Ship size={14} strokeWidth={2.2} />, color: 'gold', link: 'crew-overview', isNav: true },
    { type: 'RETENTION', subject: 'AI flags 8 officers at risk — recommend preemptive action', icon: <Users size={14} strokeWidth={2.2} />, color: 'accent', link: 'ai-insights', isNav: true },
  ];

  const notificationsList = [
    { subject: 'Legal escalation requires immediate action', time: '2 hours ago', icon: <Gavel size={13} strokeWidth={2.4} />, color: 'danger' },
    { subject: 'Budget approval SLA due today — STCW Training $45K', time: '4 hours ago', icon: <DollarSign size={13} strokeWidth={2.4} />, color: 'gold' },
    { subject: 'Q1 Safety Report ready for your review', time: '1 day ago', icon: <FileText size={13} strokeWidth={2.4} />, color: 'accent' },
    { subject: 'DPA monthly report submitted — no escalations', time: '2 days ago', icon: <Check size={13} strokeWidth={2.4} />, color: 'success' },
    { subject: 'AI weekly digest: 3 cost-saving recommendations', time: '3 days ago', icon: <Bot size={13} strokeWidth={2.4} />, color: 'accent2' },
  ];

  useEffect(() => {
    const fetchTotalVessels = async () => {
      try {
        const res = await api.get('/admin/vessels');
        if (res.data?.vessels) {
          setFleetVesselsList(res.data.vessels);
        } else if (Array.isArray(res.data)) {
          setFleetVesselsList(res.data);
        }
      } catch (error) {
        console.error('Error fetching total vessels:', error);
      }
    };
    fetchTotalVessels();
  }, []);

  const [policyData, setPolicyData] = useState({});
  const [budgetData, setBudgetData] = useState({});
  const [originalBudgetData, setOriginalBudgetData] = useState({});
  const worldMapRef = useRef(null);
  const worldMarkersRef = useRef([]);
  const worldMapHasFitRef = useRef(false);
  const worldTileLayerRef = useRef(null);
  const worldOverlayLayerRef = useRef(null);
  const topbarDropdownRef = useRef(null);
  const profileFileInputRef = useRef(null);
  const bannerInputRef = useRef(null);

  const allOpexData = [
    { month: "May '24", value: 3.82, color: "var(--accent)" },
    { month: "Jun '24", value: 3.85, color: "var(--accent)" },
    { month: "Jul '24", value: 3.91, color: "var(--accent)" },
    { month: "Aug '24", value: 3.88, color: "var(--accent)" },
    { month: "Sep '24", value: 4.05, color: "var(--accent)" },
    { month: "Oct '24", value: 4.12, color: "var(--accent)" },
    { month: "Nov '24", value: 4.15, color: "var(--accent)" },
    { month: "Dec '24", value: 4.20, color: "var(--accent)" },
    { month: "Jan '25", value: 4.18, color: "var(--accent)" },
    { month: "Feb '25", value: 4.25, color: "var(--accent)" },
    { month: "Mar '25", value: 4.30, color: "var(--accent)" },
    { month: "Apr '25", value: 4.35, color: "var(--accent)" },
    { month: "May", value: 4.38, color: "var(--accent)" },
    { month: "Jun", value: 4.42, color: "var(--accent)" },
    { month: "Jul", value: 4.35, color: "var(--accent)" },
    { month: "Aug", value: 4.29, color: "var(--accent)" },
    { month: "Sep", value: 4.31, color: "var(--accent)" },
    { month: "Oct", value: 4.25, color: "var(--accent)" },
    { month: "Nov", value: 4.18, color: "var(--success)" },
    { month: "Dec", value: 4.33, color: "var(--accent)" },
    { month: "Jan", value: 4.27, color: "var(--accent)" },
    { month: "Feb", value: 4.22, color: "var(--accent)" },
    { month: "Mar", value: 4.19, color: "var(--success)" },
    { month: "Apr", value: 4.21, color: "var(--gold)" }
  ];

  const monthlyOpexData = opexPeriod === '6m' ? allOpexData.slice(-6) : opexPeriod === '12m' ? allOpexData.slice(-12) : allOpexData;
  const monthlyOpexMin = Math.min(...monthlyOpexData.map((item) => item.value));
  const monthlyOpexRange = Math.max(...monthlyOpexData.map((item) => item.value)) - monthlyOpexMin || 1;

  const crewDepartmentData = [
    { label: "Deck Officers", count: 449, color: "var(--accent)" },
    { label: "Engine Officers", count: 321, color: "var(--accent2)" },
    { label: "Ratings (Deck)", count: 231, color: "var(--gold)" },
    { label: "Ratings (Engine)", count: 154, color: "var(--success)" },
    { label: "Catering", count: 129, color: "var(--purple)" }
  ];

  const totalCrew = crewDepartmentData.reduce((sum, item) => sum + item.count, 0);
  const maxOpex = Math.max(...monthlyOpexData.map((item) => item.value));
  const minOpex = Math.min(...monthlyOpexData.map((item) => item.value));
  const avgOpex = monthlyOpexData.reduce((sum, item) => sum + item.value, 0) / monthlyOpexData.length;
  const latestOpex = monthlyOpexData[monthlyOpexData.length - 1];
  const previousOpex = monthlyOpexData[monthlyOpexData.length - 2];
  const opexChangePct = previousOpex
    ? (((latestOpex.value - previousOpex.value) / previousOpex.value) * 100)
    : 0;
  const opexTrendText = opexChangePct <= 0 ? "down" : "up";
  const peakOpexMonth = monthlyOpexData.find((item) => item.value === maxOpex)?.month || "";
  const leanestOpexMonth = monthlyOpexData.find((item) => item.value === minOpex)?.month || "";
  const largestDepartment = [...crewDepartmentData].sort((a, b) => b.count - a.count)[0];
  const officersCount = crewDepartmentData
    .filter((item) => item.label.includes("Officers"))
    .reduce((sum, item) => sum + item.count, 0);
  const ratingsCount = crewDepartmentData
    .filter((item) => item.label.includes("Ratings"))
    .reduce((sum, item) => sum + item.count, 0);
  const supportCount = totalCrew - officersCount - ratingsCount;
  const officersShare = totalCrew ? Math.round((officersCount / totalCrew) * 100) : 0;
  const ratingsShare = totalCrew ? Math.round((ratingsCount / totalCrew) * 100) : 0;
  const supportShare = totalCrew ? Math.round((supportCount / totalCrew) * 100) : 0;
  const costPerCrewK = totalCrew ? (latestOpex.value * 1000) / totalCrew : 0;
  const fleetMapData = [];
  const liveMapUpdatedAt = new Date().toLocaleString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "UTC",
    hour12: false
  }) + " UTC";
  const fallbackFleetMapLookup = fleetMapData.reduce((acc, item) => {
    acc[item.name] = item;
    return acc;
  }, {});
  const rawFleetData = vesselLocations;
  const processedFleetMapData = React.useMemo(() => rawFleetData
    .map((item) => {
      const fallback = {};
      const latitude = clampLatitude(item.latitude ?? fallback.latitude);
      const longitude = normalizeLongitude(item.longitude ?? fallback.longitude);
      return {
        ...fallback,
        ...item,
        name: item.vesselName || item.name || fallback.name || "Vessel",
        vesselName: item.vesselName || item.name || fallback.name || "Vessel",
        latitude,
        longitude,
        color: fallback.color || "var(--success)",
        status: fallback.status || "Operating",
        location: locationNames[`${latitude},${longitude}`] || item.location || fallback.location || "Live position",
        route: fallback.route || "Active route",
        speed: fallback.speed || "Live AIS",
        eta: fallback.eta || "Updating",
        crew: fallback.crew || "--"
      };
    })
    .filter((item) => Number.isFinite(item.latitude) && Number.isFinite(item.longitude)), [rawFleetData, fallbackFleetMapLookup]);

  const totalVesselPages = Math.ceil(processedFleetMapData.length / vesselsPerPage);
  const paginatedVessels = React.useMemo(() => processedFleetMapData.slice((vesselPage - 1) * vesselsPerPage, vesselPage * vesselsPerPage), [processedFleetMapData, vesselPage]);

  const mapOperatingCount = processedFleetMapData.filter((item) => item.status === "Operating").length;
  const mapInPortCount = processedFleetMapData.filter((item) => item.status === "In Port").length;
  const mapIssueCount = processedFleetMapData.filter((item) => item.status === "Issue Alert").length;
  const mapDryDockCount = processedFleetMapData.filter((item) => item.status === "Dry Dock").length;
  const sidebarFleetCount = processedFleetMapData.length || fleetVesselsList.length;
  const sidebarFinancialValue = latestOpex ? `$${latestOpex.value.toFixed(1)}M` : '$0.0M';

  const nav = (screen) => setActiveScreen(screen);

  const switchTab = (group, idx) => {
    setActiveTabs(prev => ({ ...prev, [group]: idx }));
  };

  const openModal = (id) => setActiveModal(id);
  const closeModal = () => setActiveModal(null);

  const focusOnVessel = (vessel) => {
    if (!worldMapRef.current) return;
    worldMapRef.current.setView([vessel.latitude, vessel.longitude], 6, { animate: true });

    // Find and open popup
    const marker = worldMarkersRef.current.find(m => m.options.title === vessel.vesselName || m.options.title === vessel.name);
    if (marker) marker.openPopup();
  };

  const openPolicyModal = (id, subject, amount, escalator, desc) => {
    setPolicyData({ id, subject, amount, escalator, desc });
    openModal('approve-policy');
  };

  const openGenBudgetModal = (id, subject, amount, escalator, desc, costCenter, vendor) => {
    setBudgetData({ id, subject, amount, escalator, desc, costCenter, vendor });
    openModal('approve-genbudget');
  };

  const openOriginalBudgetModal = (id, subject, amount, escalator, desc, costCenter, vendor) => {
    setOriginalBudgetData({ id, subject, amount, escalator, desc, costCenter, vendor });
    openModal('view-original-budget');
  };

  useEffect(() => {
    try {
      localStorage.setItem(portalScreenStorageKey, activeScreen);
    } catch (error) {
      // Ignore storage failures and keep in-memory navigation working.
    }
  }, [activeScreen]);

  useEffect(() => {
    try {
      localStorage.setItem(portalTabsStorageKey, JSON.stringify(activeTabs));
    } catch (error) {
      // Ignore storage failures and keep in-memory tab state working.
    }
  }, [activeTabs]);

  const getSortableValue = (rawValue) => {
    const text = String(rawValue || '').replace(/\s+/g, ' ').trim();
    if (!text || text === '—' || text === '-') {
      return { type: 'empty', value: '' };
    }

    const compactText = text.replace(/,/g, '');
    const numericMatch = compactText.match(/-?\$?\d+(\.\d+)?/);
    if (numericMatch && /[\d]/.test(compactText) && !/[A-Za-z]{3,}/.test(compactText.replace(numericMatch[0], ''))) {
      return { type: 'number', value: parseFloat(numericMatch[0].replace('$', '')) };
    }

    const shortDateMatch = text.match(/^(\d{1,2}\s+[A-Za-z]{3})(?:\s+(\d{4}))?$/);
    if (shortDateMatch) {
      const resolvedDate = `${shortDateMatch[1]} ${shortDateMatch[2] || '2026'}`;
      const timestamp = new Date(resolvedDate).getTime();
      if (!Number.isNaN(timestamp)) {
        return { type: 'date', value: timestamp };
      }
    }

    const parsedDate = new Date(text).getTime();
    if (!Number.isNaN(parsedDate) && /[A-Za-z]/.test(text)) {
      return { type: 'date', value: parsedDate };
    }

    return { type: 'text', value: text.toLowerCase() };
  };

  const compareSortableValues = (left, right) => {
    if (left.type === 'empty' && right.type !== 'empty') return 1;
    if (right.type === 'empty' && left.type !== 'empty') return -1;

    if (left.type === right.type) {
      if (left.value < right.value) return -1;
      if (left.value > right.value) return 1;
      return 0;
    }

    return String(left.value).localeCompare(String(right.value), undefined, { numeric: true, sensitivity: 'base' });
  };

  function normalizeLongitude(longitude) {
    const numericLongitude = Number(longitude);
    if (!Number.isFinite(numericLongitude)) return longitude;
    return ((((numericLongitude + 180) % 360) + 360) % 360) - 180;
  }

  function clampLatitude(latitude) {
    const numericLatitude = Number(latitude);
    if (!Number.isFinite(numericLatitude)) return latitude;
    return Math.max(-85, Math.min(85, numericLatitude));
  }

  useEffect(() => {
    if (window.L) {
      setMapLoaded(true);
      return;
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
    document.head.appendChild(script);
  }, []);

  const getLocationName = async (latitude, longitude) => {
    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=json&lat=${latitude}&lon=${longitude}&addressdetails=1`,
        { headers: { 'User-Agent': 'CrewDex-MD-Director-Map' } }
      );
      if (!response.ok) return 'Unknown Location';
      const data = await response.json();
      if (!data?.address) return data?.display_name?.split(',')?.[0]?.trim() || 'Unknown Location';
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

  const fetchVesselLocations = async () => {
    try {
      setVesselMapLoading(true);
      const response = await api.get('/admin/vessels/locations');
      const fetchedLocations = response.data.locations || [];
      setVesselLocations(fetchedLocations);

      const names = {};
      for (let i = 0; i < fetchedLocations.length; i += 1) {
        const loc = fetchedLocations[i];
        const locationKey = `${loc.latitude},${loc.longitude}`;
        names[locationKey] = await getLocationName(loc.latitude, loc.longitude);
        if (i < fetchedLocations.length - 1) {
          await new Promise((resolve) => setTimeout(resolve, 300));
        }
      }
      setLocationNames(names);
    } catch (error) {
      setVesselLocations([]);
      setLocationNames({});
    } finally {
      setVesselMapLoading(false);
    }
  };

  useEffect(() => {
    if (activeScreen !== 'worldmap') return;
    fetchVesselLocations();
  }, [activeScreen]);

  useEffect(() => {
    if (activeScreen !== 'worldmap') return undefined;
    const interval = setInterval(() => {
      fetchVesselLocations();
    }, 30000);
    return () => clearInterval(interval);
  }, [activeScreen]);

  // 1. Initial Map Setup
  useEffect(() => {
    if (activeScreen !== 'worldmap' || !mapLoaded || !window.L || worldMapRef.current) return;

    const mapContainer = document.getElementById('md-director-world-map');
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
    map.invalidateSize();
  }, [activeScreen, mapLoaded]);

  // 2. Tile Layer Update (Style)
  useEffect(() => {
    if (!worldMapRef.current || !window.L) return;
    const map = worldMapRef.current;

    if (worldTileLayerRef.current) worldTileLayerRef.current.remove();
    if (worldOverlayLayerRef.current) {
      worldOverlayLayerRef.current.remove();
      worldOverlayLayerRef.current = null;
    }

    worldTileLayerRef.current = mapStyle === 'satellite'
      ? window.L.tileLayer('https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Tiles © Esri', maxZoom: 18, noWrap: false
      })
      : window.L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors', maxZoom: 18, noWrap: false
      });

    worldTileLayerRef.current.addTo(map);

    if (mapStyle === 'satellite') {
      worldOverlayLayerRef.current = window.L.tileLayer('https://services.arcgisonline.com/ArcGIS/rest/services/Reference/World_Boundaries_and_Places/MapServer/tile/{z}/{y}/{x}', {
        attribution: 'Labels © Esri', maxZoom: 18, noWrap: false, pane: 'overlayPane'
      });
      worldOverlayLayerRef.current.addTo(map);
    }
  }, [mapStyle, mapLoaded]);

  // 3. Markers Update
  useEffect(() => {
    if (!worldMapRef.current || !window.L) return;
    const map = worldMapRef.current;

    const timer = setTimeout(() => {
      // Clear existing markers
      worldMarkersRef.current.forEach(m => m && m.remove());
      worldMarkersRef.current = [];

      processedFleetMapData.forEach((loc) => {
        const isOperating = loc.status === "Operating";
        const icon = window.L.divIcon({
          className: 'md-world-vessel-marker',
          html: `
            <div class="md-world-vessel-pin ${isOperating ? 'pulse' : ''}" style="color:${loc.color}; border-color:${loc.color}; box-shadow:0 0 0 5px ${loc.color}22;">
              <svg viewBox="0 0 24 24" aria-hidden="true">
                <path d="M3 17.5 12 20l9-2.5M5 15.5 12 18l7-2.5M7 4.5h10v7.2l-5 2.2-5-2.2zM12 4.5v9.4" />
              </svg>
            </div>
          `,
          iconSize: [28, 28], iconAnchor: [14, 14], popupAnchor: [0, -14]
        });

        const marker = window.L.marker([loc.latitude, loc.longitude], { icon, title: loc.vesselName }).addTo(map);
        const popup = `
          <div style="padding:8px;min-width:210px;">
            <h3 style="margin:0 0 6px 0;font-size:15px;font-weight:700;color:#111827;">${loc.vesselName}</h3>
            <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Status:</strong> ${loc.status}</p>
            <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Location:</strong> ${loc.location}</p>
            <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Route:</strong> ${loc.route}</p>
            <p style="margin:2px 0;font-size:12px;color:#4B5563;"><strong>Speed:</strong> ${loc.speed}</p>
            <p style="margin:2px 0;font-size:11px;color:#6B7280;"><strong>Coordinates:</strong> ${loc.latitude?.toFixed(4)}, ${loc.longitude?.toFixed(4)}</p>
            <p style="margin:2px 0;font-size:11px;color:#6B7280;"><strong>Last Updated:</strong> ${loc.lastUpdated ? new Date(loc.lastUpdated).toLocaleString() : liveMapUpdatedAt}</p>
          </div>
        `;
        marker.bindPopup(popup);
        worldMarkersRef.current.push(marker);
      });

      map.invalidateSize();
    }, 250);

    return () => clearTimeout(timer);
  }, [processedFleetMapData, liveMapUpdatedAt]);

  useEffect(() => {
    if (activeScreen !== 'worldmap' || !worldMapRef.current) return;
    const map = worldMapRef.current;
    const timer = setTimeout(() => map.invalidateSize(true), 220);
    return () => clearTimeout(timer);
  }, [activeScreen, sidebarCollapsed, mapStyle]);

  useEffect(() => {
    const frameId = window.requestAnimationFrame(() => {
      const tables = document.querySelectorAll('.md-portal-wrapper .tw table');

      tables.forEach((table, tableIndex) => {
        const headerCells = Array.from(table.querySelectorAll('thead th'));
        const tbody = table.querySelector('tbody');
        if (!headerCells.length || !tbody) return;

        headerCells.forEach((th, columnIndex) => {
          const headerText = String(th.textContent || '').replace(/\s+/g, ' ').trim();
          if (!headerText || /^actions?$/i.test(headerText)) return;
          if (th.dataset.sortEnhanced === 'true') return;

          th.dataset.sortEnhanced = 'true';
          th.classList.add('sortable-th');
          th.innerHTML = '';

          const button = document.createElement('button');
          button.type = 'button';
          button.className = 'sort-btn';
          button.setAttribute('aria-label', `Sort by ${headerText}`);
          button.innerHTML = `<span class="sort-label">${headerText}</span><span class="sort-indicator">↕</span>`;

          button.addEventListener('click', () => {
            const nextDirection = th.dataset.sortDirection === 'asc' ? 'desc' : 'asc';
            const rows = Array.from(tbody.querySelectorAll('tr'));

            rows.sort((rowA, rowB) => {
              const textA = rowA.children[columnIndex]?.textContent || '';
              const textB = rowB.children[columnIndex]?.textContent || '';
              const comparison = compareSortableValues(getSortableValue(textA), getSortableValue(textB));
              return nextDirection === 'asc' ? comparison : -comparison;
            });

            rows.forEach((row) => tbody.appendChild(row));

            headerCells.forEach((cell) => {
              cell.dataset.sortDirection = '';
              cell.classList.remove('sorted-asc', 'sorted-desc');
              const indicator = cell.querySelector('.sort-indicator');
              if (indicator) indicator.textContent = '↕';
            });

            th.dataset.sortDirection = nextDirection;
            th.classList.add(nextDirection === 'asc' ? 'sorted-asc' : 'sorted-desc');
            const activeIndicator = th.querySelector('.sort-indicator');
            if (activeIndicator) activeIndicator.textContent = nextDirection === 'asc' ? '▲' : '▼';
          });

          th.appendChild(button);
          th.dataset.sortTableId = `${tableIndex}-${columnIndex}`;
        });
      });
    });

    return () => window.cancelAnimationFrame(frameId);
  });

  useEffect(() => {
    const handleOutsideClick = (event) => {
      if (topbarDropdownRef.current && !topbarDropdownRef.current.contains(event.target)) {
        setOpenTopbarMenu(null);
      }
    };
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  useEffect(() => {
    const root = document.querySelector('.md-portal-wrapper');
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
  }, [activeScreen, activeTabs, displayName, displayRole, policyData.escalator]);

  const isScreenActive = (name) => activeScreen === name;
  const isTabActive = (group, idx, defaultIdx = 0) => (activeTabs[group] !== undefined ? activeTabs[group] : defaultIdx) === idx;
  const staticSidebarScreens = new Set([]);
  const getSidebarItemProps = (screen) => ({
    className: `ni ${isScreenActive(screen) ? 'active' : ''} ${staticSidebarScreens.has(screen) ? 'static' : ''}`.trim(),
    ...(staticSidebarScreens.has(screen) ? {} : { onClick: () => nav(screen) })
  });

  return (
    <div className={`md-portal-wrapper ${theme === 'dark' ? 'dark-theme' : 'light-theme'}`}>


      {/*  ═══════ SIDEBAR — MD Director View ═══════  */}
      <nav id="sb" className={sidebarCollapsed ? "collapsed" : ""}>
        <div className="sb-logo">
          <div className="li">
            <img
              src={theme === 'dark' ? '/DarkML.jpeg' : '/images/Logo.png'}
              alt="CrewDex Logo"
              className="sb-logo-image"
              style={{ width: '100%', height: '100%', objectFit: 'contain', borderRadius: 'inherit' }}
            />
          </div>
          {!sidebarCollapsed && (
            <div className="sb-logo-text">
              <div className="sb-app-name">Crew<span>Dex</span></div>
              <div className="sb-user-name">MD Director Portal</div>
            </div>
          )}
          <button
            type="button"
            className="sb-toggle-btn"
            onClick={() => setSidebarCollapsed((prev) => !prev)}
            title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {sidebarCollapsed ? <ChevronRight size={16} strokeWidth={2.2} /> : <ChevronLeft size={16} strokeWidth={2.2} />}
          </button>
        </div>

        {!sidebarCollapsed && <div className="sbl">My Portal</div>}
        <div {...getSidebarItemProps('dashboard')} title="Executive Dashboard"><Gauge size={15} strokeWidth={2.2} /><span className="ni-label">Executive Dashboard</span></div>
        <div {...getSidebarItemProps('financials')} title="Financial Overview"><PieChart size={15} strokeWidth={2.2} /><span className="ni-label">Financial Overview</span>{!sidebarCollapsed && <span className="nb g">{sidebarFinancialValue}</span>}</div>
        <div {...getSidebarItemProps('approvals')} title="Approvals Center"><ClipboardCheck size={15} strokeWidth={2.2} /><span className="ni-label">Approvals Center</span>{!sidebarCollapsed && <span className="nb">{pendingApprovals.length}</span>}</div>
        <div {...getSidebarItemProps('direct-reports')} title="Direct Reports"><Network size={15} strokeWidth={2.2} /><span className="ni-label">Direct Reports</span></div>
        <div {...getSidebarItemProps('board-reports')} title="Board Reports"><FileText size={15} strokeWidth={2.2} /><span className="ni-label">Board Reports</span></div>

        {!sidebarCollapsed && <div className="sbl">Fleet Oversight</div>}
        <div {...getSidebarItemProps('fleet-overview')} title="Fleet Performance"><Ship size={15} strokeWidth={2.2} /><span className="ni-label">Fleet Performance</span></div>
        <div {...getSidebarItemProps('crew-overview')} title="Crew Summary"><Users size={15} strokeWidth={2.2} /><span className="ni-label">Crew Summary</span></div>
        <div {...getSidebarItemProps('worldmap')} title="World Map"><Globe size={15} strokeWidth={2.2} /><span className="ni-label">World Map</span>{!sidebarCollapsed && <span className="nb b">{sidebarFleetCount}</span>}</div>

        {!sidebarCollapsed && <div className="sbl">Risk & Compliance</div>}
        <div {...getSidebarItemProps('compliance')} title="Compliance Status"><ShieldCheck size={15} strokeWidth={2.2} /><span className="ni-label">Compliance Status</span></div>
        <div {...getSidebarItemProps('safety')} title="Safety & Incidents"><HardHat size={15} strokeWidth={2.2} /><span className="ni-label">Safety & Incidents</span></div>
        <div {...getSidebarItemProps('psc')} title="PSC Readiness"><Anchor size={15} strokeWidth={2.2} /><span className="ni-label">PSC Readiness</span></div>

        {!sidebarCollapsed && <div className="sbl">Strategic</div>}
        <div {...getSidebarItemProps('kpi-targets')} title="KPI & Targets"><Target size={15} strokeWidth={2.2} /><span className="ni-label">KPI & Targets</span></div>
        <div {...getSidebarItemProps('ai-insights')} title="AI Insights"><Bot size={15} strokeWidth={2.2} /><span className="ni-label">AI Insights</span>{!sidebarCollapsed && <span className="nb g">AI</span>}</div>
        <div {...getSidebarItemProps('strategy')} title="Strategic Planning"><Briefcase size={15} strokeWidth={2.2} /><span className="ni-label">Strategic Planning</span></div>

        {!sidebarCollapsed && <div className="sbl">Admin</div>}
        <div {...getSidebarItemProps('audit-log')} title="Audit Log"><History size={15} strokeWidth={2.2} /><span className="ni-label">Audit Log</span></div>
        <div {...getSidebarItemProps('settings')} title="Settings"><Settings size={15} strokeWidth={2.2} /><span className="ni-label">Settings</span></div>

        <div className="user-block">
          <button className="user-profile-trigger" type="button" onClick={() => nav('profile')} title="Open profile">
            <div className="user-ava">
              {profileImageUrl ? <img src={profileImageUrl} alt={displayName} className="user-ava-img" /> : displayInitials}
            </div>
            {!sidebarCollapsed && <div className="user-info">
              <div className="un">{displayName}</div>
              <div className="ur"><Crown size={10} strokeWidth={2.2} /> {displayRole}</div>
            </div>}
          </button>
          <button className="user-logout-btn" onClick={handleLogout} title="Logout">
            <LogOut size={15} strokeWidth={2.2} />
          </button>
        </div>
      </nav>

      {/*  ═══════ MAIN ═══════  */}
      <div id="main">
        <div id="topbar">
          <div id="pg-title"><Crown className="crown" size={16} strokeWidth={2.2} /> <span id="pg-text">{SCREEN_TITLES[activeScreen] || 'Executive Dashboard'}</span></div>
          <div className="sb2" style={{ maxWidth: "260px", flex: "0 0 260px" }}>
            <Search size={13} strokeWidth={2.2} />
            <input placeholder="Search fleet, crew, approvals..." />
          </div>
          <div className="topbar-menu-wrap">
            <button className={`tbtn ${openTopbarMenu === 'fleet-vessels' ? 'active' : ''}`} style={{ background: 'var(--bg-hover)', color: 'var(--accent)', border: '1px solid var(--border)' }} onClick={() => setOpenTopbarMenu((prev) => (prev === 'fleet-vessels' ? null : 'fleet-vessels'))}>
              <Ship size={13} strokeWidth={2.2} /> Fleet Vessels <span style={{ background: "var(--accent)", color: "#fff", fontSize: "10px", padding: "2px 6px", borderRadius: "8px", marginLeft: "4px", fontWeight: "700" }}>{fleetVesselsList.length}</span>
            </button>
            {openTopbarMenu === 'fleet-vessels' && (
              <div className="topbar-dropdown-menu" style={{ right: 'auto', left: 0, minWidth: '240px', maxHeight: '360px', overflowY: 'auto', padding: '0' }}>
                <div style={{ padding: '12px 16px', borderBottom: '1px solid var(--border)', background: 'var(--card2)', fontWeight: '600', fontSize: '12px', color: 'var(--text)', borderTopLeftRadius: '12px', borderTopRightRadius: '12px', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
                  Managed Vessels
                  <button className="tbtn" style={{ padding: '4px 8px', fontSize: '10px' }} onClick={() => { nav('worldmap'); setOpenTopbarMenu(null); }}>View Map</button>
                </div>
                <div style={{ padding: '8px' }}>
                  {fleetVesselsList.length > 0 ? fleetVesselsList.map((v, i) => (
                    <button type="button" key={i} className="topbar-dropdown-item" style={{ display: 'flex', alignItems: 'center', gap: '8px', padding: '10px 14px' }} onClick={() => { nav('worldmap'); setOpenTopbarMenu(null); }}>
                      <Ship size={13} strokeWidth={2.2} style={{ color: 'var(--accent)' }} />
                      {v.name || v.vesselName || `Vessel #${i + 1}`}
                    </button>
                  )) : (
                    <div style={{ padding: '16px', fontSize: '13px', color: 'var(--text2)', textAlign: 'center' }}>No vessels found</div>
                  )}
                </div>
              </div>
            )}
          </div>
          <button className="tbtn gold" onClick={() => openModal('escalations')}><AlertTriangle size={13} strokeWidth={2.2} /> Escalations <span style={{ background: "var(--danger)", color: "#fff", fontSize: "9px", padding: "1px 5px", borderRadius: "8px", marginLeft: "4px", fontWeight: "700" }}>{escalationsList.length}</span></button>
          <button className="tbtn" onClick={() => openModal('notifications')}><Bell size={13} strokeWidth={2.2} /> <span style={{ background: "var(--danger)", color: "#fff", fontSize: "9px", padding: "1px 5px", borderRadius: "8px", marginLeft: "2px", fontWeight: "700" }}>{notificationsList.length}</span></button>

          <button
            className="tbtn"
            onClick={() => setTheme(prev => prev === 'light' ? 'dark' : 'light')}
            title={theme === 'light' ? "Switch to Dark Mode" : "Switch to Light Mode"}
          >
            {theme === 'light' ? <Moon size={14} strokeWidth={2.2} /> : <Sun size={14} strokeWidth={2.2} />}
          </button>
          <div className="topbar-dropdown-zone" ref={topbarDropdownRef}>
            <div className="topbar-menu-wrap">
              <button
                type="button"
                className={`topbar-dropdown-trigger ${openTopbarMenu === 'quick-actions' ? 'active' : ''}`}
                onClick={() => setOpenTopbarMenu((prev) => (prev === 'quick-actions' ? null : 'quick-actions'))}
              >
                <FileText size={13} strokeWidth={2.2} />
                Quick Actions
                <ChevronDown size={14} strokeWidth={2.2} />
              </button>
              {openTopbarMenu === 'quick-actions' && (
                <div className="topbar-dropdown-menu">
                  <button className="topbar-dropdown-item" onClick={() => { nav('approvals'); setOpenTopbarMenu(null); }}>
                    <ClipboardCheck size={13} strokeWidth={2.2} />
                    Open Approvals Center
                  </button>
                  <button className="topbar-dropdown-item" onClick={() => { nav('worldmap'); setOpenTopbarMenu(null); }}>
                    <Globe size={13} strokeWidth={2.2} />
                    View Fleet World Map
                  </button>
                  <button className="topbar-dropdown-item" onClick={() => { nav('crew-overview'); setOpenTopbarMenu(null); }}>
                    <Users size={13} strokeWidth={2.2} />
                    Open Crew Summary
                  </button>
                  <button className="topbar-dropdown-item" onClick={() => { openModal('notifications'); setOpenTopbarMenu(null); }}>
                    <Bell size={13} strokeWidth={2.2} />
                    Check Notifications
                  </button>
                </div>
              )}
            </div>

            <div className="topbar-menu-wrap">
              <button
                type="button"
                className={`topbar-dropdown-trigger period ${openTopbarMenu === 'periods' ? 'active' : ''}`}
                onClick={() => setOpenTopbarMenu((prev) => (prev === 'periods' ? null : 'periods'))}
              >
                <span>{selectedTopbarPeriod}</span>
                <ChevronDown size={14} strokeWidth={2.2} />
              </button>
              {openTopbarMenu === 'periods' && (
                <div className="topbar-dropdown-menu period-menu">
                  {['Q2 2026', 'Q1 2026', 'Q4 2025', 'Q3 2025'].map((period) => (
                    <button
                      type="button"
                      key={period}
                      className={`topbar-dropdown-item ${selectedTopbarPeriod === period ? 'selected' : ''}`}
                      onClick={() => {
                        setSelectedTopbarPeriod(period);
                        setOpenTopbarMenu(null);
                      }}
                    >
                      <Clock3 size={13} strokeWidth={2.2} />
                      {period}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>

        <div id="content">

          {/*  ═══════════════════════════════════════════════════
     SCREEN 1: EXECUTIVE DASHBOARD
     ═══════════════════════════════════════════════════  */}
          <div className={`screen ${isScreenActive('dashboard') ? 'active' : ''}`} id="sc-dashboard">
            <div className="sh"><div><h2>Executive Dashboard</h2><div className="sub">Real-time fleet & crew operations overview — MD Level</div></div>
              <div className="sh-actions">
                <select className="fsel"><option>All Vessels ({fleetVesselsList.length || 47})</option><option>Bulk Carriers (18)</option><option>Tankers (12)</option><option>Containers (10)</option><option>Gas Carriers (7)</option></select>
                <button className="tbtn gold"><Download size={13} strokeWidth={2.2} /> Export Board Pack</button>
              </div>
            </div>

            {/*  KPI Row 1  */}
            <div className="row">
              <div className="sc c4" onClick={() => nav('worldmap')} style={{ cursor: 'pointer' }} title="View World Map"><div className="si" style={{ background: "rgba(26,143,227,.14)", color: "var(--accent)" }}><Ship size={17} strokeWidth={2.2} /></div><div className="sl">FLEET SIZE</div><div className="sv">{fleetVesselsList.length || 47}</div><div className="ss">{mapOperatingCount} operating · {mapDryDockCount} dry dock</div></div>
              <div className="sc c4" onClick={() => nav('crew-overview')} style={{ cursor: 'pointer' }} title="View Crew Summary"><div className="si" style={{ background: "rgba(15,196,181,.14)", color: "var(--accent2)" }}><Users size={17} strokeWidth={2.2} /></div><div className="sl">TOTAL CREW</div><div className="sv">{totalCrew.toLocaleString()}</div><div className="ss">1,196 onboard · 88 on leave</div></div>
              <div className="sc c4" onClick={() => nav('financials')} style={{ cursor: 'pointer' }} title="View Financial Overview"><div className="si" style={{ background: "rgba(244,185,66,.14)", color: "var(--gold)" }}><PieChart size={17} strokeWidth={2.2} /></div><div className="sl">MONTHLY OPEX</div><div className="sv">{latestOpex ? `$${latestOpex.value.toFixed(2)}M` : '$4.21M'}</div><div className="ss"><span style={{ color: opexChangePct <= 0 ? "var(--success)" : "var(--danger)" }}>{opexChangePct <= 0 ? '↓' : '↑'} {Math.abs(opexChangePct).toFixed(1)}%</span> vs budget</div></div>
              <div className="sc c4" onClick={() => nav('crew-overview')} style={{ cursor: 'pointer' }} title="View Manning Status"><div className="si" style={{ background: "rgba(46,204,113,.14)", color: "var(--success)" }}><Gauge size={17} strokeWidth={2.2} /></div><div className="sl">MANNING LEVEL</div><div className="sv">96.4%</div><div className="ss">Target: 98% <span style={{ color: "var(--gold)" }}>· ↓ 1.6%</span></div></div>
            </div>

            {/*  KPI Row 2  */}
            <div className="row">
              <div className="sc c4" onClick={() => nav('kpi-targets')} style={{ cursor: 'pointer' }} title="View KPI Targets"><div className="si" style={{ background: "rgba(46,204,113,.14)", color: "var(--success)" }}><Target size={17} strokeWidth={2.2} /></div><div className="sl">CREW RETENTION</div><div className="sv">87.2%</div><div className="ss"><span style={{ color: "var(--success)" }}>↑ 2.2%</span> vs target 85%</div></div>
              <div className="sc c4" onClick={() => nav('compliance')} style={{ cursor: 'pointer' }} title="View Compliance Status"><div className="si" style={{ background: "rgba(232,69,69,.14)", color: "var(--danger)" }}><FileText size={17} strokeWidth={2.2} /></div><div className="sl">CERTS EXPIRING ≤30D</div><div className="sv" style={{ color: "var(--danger)" }}>37</div><div className="ss">7 already expired</div></div>
              <div className="sc c4" onClick={() => nav('psc')} style={{ cursor: 'pointer' }} title="View PSC Readiness"><div className="si" style={{ background: "rgba(46,204,113,.14)", color: "var(--success)" }}><ShieldCheck size={17} strokeWidth={2.2} /></div><div className="sl">PSC DETENTIONS</div><div className="sv" style={{ color: "var(--success)" }}>0</div><div className="ss">YTD — Zero tolerance maintained</div></div>
              <div className="sc c4" onClick={() => nav('approvals')} style={{ cursor: 'pointer' }} title="Open Approvals Center"><div className="si" style={{ background: "rgba(232,69,69,.14)", color: "var(--danger)" }}><ClipboardCheck size={17} strokeWidth={2.2} /></div><div className="sl">PENDING APPROVALS</div><div className="sv" style={{ color: "var(--gold)" }}>{pendingApprovals.length}</div><div className="ss">{pendingApprovals.filter(a => a.priority === 'critical').length} escalated · {pendingApprovals.filter(a => a.type === 'Budget').length} budget · {pendingApprovals.filter(a => a.type === 'Policy').length} policy</div></div>
            </div>

            {/*  Escalation Alerts  */}
            <CollapsibleNotice className="al al-d"><Gavel size={14} strokeWidth={2.2} /> <strong>LEGAL ESCALATION:</strong> MLC complaint from crew on MV Pacific Dawn — HR Director recommends resolution at $12,000. Requires MD sign-off. <button className="tbtn danger" style={{ marginLeft: "auto" }} onClick={() => openModal('approve-legal')}>Review & Decide</button></CollapsibleNotice>
            <CollapsibleNotice className="al al-w"><DollarSign size={14} strokeWidth={2.2} /> <strong>BUDGET ESCALATION:</strong> Q2 training budget increase request +$45,000 for STCW amendments compliance. Submitted by Crewing Manager → HR Director approved → Awaiting MD. <button className="tbtn gold" style={{ marginLeft: "auto" }} onClick={() => openModal('approve-budget')}>Review</button></CollapsibleNotice>

            {/*  Main Content  */}
            <div className="dashboard-chart-row">
              {/*  Fleet Performance Chart  */}
              <div className="card opex-chart-card">
                <div className="ch">
                  <h3><BarChart3 size={14} strokeWidth={2.2} style={{ color: "var(--accent)", marginRight: "5px" }} /> Monthly Crew OPEX ($M)</h3>
                  <select className="fsel" value={opexPeriod} onChange={(e) => setOpexPeriod(e.target.value)}>
                    <option value="12m">Last 12 Months</option>
                    <option value="6m">Last 6 Months</option>
                    <option value="all">All Year</option>
                  </select>
                </div>
                <div className="chart-container" style={{ flex: 1, width: "100%", marginTop: "16px", minHeight: "260px" }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={monthlyOpexData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                      <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#e2e8f0" />
                      <XAxis dataKey="month" axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} dy={10} />
                      <YAxis axisLine={false} tickLine={false} tick={{ fill: "#64748b", fontSize: 12 }} tickFormatter={(value) => `$${value}`} domain={['dataMin - 0.1', 'dataMax + 0.1']} />
                      <RechartsTooltip
                        formatter={(value) => [`$${value}M`, "OPEX"]}
                        contentStyle={{
                          background: theme === 'dark' ? "var(--card2)" : "#ffffff",
                          border: theme === 'dark' ? "1px solid var(--border)" : "1px solid #e2e8f0",
                          borderRadius: "10px",
                          color: theme === 'dark' ? "var(--text)" : "#0f172a",
                          boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05)"
                        }}
                        itemStyle={{ color: theme === 'dark' ? "var(--text)" : "#0f172a", fontWeight: "600" }}
                        labelStyle={{ color: theme === 'dark' ? "var(--text2)" : "#475569", marginBottom: "4px" }}
                      />
                      <Line type="monotone" dataKey="value" stroke="var(--accent)" strokeWidth={3} dot={{ r: 4, fill: "var(--accent)", strokeWidth: 2, stroke: theme === 'dark' ? "var(--card)" : "#fff" }} activeDot={{ r: 6, strokeWidth: 0, fill: "var(--accent)" }} />
                    </LineChart>
                  </ResponsiveContainer>
                </div>
              </div>

              {/*  Crew Distribution Donut  */}
              <div className="card crew-department-card">
                <div className="ch"><h3><Users size={14} strokeWidth={2.2} style={{ color: "var(--accent2)", marginRight: "5px" }} /> Crew by Department</h3></div>
                <div className="donut-wrap">
                  <div className="donut-chart">
                    <ResponsiveContainer width="100%" height="100%">
                      <RechartsPieChart>
                        <Pie
                          data={crewDepartmentData}
                          dataKey="count"
                          nameKey="label"
                          cx="50%"
                          cy="50%"
                          innerRadius={55}
                          outerRadius={80}
                          paddingAngle={2}
                          stroke={theme === 'dark' ? "var(--card)" : "#ffffff"}
                          strokeWidth={3}
                        >
                          {crewDepartmentData.map((item) => (
                            <Cell key={item.label} fill={item.color} />
                          ))}
                        </Pie>
                        <RechartsTooltip
                          formatter={(value, name) => [`${value} crew`, name]}
                          offset={18}
                          position={{ x: 12, y: 12 }}
                          contentStyle={{
                            background: theme === 'dark' ? "var(--card2)" : "#ffffff",
                            border: theme === 'dark' ? "1px solid var(--border)" : "1px solid #e2e8f0",
                            borderRadius: "10px",
                            color: theme === 'dark' ? "var(--text)" : "#0f172a",
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.05), 0 2px 4px -1px rgba(0, 0, 0, 0.03)"
                          }}
                          itemStyle={{ color: theme === 'dark' ? "var(--text)" : "#0f172a", fontWeight: "600" }}
                          labelStyle={{ color: theme === 'dark' ? "var(--text2)" : "#475569" }}
                        />
                      </RechartsPieChart>
                    </ResponsiveContainer>
                    <div className="donut-center">{totalCrew.toLocaleString()}</div>
                  </div>
                  <div className="donut-legend">
                    {crewDepartmentData.map((item) => (
                      <div className="dl" key={item.label}>
                        <div className="dot" style={{ background: item.color }}></div>
                        {item.label} — {item.count} ({Math.round((item.count / totalCrew) * 100)}%)
                      </div>
                    ))}
                  </div>
                </div>
                <div className="ai-panel" style={{ marginTop: "12px" }}>
                  <div className="ai-label"><Users size={12} strokeWidth={2.2} /> CREW MIX ANALYSIS</div>
                  <p>
                    The largest department is <strong>{largestDepartment?.label}</strong> with <strong>{largestDepartment?.count}</strong> crew, contributing <strong>{Math.round(((largestDepartment?.count || 0) / totalCrew) * 100)}%</strong> of total manpower.
                  </p>
                  <p style={{ marginTop: "8px" }}>
                    Overall crew mix is <strong>{officersShare}% officers</strong>, <strong>{ratingsShare}% ratings</strong>, and <strong>{supportShare}% catering/support</strong>. This supports the current OPEX run-rate of <strong>${costPerCrewK.toFixed(1)}K per crew member</strong> for {latestOpex.month}.
                  </p>
                </div>
              </div>
            </div>

            {/*  Direct Reports Status + AI Insights  */}
            <div className="row">
              <div className="card c2">
                <div className="ch"><h3><Network size={14} strokeWidth={2.2} style={{ color: "var(--gold)", marginRight: "5px" }} /> Direct Reports Status</h3><button className="tbtn" onClick={() => nav('direct-reports')}>View All <ArrowRight size={13} strokeWidth={2.2} /></button></div>
                <div className="tw"><table><thead><tr><th>Name</th><th>Role</th><th>Pending Actions</th><th>Last Report</th><th>Status</th></tr></thead>
                  <tbody>
                    <tr><td><strong>James Henderson</strong></td><td>Fleet Director</td><td><span className="b b-gold">3 items</span></td><td>15 Apr 2026</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td><strong>Maria Santos</strong></td><td>HR Director</td><td><span className="b b-blue">5 items</span></td><td>14 Apr 2026</td><td><span className="b b-green">Active</span></td></tr>
                    <tr><td><strong>Capt. Richard Osei</strong></td><td>DPA</td><td><span className="b b-green">0 items</span></td><td>16 Apr 2026</td><td><span className="b b-green">Active</span></td></tr>
                  </tbody></table></div>
              </div>
              <div className="card c2">
                <div className="ai-panel">
                  <div className="ai-label"><Bot size={12} strokeWidth={2.2} /> AI EXECUTIVE INSIGHTS — April 2026</div>
                  <p><strong>Crew Cost Trend:</strong> Monthly OPEX has moved from <strong>${monthlyOpexData[0].value.toFixed(2)}M</strong> in {monthlyOpexData[0].month} to <strong>${latestOpex.value.toFixed(2)}M</strong> in {latestOpex.month}, with an average run-rate of <strong>${avgOpex.toFixed(2)}M</strong>. Cost efficiency is currently tracking at <strong>${costPerCrewK.toFixed(1)}K per crew member</strong>.</p>
                  <p style={{ marginTop: "8px" }}><strong>Risk Alert:</strong> MT Coral Sea has 2 critical vacancies (C/O + Bosun) for 12 days. Manning below company standard. AI recommends cross-fleet transfer from MV Nordic Star — match score 94%.</p>
                  <p style={{ marginTop: "8px" }}><strong>Department Mix:</strong> <strong>{largestDepartment?.label}</strong> remains the largest manpower block, while officers represent <strong>{officersShare}%</strong> of the workforce. Recommend protecting officer retention first, as this segment has the highest replacement cost impact on monthly OPEX.</p>
                </div>
              </div>
            </div>

            {/*  Recent Activity Timeline  */}
            <div className="card">
              <div className="ch"><h3><Clock3 size={14} strokeWidth={2.2} style={{ color: "var(--text2)", marginRight: "5px" }} /> Recent Activity Feed</h3></div>
              <div className="tl-item"><div className="tl-dot" style={{ background: "rgba(232,69,69,.15)", borderColor: "var(--danger)", color: "var(--danger)" }}><Gavel size={12} strokeWidth={2.2} /></div><div className="tl-body"><div className="tt">Legal Escalation — MLC Complaint (MV Pacific Dawn)</div><div className="tm">Escalated by HR Director Maria Santos · 2 hours ago · Budget: $12,000</div></div></div>
              <div className="tl-item"><div className="tl-dot" style={{ background: "rgba(244,185,66,.15)", borderColor: "var(--gold)", color: "var(--gold)" }}><DollarSign size={12} strokeWidth={2.2} /></div><div className="tl-body"><div className="tt">Budget Approval Request — STCW Training $45,000</div><div className="tm">Submitted by Crewing Manager → HR Director approved → Awaiting MD · 1 day ago</div></div></div>
              <div className="tl-item"><div className="tl-dot" style={{ background: "rgba(46,204,113,.15)", borderColor: "var(--success)", color: "var(--success)" }}><Check size={12} strokeWidth={2.2} /></div><div className="tl-body"><div className="tt">You approved: Crew Recruitment Drive — 15 Officers ($68,000)</div><div className="tm">Approved · 2 days ago · Execution started by HR Director</div></div></div>
              <div className="tl-item"><div className="tl-dot" style={{ background: "rgba(26,143,227,.15)", borderColor: "var(--accent)", color: "var(--accent)" }}><BarChart3 size={12} strokeWidth={2.2} /></div><div className="tl-body"><div className="tt">Q1 2026 Board Report — Finalized</div><div className="tm">Generated by system · 3 days ago · Ready for download</div></div></div>
            </div>
          </div>

          {/*  ═══════════════════════════════════════════════════
     SCREEN 2: FINANCIAL OVERVIEW
     ═══════════════════════════════════════════════════  */}
          <div className={`screen ${isScreenActive('financials') ? 'active' : ''}`} id="sc-financials">
            <div className="sh"><div><h2>Financial Overview</h2><div className="sub">Budget vs Actual · OPEX breakdown · Cost per vessel · Forecast</div></div>
              <div className="sh-actions"><select className="fsel"><option>YTD 2026</option><option>Q1 2026</option><option>2025 Full Year</option></select><button className="tbtn gold"><Download size={14} strokeWidth={2.2} /> Export Report</button></div>
            </div>

            <div className="tabs">
              <button className={`tb ${isTabActive('fin-tabs', 0) ? 'active' : ''}`} onClick={() => switchTab('fin-tabs', 0)}>Budget vs Actual</button>
              <button className={`tb ${isTabActive('fin-tabs', 1) ? 'active' : ''}`} onClick={() => switchTab('fin-tabs', 1)}>OPEX Breakdown</button>
              <button className={`tb ${isTabActive('fin-tabs', 2) ? 'active' : ''}`} onClick={() => switchTab('fin-tabs', 2)}>Cost per Vessel</button>
              <button className={`tb ${isTabActive('fin-tabs', 3) ? 'active' : ''}`} onClick={() => switchTab('fin-tabs', 3)}>Forecast & Projections</button>
              <button className={`tb ${isTabActive('fin-tabs', 4) ? 'active' : ''}`} onClick={() => switchTab('fin-tabs', 4)}>Vendor Spend</button>
            </div>
            <div className="tab-panels" id="fin-tabs">
              {/*  Budget vs Actual  */}
              <div className={`tp ${isTabActive('fin-tabs', 0) ? 'active' : ''}`}>
                <div className="row">
                  <div className="sc c4"><div className="sl">ANNUAL BUDGET</div><div className="sv">$50.4M</div><div className="ss">Approved Jan 2026</div></div>
                  <div className="sc c4"><div className="sl">YTD ACTUAL (Q1)</div><div className="sv">$12.6M</div><div className="ss">25.0% of budget</div><div className="pb"><div className="pf g" style={{ width: "25%" }}></div></div></div>
                  <div className="sc c4"><div className="sl">YTD VARIANCE</div><div className="sv" style={{ color: "var(--success)" }}>-$630K</div><div className="ss">Under budget by 4.8%</div></div>
                  <div className="sc c4"><div className="sl">FULL YEAR FORECAST</div><div className="sv">$49.1M</div><div className="ss">Projected savings $1.3M</div></div>
                </div>
                <div className="card">
                  <div className="ch"><h3>Budget vs Actual by Category — Q1 2026</h3></div>
                  <div className="tw"><table><thead><tr><th>Cost Category</th><th>Annual Budget</th><th>Q1 Budget</th><th>Q1 Actual</th><th>Variance ($)</th><th>Variance (%)</th><th>Trend</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Crew Wages & Allotments</strong></td><td>$33.6M</td><td>$8.40M</td><td>$8.04M</td><td style={{ color: "var(--success)" }}>-$360K</td><td style={{ color: "var(--success)" }}>-4.3%</td><td>↓ Improving</td><td><span className="b b-green">Under</span></td></tr>
                      <tr><td><strong>Travel & Crew Change</strong></td><td>$4.8M</td><td>$1.20M</td><td>$1.26M</td><td style={{ color: "var(--danger)" }}>+$60K</td><td style={{ color: "var(--danger)" }}>+5.0%</td><td>↑ Rising</td><td><span className="b b-red">Over</span></td></tr>
                      <tr><td><strong>Training & Development</strong></td><td>$3.6M</td><td>$900K</td><td>$820K</td><td style={{ color: "var(--success)" }}>-$80K</td><td style={{ color: "var(--success)" }}>-8.9%</td><td>↓ Under-utilized</td><td><span className="b b-gold">Watch</span></td></tr>
                      <tr><td><strong>Manning Agency Fees</strong></td><td>$2.4M</td><td>$600K</td><td>$590K</td><td style={{ color: "var(--success)" }}>-$10K</td><td style={{ color: "var(--success)" }}>-1.7%</td><td>→ Stable</td><td><span className="b b-green">On Track</span></td></tr>
                      <tr><td><strong>Insurance & P&I</strong></td><td>$3.6M</td><td>$900K</td><td>$900K</td><td>$0</td><td>0.0%</td><td>→ Fixed</td><td><span className="b b-green">On Track</span></td></tr>
                      <tr><td><strong>Medical & Welfare</strong></td><td>$1.2M</td><td>$300K</td><td>$280K</td><td style={{ color: "var(--success)" }}>-$20K</td><td style={{ color: "var(--success)" }}>-6.7%</td><td>↓</td><td><span className="b b-green">Under</span></td></tr>
                      <tr><td><strong>Victualling</strong></td><td>$1.2M</td><td>$300K</td><td>$320K</td><td style={{ color: "var(--danger)" }}>+$20K</td><td style={{ color: "var(--danger)" }}>+6.7%</td><td>↑ Food costs</td><td><span className="b b-gold">Watch</span></td></tr>
                      <tr style={{ background: "var(--card2)", fontWeight: "700" }}><td><strong>TOTAL</strong></td><td><strong>$50.4M</strong></td><td><strong>$12.60M</strong></td><td><strong>$12.17M</strong></td><td style={{ color: "var(--success)" }}><strong>-$430K</strong></td><td style={{ color: "var(--success)" }}><strong>-3.4%</strong></td><td></td><td><span className="b b-green">Healthy</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              {/*  OPEX Breakdown  */}
              <div className={`tp ${isTabActive('fin-tabs', 1) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>OPEX Breakdown by Fleet Segment — Q1 2026</h3></div>
                  <div className="tw"><table><thead><tr><th>Segment</th><th>Vessels</th><th>Crew</th><th>Wages</th><th>Travel</th><th>Training</th><th>Agency</th><th>Total OPEX</th><th>Cost/Vessel/Day</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Bulk Carriers</strong></td><td>18</td><td>396</td><td>$3.08M</td><td>$480K</td><td>$310K</td><td>$225K</td><td>$4.10M</td><td>$7,530</td></tr>
                      <tr><td><strong>Tankers</strong></td><td>12</td><td>324</td><td>$2.78M</td><td>$340K</td><td>$280K</td><td>$180K</td><td>$3.58M</td><td>$9,860</td></tr>
                      <tr><td><strong>Containers</strong></td><td>10</td><td>240</td><td>$1.60M</td><td>$260K</td><td>$140K</td><td>$110K</td><td>$2.11M</td><td>$6,970</td></tr>
                      <tr><td><strong>Gas Carriers</strong></td><td>7</td><td>196</td><td>$1.72M</td><td>$180K</td><td>$140K</td><td>$95K</td><td>$2.14M</td><td>$10,090</td></tr>
                    </tbody></table></div>
                </div>
              </div>
              {/*  Cost per Vessel  */}
              <div className={`tp ${isTabActive('fin-tabs', 2) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Top 10 Vessels by Crew Cost — Q1 2026</h3></div>
                  <div className="tw"><table><thead><tr><th>#</th><th>Vessel</th><th>Type</th><th>POB</th><th>Q1 Cost</th><th>Daily Rate</th><th>vs Fleet Avg</th><th>Reason</th></tr></thead>
                    <tbody>
                      <tr><td>1</td><td><strong>MT LNG Spirit</strong></td><td>Gas Carrier</td><td>30</td><td>$345K</td><td>$11,500</td><td><span className="b b-red">+35%</span></td><td>LNG-qualified crew premium</td></tr>
                      <tr><td>2</td><td><strong>MT Coral Sea</strong></td><td>Tanker</td><td>25</td><td>$312K</td><td>$10,400</td><td><span className="b b-red">+22%</span></td><td>OT from vacancies</td></tr>
                      <tr><td>3</td><td><strong>MT Gulf Trader</strong></td><td>Tanker</td><td>27</td><td>$298K</td><td>$9,930</td><td><span className="b b-gold">+17%</span></td><td>Tanker allowances</td></tr>
                      <tr><td>4</td><td><strong>MV Pacific Dawn</strong></td><td>Container</td><td>24</td><td>$265K</td><td>$8,830</td><td><span className="b b-gold">+4%</span></td><td>Senior officers</td></tr>
                      <tr><td>5</td><td><strong>MV Atlantic Pioneer</strong></td><td>Bulk Carrier</td><td>22</td><td>$248K</td><td>$8,270</td><td><span className="b b-green">-3%</span></td><td>Standard</td></tr>
                    </tbody></table></div>
                </div>
              </div>
              {/*  Forecast  */}
              <div className={`tp ${isTabActive('fin-tabs', 3) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Full Year Forecast — 2026</h3></div>
                  <div className="ai-panel"><div className="ai-label"><i className="fa-solid fa-robot"></i> AI FORECAST ENGINE</div>
                    <p>Based on current trends, contract rates, and planned fleet changes, AI projects full-year OPEX at <strong>$49.1M</strong> (2.6% under budget). Key factors: improved rotation efficiency (-$680K), offset by rising travel costs (+$240K) and food inflation (+$160K).</p>
                  </div>
                  <div className="tw"><table><thead><tr><th>Quarter</th><th>Budget</th><th>Actual/Forecast</th><th>Variance</th><th>Confidence</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Q1 2026</strong> (Actual)</td><td>$12.60M</td><td>$12.17M</td><td style={{ color: "var(--success)" }}>-$430K</td><td><span className="b b-green">Actual</span></td></tr>
                      <tr><td><strong>Q2 2026</strong> (Forecast)</td><td>$12.60M</td><td>$12.35M</td><td style={{ color: "var(--success)" }}>-$250K</td><td><span className="b b-blue">High (92%)</span></td></tr>
                      <tr><td><strong>Q3 2026</strong> (Forecast)</td><td>$12.60M</td><td>$12.28M</td><td style={{ color: "var(--success)" }}>-$320K</td><td><span className="b b-gold">Medium (78%)</span></td></tr>
                      <tr><td><strong>Q4 2026</strong> (Forecast)</td><td>$12.60M</td><td>$12.30M</td><td style={{ color: "var(--success)" }}>-$300K</td><td><span className="b b-gold">Medium (72%)</span></td></tr>
                      <tr style={{ background: "var(--card2)", fontWeight: "700" }}><td><strong>FULL YEAR</strong></td><td><strong>$50.40M</strong></td><td><strong>$49.10M</strong></td><td style={{ color: "var(--success)" }}><strong>-$1.30M</strong></td><td></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              {/*  Vendor Spend  */}
              <div className={`tp ${isTabActive('fin-tabs', 4) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Top Vendor Spend — YTD 2026</h3></div>
                  <div className="tw"><table><thead><tr><th>Vendor</th><th>Category</th><th>YTD Spend</th><th>Annual Contract</th><th>% Used</th><th>Performance</th><th>Renewal</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Manila Maritime Services</strong></td><td>Manning Agent</td><td>$280K</td><td>$720K</td><td>39%</td><td><span className="b b-green">A — 94%</span></td><td>Dec 2026</td></tr>
                      <tr><td><strong>Mumbai Crew Management</strong></td><td>Manning Agent</td><td>$195K</td><td>$540K</td><td>36%</td><td><span className="b b-green">A — 91%</span></td><td>Sep 2026</td></tr>
                      <tr><td><strong>GlobalTravel Maritime</strong></td><td>Travel Agency</td><td>$420K</td><td>$1.2M</td><td>35%</td><td><span className="b b-gold">B — 82%</span></td><td>Jun 2026</td></tr>
                      <tr><td><strong>ECDIS Training Center</strong></td><td>Training</td><td>$145K</td><td>$380K</td><td>38%</td><td><span className="b b-green">A — 96%</span></td><td>Aug 2026</td></tr>
                      <tr><td><strong>West of England P&I</strong></td><td>Insurance</td><td>$900K</td><td>$3.6M</td><td>25%</td><td><span className="b b-green">A</span></td><td>Feb 2027</td></tr>
                    </tbody></table></div>
                </div>
              </div>
            </div>
          </div>

          {/*  ═══════════════════════════════════════════════════
     SCREEN 3: APPROVALS CENTER
     ═══════════════════════════════════════════════════  */}
          <div className={`screen ${isScreenActive('approvals') ? 'active' : ''}`} id="sc-approvals">
            <div className="sh"><div><h2>Approvals Center</h2><div className="sub">Items escalated to MD level — budget &gt;$10K, policy, legal, termination</div></div>
              <div className="sh-actions"><span className="b b-gold">{pendingApprovals.length} Pending</span></div>
            </div>

            <div className="tabs">
              <button className={`tb ${isTabActive('app-tabs', 0) ? 'active' : ''}`} onClick={() => switchTab('app-tabs', 0)}>Pending Approvals ({pendingApprovals.length})</button>
              <button className={`tb ${isTabActive('app-tabs', 1) ? 'active' : ''}`} onClick={() => switchTab('app-tabs', 1)}>Recently Approved</button>
              <button className={`tb ${isTabActive('app-tabs', 2) ? 'active' : ''}`} onClick={() => switchTab('app-tabs', 2)}>Rejected / Returned</button>
              <button className={`tb ${isTabActive('app-tabs', 3) ? 'active' : ''}`} onClick={() => switchTab('app-tabs', 3)}>Approval History</button>
            </div>
            <div className="tab-panels" id="app-tabs">
              <div className={`tp ${isTabActive('app-tabs', 0) ? 'active' : ''}`}>
                <div className="fbar">
                  <select className="fsel"><option>All Types</option><option>Budget (&gt;$10K)</option><option>Legal / Disciplinary</option><option>Policy / Strategic</option><option>Contract (Senior Officer)</option></select>
                  <select className="fsel"><option>All Priority</option><option>Critical</option><option>High</option><option>Normal</option></select>
                  <select className="fsel"><option>Escalated By</option><option>Fleet Director</option><option>HR Director</option><option>DPA</option><option>Crewing Manager</option></select>
                </div>
                <div className="card" style={{ marginBottom: "14px" }}>
                  <div className="ch"><h3 style={{ color: "var(--danger)" }}><i className="fa-solid fa-triangle-exclamation"></i> Critical — Requires Immediate Action</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Type</th><th>Subject</th><th>Amount</th><th>Escalated By</th><th>Date</th><th>SLA</th><th>Actions</th></tr></thead>
                    <tbody>
                      {pendingApprovals.filter(a => a.priority === 'critical').map((app) => (
                        <tr key={app.id}>
                          <td>{app.id}</td>
                          <td><span className={`b b-${app.typeColor}`}>{app.type}</span></td>
                          <td>{app.subject}</td>
                          <td>{app.amount}</td>
                          <td>{app.escalatedBy}</td>
                          <td>{app.date}</td>
                          <td><span className={`b b-${app.slaColor}`}>{app.sla}</span></td>
                          <td>
                            <div className="action-stack">
                              {app.type === 'Policy' ? (
                                <>
                                  <button className="tbtn success" onClick={() => openPolicyModal(app.id, app.subject, app.amount, app.escalatedBy, app.desc)}><Check size={12} strokeWidth={2.2} /> Approve</button>
                                  <button className="tbtn danger" onClick={() => openPolicyModal(app.id, app.subject, app.amount, app.escalatedBy, '')}><X size={12} strokeWidth={2.2} /> Reject</button>
                                </>
                              ) : (
                                <>
                                  <button className="tbtn success" onClick={() => openModal(app.modal)}><Check size={12} strokeWidth={2.2} /> Approve</button>
                                  <button className="tbtn danger" onClick={() => openModal(app.modal)}><X size={12} strokeWidth={2.2} /> Reject</button>
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody></table></div>
                </div>
                <div className="card">
                  <div className="ch"><h3>Standard Approvals</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Type</th><th>Subject</th><th>Amount</th><th>Escalated By</th><th>Date</th><th>SLA</th><th>Actions</th></tr></thead>
                    <tbody>
                      {pendingApprovals.filter(a => a.priority === 'standard').map((app) => (
                        <tr key={app.id}>
                          <td>{app.id}</td>
                          <td><span className={`b b-${app.typeColor}`}>{app.type}</span></td>
                          <td>{app.subject}</td>
                          <td>{app.amount}</td>
                          <td>{app.escalatedBy}</td>
                          <td>{app.date}</td>
                          <td><span className={`b b-${app.slaColor}`}>{app.sla}</span></td>
                          <td>
                            <div className="action-stack">
                              {app.type === 'Policy' ? (
                                <>
                                  <button className="tbtn success" onClick={() => openPolicyModal(app.id, app.subject, app.amount, app.escalatedBy, app.desc)}><Check size={12} strokeWidth={2.2} /> Approve</button>
                                  <button className="tbtn danger" onClick={() => openPolicyModal(app.id, app.subject, app.amount, app.escalatedBy, '')}><X size={12} strokeWidth={2.2} /> Reject</button>
                                </>
                              ) : app.type === 'Budget' ? (
                                <>
                                  <button className="tbtn success" onClick={() => openGenBudgetModal(app.id, app.subject, app.amount, app.escalatedBy, app.desc, app.costCenter, app.vendor)}><Check size={12} strokeWidth={2.2} /> Approve</button>
                                  <button className="tbtn danger" onClick={() => openGenBudgetModal(app.id, app.subject, app.amount, app.escalatedBy, '', '', '')}><X size={12} strokeWidth={2.2} /> Reject</button>
                                </>
                              ) : (
                                <>
                                  <button className="tbtn success" onClick={() => openModal(app.modal)}><Check size={12} strokeWidth={2.2} /> Approve</button>
                                  <button className="tbtn danger" onClick={() => openModal(app.modal)}><X size={12} strokeWidth={2.2} /> Reject</button>
                                  {(app.type === 'Termination' || app.type === 'Contract') && <button className="tbtn" onClick={() => openModal(app.modal)}><Eye size={12} strokeWidth={2.2} /> Review</button>}
                                </>
                              )}
                            </div>
                          </td>
                        </tr>
                      ))}
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('app-tabs', 1) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Recently Approved by MD</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Subject</th><th>Amount</th><th>Approved</th><th>Executed By</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>MD-2026-033</td><td>CBA rate adjustment — Ukrainian officers +5%</td><td>$18,400/mo</td><td>08 Apr</td><td>HR Director</td><td><span className="b b-green">Implemented</span></td></tr>
                      <tr><td>MD-2026-032</td><td>New vessel crewing — MV Northern Light</td><td>$185,000</td><td>05 Apr</td><td>Crewing Manager</td><td><span className="b b-blue">In Progress (72%)</span></td></tr>
                      <tr><td>MD-2026-031</td><td>DPA safety equipment fleet upgrade</td><td>$34,000</td><td>02 Apr</td><td>DPA</td><td><span className="b b-green">Complete</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('app-tabs', 2) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Rejected / Returned for Review</h3></div>
                  <div className="tw"><table><thead><tr><th>ID</th><th>Subject</th><th>Amount</th><th>Rejected</th><th>Reason</th><th>Returned To</th><th>Resubmission</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td>MD-2026-029</td><td>Premium travel class for all officers</td><td>$240,000/yr</td><td>28 Mar</td><td>Cost not justified — request economy + exceptions</td><td>Fleet Director</td><td><span className="b b-gold">Revised — Awaiting Resubmission</span></td><td><div className="action-stack"><button className="tbtn" onClick={() => openOriginalBudgetModal('MD-2026-029', 'Premium travel class for all officers', '$240,000/yr', 'Fleet Director', 'Original submission requested business class for all officers. MD asked for economy default with exception criteria.', 'Travel & Crew Change — CC-4800', 'Global Air Partner')}><Eye size={12} strokeWidth={2.2} /> View Original</button><button className="tbtn pri" onClick={() => openModal('review-resubmission')}><RefreshCcw size={12} strokeWidth={2.2} /> Re-review</button></div></td></tr>
                      <tr><td>MD-2026-027</td><td>New manning agent contract (Indonesia)</td><td>$180,000/yr</td><td>20 Mar</td><td>Need 3 vendor quotes — resubmit with comparison</td><td>Crewing Manager</td><td><span className="b b-blue">Resubmitted 12 Apr — 3 quotes attached</span></td><td><div className="action-stack"><button className="tbtn" onClick={() => openOriginalBudgetModal('MD-2026-027', 'New manning agent contract (Indonesia)', '$180,000/yr', 'Crewing Manager', 'Original submission — missing quotes.', 'Manning Agency — CC-2400', 'PT Indo Maritime')}><Eye size={12} strokeWidth={2.2} /> View Original</button><button className="tbtn success" onClick={() => openModal('review-resubmission')}><RefreshCcw size={12} strokeWidth={2.2} /> Re-review</button></div></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('app-tabs', 3) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Full Approval History — 2026</h3></div>
                  <div className="fbar"><select className="fsel"><option>All Months</option><option>April 2026</option><option>March 2026</option><option>February 2026</option><option>January 2026</option></select></div>
                  <div className="row">
                    <div className="sc c4"><div className="sl">TOTAL PROCESSED</div><div className="sv">41</div><div className="ss">YTD 2026</div></div>
                    <div className="sc c4"><div className="sl">APPROVED</div><div className="sv" style={{ color: "var(--success)" }}>33</div><div className="ss">80% approval rate</div></div>
                    <div className="sc c4"><div className="sl">REJECTED</div><div className="sv" style={{ color: "var(--danger)" }}>5</div><div className="ss">12% rejection rate</div></div>
                    <div className="sc c4"><div className="sl">RETURNED</div><div className="sv" style={{ color: "var(--gold)" }}>3</div><div className="ss">For additional info</div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  ═══════════════════════════════════════════════════
     SCREEN 4: DIRECT REPORTS
     ═══════════════════════════════════════════════════  */}
          <div className={`screen ${isScreenActive('direct-reports') ? 'active' : ''}`} id="sc-direct-reports">
            <div className="sh"><div><h2>Direct Reports</h2><div className="sub">Fleet Director · HR Director · DPA — Performance, pending items, communication</div></div></div>

            <div className="tabs">
              <button className={`tb ${isTabActive('dr-tabs', 0) ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 0)}>Overview</button>
              <button className={`tb ${isTabActive('dr-tabs', 1) ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 1)}>Fleet Director</button>
              <button className={`tb ${isTabActive('dr-tabs', 2) ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 2)}>HR Director</button>
              <button className={`tb ${isTabActive('dr-tabs', 3) ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 3)}>DPA</button>
              <button className={`tb ${isTabActive('dr-tabs', 4) ? 'active' : ''}`} onClick={() => switchTab('dr-tabs', 4)}>Hierarchy View</button>
            </div>
            <div className="tab-panels" id="dr-tabs">
              <div className={`tp ${isTabActive('dr-tabs', 0) ? 'active' : ''}`}>
                <div className="row">
                  <div className="card c3" style={{ borderLeft: "3px solid var(--accent)" }}>
                    <h3 style={{ marginBottom: "12px" }}><i className="fa-solid fa-compass" style={{ color: "var(--accent)" }}></i> James Henderson — Fleet Director</h3>
                    <div style={{ fontSize: "12px", color: "var(--text2)", marginBottom: "8px" }}>Responsible for: {fleetVesselsList.length || 47} vessels, fleet operations, vessel allocation</div>
                    <div className="tw"><table><tbody>
                      <tr><td style={{ color: "var(--text2)", width: "140px" }}>Pending Actions</td><td><span className="b b-gold">{pendingApprovals.filter(a => a.escalatedBy === 'Fleet Director').length} items</span></td></tr>
                      <tr><td style={{ color: "var(--text2)" }}>Last Report Submitted</td><td>15 Apr 2026</td></tr>
                      <tr><td style={{ color: "var(--text2)" }}>Items Escalated to MD</td><td>{pendingApprovals.filter(a => a.escalatedBy === 'Fleet Director').length} this month</td></tr>
                      <tr><td style={{ color: "var(--text2)" }}>KPI Score (Q1)</td><td><span className="b b-green">92/100</span></td></tr>
                    </tbody></table></div>
                  </div>
                  <div className="card c3" style={{ borderLeft: "3px solid var(--accent2)" }}>
                    <h3 style={{ marginBottom: "12px" }}><i className="fa-solid fa-user-tie" style={{ color: "var(--accent2)" }}></i> Maria Santos — HR Director</h3>
                    <div style={{ fontSize: "12px", color: "var(--text2)", marginBottom: "8px" }}>Responsible for: {totalCrew.toLocaleString()} crew, HR policies, contracts, payroll</div>
                    <div className="tw"><table><tbody>
                      <tr><td style={{ color: "var(--text2)", width: "140px" }}>Pending Actions</td><td><span className="b b-blue">{pendingApprovals.filter(a => a.escalatedBy === 'HR Director').length} items</span></td></tr>
                      <tr><td style={{ color: "var(--text2)" }}>Last Report Submitted</td><td>14 Apr 2026</td></tr>
                      <tr><td style={{ color: "var(--text2)" }}>Items Escalated to MD</td><td>{pendingApprovals.filter(a => a.escalatedBy === 'HR Director').length} this month</td></tr>
                      <tr><td style={{ color: "var(--text2)" }}>KPI Score (Q1)</td><td><span className="b b-green">88/100</span></td></tr>
                    </tbody></table></div>
                  </div>
                  <div className="card c3" style={{ borderLeft: "3px solid var(--danger)" }}>
                    <h3 style={{ marginBottom: "12px" }}><i className="fa-solid fa-shield-halved" style={{ color: "var(--danger)" }}></i> Capt. Richard Osei — DPA</h3>
                    <div style={{ fontSize: "12px", color: "var(--text2)", marginBottom: "8px" }}>Responsible for: ISM compliance, safety, audits, emergency response</div>
                    <div className="tw"><table><tbody>
                      <tr><td style={{ color: "var(--text2)", width: "140px" }}>Pending Actions</td><td><span className="b b-green">0 items</span></td></tr>
                      <tr><td style={{ color: "var(--text2)" }}>Last Report Submitted</td><td>16 Apr 2026</td></tr>
                      <tr><td style={{ color: "var(--text2)" }}>Items Escalated to MD</td><td>0 this month</td></tr>
                      <tr><td style={{ color: "var(--text2)" }}>KPI Score (Q1)</td><td><span className="b b-green">96/100</span></td></tr>
                    </tbody></table></div>
                  </div>
                </div>
              </div>
              <div className={`tp ${isTabActive('dr-tabs', 1) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Fleet Director — James Henderson — Detailed View</h3></div>
                  <div className="tw"><table><thead><tr><th>Metric</th><th>Target</th><th>Actual</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>Fleet Utilization</td><td>95%</td><td>94.7%</td><td><span className="b b-gold">Near Target</span></td></tr>
                      <tr><td>On-time Crew Changes</td><td>95%</td><td>89%</td><td><span className="b b-red">Below Target</span></td></tr>
                      <tr><td>Vessel Allocation Efficiency</td><td>90%</td><td>93%</td><td><span className="b b-green">Above Target</span></td></tr>
                      <tr><td>Manning Level (fleet avg)</td><td>98%</td><td>96.4%</td><td><span className="b b-gold">Near Target</span></td></tr>
                      <tr><td>Cross-fleet Transfers (Q1)</td><td>—</td><td>7</td><td><span className="b b-blue">Info</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('dr-tabs', 2) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>HR Director — Maria Santos — Detailed View</h3></div>
                  <div className="tw"><table><thead><tr><th>Metric</th><th>Target</th><th>Actual</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>Crew Retention Rate</td><td>85%</td><td>87.2%</td><td><span className="b b-green">Above Target</span></td></tr>
                      <tr><td>Contract Processing Time</td><td>5 days</td><td>4.2 days</td><td><span className="b b-green">Above Target</span></td></tr>
                      <tr><td>MLC Compliance</td><td>100%</td><td>99.1%</td><td><span className="b b-gold">1 Observation</span></td></tr>
                      <tr><td>Payroll Accuracy</td><td>99.5%</td><td>99.8%</td><td><span className="b b-green">Excellent</span></td></tr>
                      <tr><td>Open HR Cases</td><td>0</td><td>4</td><td><span className="b b-red">Action Needed</span></td></tr>
                      <tr><td>Training Budget Utilization</td><td>25% (Q1)</td><td>22.8%</td><td><span className="b b-gold">Under-spent</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('dr-tabs', 3) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>DPA — Capt. Richard Osei — Detailed View</h3></div>
                  <div className="tw"><table><thead><tr><th>Metric</th><th>Target</th><th>Actual</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>ISM Compliance (fleet avg)</td><td>98%</td><td>98.4%</td><td><span className="b b-green">Above Target</span></td></tr>
                      <tr><td>PSC Detentions</td><td>0</td><td>0</td><td><span className="b b-green">Clean Record</span></td></tr>
                      <tr><td>Open Audit Findings</td><td>&lt;5</td><td>14</td><td><span className="b b-red">3 Major NCRs</span></td></tr>
                      <tr><td>LTIF</td><td>&lt;0.5</td><td>0.32</td><td><span className="b b-green">Excellent</span></td></tr>
                      <tr><td>Safety Incidents (YTD)</td><td>&lt;5</td><td>7</td><td><span className="b b-gold">Above Target</span></td></tr>
                      <tr><td>D&A Test Positive Rate</td><td>0%</td><td>0%</td><td><span className="b b-green">Clean</span></td></tr>
                      <tr><td>Emergency Drills Compliance</td><td>100%</td><td>97%</td><td><span className="b b-gold">2 Overdue</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('dr-tabs', 4) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Full Organization Hierarchy</h3></div>
                  <div className="hierarchy-flow">
                    <div className="h-node" style={{ background: "linear-gradient(135deg,var(--gold),#d4a030)", color: "#000" }}><i className="fa-solid fa-crown"></i> Managing Director (You)<small>Strategic Approvals &gt;$50K · Policy · Board</small></div>
                    <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                    <div className="h-row">
                      <div className="h-node" style={{ background: "rgba(26,143,227,.2)", border: "1px solid var(--accent)", color: "var(--text)" }}><i className="fa-solid fa-compass"></i> Fleet Director<small>James Henderson · {fleetVesselsList.length || 47} vessels</small></div>
                      <div className="h-node" style={{ background: "rgba(15,196,181,.2)", border: "1px solid var(--accent2)", color: "var(--text)" }}><i className="fa-solid fa-user-tie"></i> HR Director<small>Maria Santos · {totalCrew.toLocaleString()} crew</small></div>
                      <div className="h-node" style={{ background: "rgba(232,69,69,.2)", border: "1px solid var(--danger)", color: "var(--text)" }}><i className="fa-solid fa-shield-halved"></i> DPA<small>Capt. Richard Osei · Safety</small></div>
                    </div>
                    <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                    <div className="h-node" style={{ background: "rgba(26,143,227,.1)", border: "1px solid var(--border)", color: "var(--text)" }}><i className="fa-solid fa-users-gear"></i> Crewing Manager<small>Reports to HR Dir + Fleet Dir</small></div>
                    <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                    <div className="h-node" style={{ background: "rgba(46,204,113,.1)", border: "1px solid var(--border)", color: "var(--text)" }}><i className="fa-solid fa-user-check"></i> Crewing Superintendent(s)<small>Vessel group oversight</small></div>
                    <div className="h-arrow"><i className="fa-solid fa-arrow-down"></i></div>
                    <div className="h-row">
                      <div className="h-node" style={{ background: "rgba(152,175,199,.08)", border: "1px solid var(--border)", color: "var(--text2)", fontSize: "11px" }}>Crewing Officer(s)</div>
                      <div className="h-node" style={{ background: "rgba(152,175,199,.05)", border: "1px solid var(--border)", color: "var(--text2)", fontSize: "11px" }}>Crewing Assistant(s)</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  ═══════════════════════════════════════════════════
     SCREEN 5: BOARD REPORTS
     ═══════════════════════════════════════════════════  */}
          <div className={`screen ${isScreenActive('board-reports') ? 'active' : ''}`} id="sc-board-reports">
            <div className="sh"><div><h2>Board Reports</h2><div className="sub">Quarterly board packs, annual reviews, compliance certificates</div></div>
              <div className="sh-actions"><button className="tbtn gold"><i className="fa-solid fa-magic-wand-sparkles"></i> AI Generate Board Pack</button></div>
            </div>
            <div className="tabs">
              <button className={`tb ${isTabActive('br-tabs', 0) ? 'active' : ''}`} onClick={() => switchTab('br-tabs', 0)}>Quarterly Reports</button>
              <button className={`tb ${isTabActive('br-tabs', 1) ? 'active' : ''}`} onClick={() => switchTab('br-tabs', 1)}>Annual Review</button>
              <button className={`tb ${isTabActive('br-tabs', 2) ? 'active' : ''}`} onClick={() => switchTab('br-tabs', 2)}>Compliance Certificates</button>
              <button className={`tb ${isTabActive('br-tabs', 3) ? 'active' : ''}`} onClick={() => switchTab('br-tabs', 3)}>Generate New Report</button>
            </div>
            <div className="tab-panels" id="br-tabs">
              <div className={`tp ${isTabActive('br-tabs', 0) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Quarterly Board Reports — 2026</h3></div>
                  <div className="tw"><table><thead><tr><th>Report</th><th>Period</th><th>Status</th><th>Generated</th><th>Pages</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Q1 2026 — Crew Operations Report</strong></td><td>Jan–Mar 2026</td><td><span className="b b-green">Final — Approved</span></td><td>01 Apr 2026</td><td>24</td><td><div className="action-stack"><button className="tbtn"><Download size={12} strokeWidth={2.2} /> PDF</button><button className="tbtn"><FileText size={12} strokeWidth={2.2} /> DOCX</button></div></td></tr>
                      <tr><td><strong>Q1 2026 — Financial Summary</strong></td><td>Jan–Mar 2026</td><td><span className="b b-green">Final</span></td><td>05 Apr 2026</td><td>18</td><td><div className="action-stack"><button className="tbtn"><Download size={12} strokeWidth={2.2} /> PDF</button></div></td></tr>
                      <tr><td><strong>Q1 2026 — Safety & Compliance</strong></td><td>Jan–Mar 2026</td><td><span className="b b-gold">Draft — Under Review</span></td><td>12 Apr 2026</td><td>16</td><td><div className="action-stack"><button className="tbtn"><PenSquare size={12} strokeWidth={2.2} /> Edit</button><button className="tbtn success"><Check size={12} strokeWidth={2.2} /> Finalize</button></div></td></tr>
                      <tr><td><strong>Q2 2026 — Fleet Manning Forecast</strong></td><td>Apr–Jun 2026</td><td><span className="b b-blue">In Progress</span></td><td>—</td><td>—</td><td><div className="action-stack"><button className="tbtn"><Eye size={12} strokeWidth={2.2} /> Preview</button></div></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('br-tabs', 1) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Annual Review — 2025 (Completed)</h3></div>
                  <div className="tw"><table><thead><tr><th>Document</th><th>Status</th><th>Presented</th><th>Actions</th></tr></thead>
                    <tbody>
                      <tr><td>Annual Crew Performance Report 2025</td><td><span className="b b-green">Approved by Board</span></td><td>15 Jan 2026</td><td><button className="tbtn"><i className="fa-solid fa-download"></i></button></td></tr>
                      <tr><td>Annual Budget Review & 2026 Budget Proposal</td><td><span className="b b-green">Approved</span></td><td>15 Jan 2026</td><td><button className="tbtn"><i className="fa-solid fa-download"></i></button></td></tr>
                      <tr><td>Annual Safety & Compliance Report</td><td><span className="b b-green">Approved</span></td><td>15 Jan 2026</td><td><button className="tbtn"><i className="fa-solid fa-download"></i></button></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('br-tabs', 2) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Compliance Certificates — Current</h3></div>
                  <div className="tw"><table><thead><tr><th>Certificate</th><th>Issuing Authority</th><th>Valid From</th><th>Valid To</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>Document of Compliance (DOC)</td><td>Panama Maritime Authority</td><td>15 Mar 2024</td><td>15 Mar 2029</td><td><span className="b b-green">Valid</span></td></tr>
                      <tr><td>MLC Certificate</td><td>Panama Maritime Authority</td><td>01 Jan 2025</td><td>01 Jan 2030</td><td><span className="b b-green">Valid</span></td></tr>
                      <tr><td>ISM Code Compliance</td><td>DNV</td><td>12 Jun 2023</td><td>12 Jun 2028</td><td><span className="b b-green">Valid</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('br-tabs', 3) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Generate New Board Report</h3></div>
                  <div className="fg">
                    <div className="fgroup"><label>Report Type</label><select className="fc"><option>Select type...</option><option>Quarterly Operations Report</option><option>Financial Summary</option><option>Safety &amp; Compliance</option><option>Fleet Manning Forecast</option><option>Annual Review</option><option>Custom Report</option></select></div>
                    <div className="fgroup"><label>Period</label><select className="fc"><option>Q2 2026 (Apr-Jun)</option><option>Q1 2026 (Jan-Mar)</option><option>H1 2026 (Jan-Jun)</option><option>Full Year 2025</option><option>Custom Range</option></select></div>
                    <div className="fgroup"><label>Prepared By</label><select className="fc" defaultValue="self"><option value="self">{displayName} — {displayRole}</option><option value="fleet-director">James Henderson — Fleet Director</option><option value="hr-director">Maria Santos — HR Director</option><option value="dpa">Capt. Richard Osei — DPA</option><option value="system">System — Auto-generated</option></select></div>
                    <div className="fgroup"><label>Approved By</label><select className="fc" defaultValue="self"><option value="self">{displayName} — {displayRole}</option><option value="board">Board of Directors</option><option value="chairman">Chairman</option></select></div>
                    <div className="fgroup"><label>Include Sections</label><select className="fc" defaultValue="standard"><option value="standard">Standard Executive Pack</option><option value="ops-finance">Operations + Financial Overview</option><option value="compliance">Safety &amp; Compliance Focus</option><option value="strategy">Strategy + KPI Scorecard</option><option value="custom">Custom Selection</option></select></div>
                    <div className="fgroup"><label>Format</label><select className="fc"><option>PDF + DOCX</option><option>PDF Only</option><option>DOCX Only</option><option>PowerPoint (PPTX)</option><option>All Formats</option></select></div>
                    <div className="fgroup"><label>Distribution List</label><select className="fc" defaultValue="board-chairman"><option value="board-chairman">Board of Directors + Chairman</option><option value="board-only">Board of Directors Only</option><option value="leadership">Leadership Team Circulation</option><option value="audit">Audit / External Recipients</option></select></div>
                    <div className="fgroup"><label>Confidentiality</label><select className="fc"><option defaultValue={true}>Confidential — Board Only</option><option>Internal — Management Team</option><option>Restricted — Named Recipients Only</option></select></div>
                    <div className="fgroup"><label>Report Language</label><select className="fc"><option defaultValue={true}>English</option><option>English + Executive Summary in Greek</option><option>English + Executive Summary in Japanese</option></select></div>
                    <div className="fgroup"><label>Include Charts &amp; Graphs</label><select className="fc"><option defaultValue={true}>Yes — Full charts with data tables</option><option>Yes — Charts only (no raw data)</option><option>No — Text and tables only</option></select></div>
                    <div className="fgroup"><label>Comparison Baseline</label><select className="fc"><option defaultValue={true}>Previous Quarter (Q1 2026)</option><option>Same Quarter Last Year (Q2 2025)</option><option>Annual Budget Target</option><option>Industry Benchmark</option></select></div>
                    <div className="fgroup"><label>Sign-off Required Before Send</label><select className="fc"><option defaultValue={true}>Yes — MD must review and sign</option><option>No — Auto-distribute after generation</option></select></div>
                  </div>
                  <div style={{ marginTop: "14px", display: "flex", gap: "8px" }}>
                    <button className="tbtn gold"><i className="fa fa-magic-wand-sparkles"></i> AI Generate Report</button>
                    <button className="tbtn"><i className="fa fa-eye"></i> Preview Before Generate</button>
                    <button className="tbtn"><i className="fa fa-save"></i> Save as Template</button>
                  </div>
                  <div className="ai-panel" style={{ marginTop: "12px" }}><div className="ai-label"><i className="fa fa-robot"></i> AI REPORT GENERATOR</div>
                    <p>AI will compile data from all modules (Financial, Crew, Compliance, Safety) and generate a professional board-ready report with charts, tables, and executive summary. The report will be prepared for the defaultValue={true} distribution list with appropriate confidentiality markings. Estimated generation time: 2-3 minutes.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  ═══════════════════════════════════════════════════
     SCREEN 6: FLEET OVERVIEW
     ═══════════════════════════════════════════════════  */}
          <div className={`screen ${isScreenActive('fleet-overview') ? 'active' : ''}`} id="sc-fleet-overview">
            <div className="sh"><div><h2>Fleet Performance</h2><div className="sub">{fleetVesselsList.length || 47} vessels — utilization, CII, manning, cost performance</div></div></div>
            <div className="tabs">
              <button className={`tb ${isTabActive('fo-tabs', 0) ? 'active' : ''}`} onClick={() => switchTab('fo-tabs', 0)}>Fleet Summary</button>
              <button className={`tb ${isTabActive('fo-tabs', 1) ? 'active' : ''}`} onClick={() => switchTab('fo-tabs', 1)}>By Segment</button>
              <button className={`tb ${isTabActive('fo-tabs', 2) ? 'active' : ''}`} onClick={() => switchTab('fo-tabs', 2)}>Vessel Ranking</button>
            </div>
            <div className="tab-panels" id="fo-tabs">
              <div className={`tp ${isTabActive('fo-tabs', 0) ? 'active' : ''}`}>
                <div className="row">
                  <div className="sc c4"><div className="sl">OPERATING</div><div className="sv">43</div><div className="ss">91.5% utilization</div></div>
                  <div className="sc c4"><div className="sl">DRY DOCK</div><div className="sv">4</div><div className="ss">2 scheduled, 2 emergency</div></div>
                  <div className="sc c4"><div className="sl">AVG CII RATING</div><div className="sv" style={{ color: "var(--success)" }}>B</div><div className="ss">38 vessels A/B, 9 vessels C</div></div>
                  <div className="sc c4"><div className="sl">FLEET MANNING</div><div className="sv">96.4%</div><div className="pb"><div className="pf o" style={{ width: "96%" }}></div></div></div>
                </div>
                <div className="card"><div className="ch"><h3>Fleet Status — All {fleetVesselsList.length || 47} Vessels</h3></div>
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Status</th><th>POB</th><th>Manning %</th><th>CII</th><th>Cost/Day</th><th>Safety Score</th><th>Issues</th></tr></thead>
                    <tbody>
                      <tr><td><strong>MV Atlantic Pioneer</strong></td><td>Bulk</td><td><span className="b b-green">At Sea</span></td><td>22/23</td><td>96%</td><td><span className="b b-green">A</span></td><td>$8,270</td><td>A</td><td>1 vacancy</td></tr>
                      <tr><td><strong>MV Pacific Dawn</strong></td><td>Container</td><td><span className="b b-green">At Sea</span></td><td>24/24</td><td>100%</td><td><span className="b b-green">A</span></td><td>$8,830</td><td>A+</td><td>—</td></tr>
                      <tr><td><strong>MT Coral Sea</strong></td><td>Tanker</td><td><span className="b b-blue">Anchorage</span></td><td>25/27</td><td>93%</td><td><span className="b b-gold">C</span></td><td>$10,400</td><td>B</td><td><span className="b b-red">2 vacancies, 3 NCRs</span></td></tr>
                      <tr><td><strong>MV Nordic Star</strong></td><td>Reefer</td><td><span className="b b-green">At Sea</span></td><td>20/20</td><td>100%</td><td><span className="b b-green">B</span></td><td>$7,200</td><td>A</td><td>—</td></tr>
                      <tr><td><strong>MT LNG Spirit</strong></td><td>Gas</td><td><span className="b b-green">At Sea</span></td><td>30/30</td><td>100%</td><td><span className="b b-green">A</span></td><td>$11,500</td><td>A</td><td>—</td></tr>
                    </tbody></table></div>
                  <div style={{ textAlign: "center", padding: "8px", color: "var(--text2)", fontSize: "11px" }}>Showing 5 of {fleetVesselsList.length || 47} vessels · <a href="#" style={{ color: "var(--gold)" }} onClick={(e) => e.preventDefault()}>View All →</a></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('fo-tabs', 1) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Performance by Fleet Segment</h3></div>
                  <div className="tw"><table><thead><tr><th>Segment</th><th>Vessels</th><th>Avg Manning</th><th>Avg Cost/Day</th><th>Avg CII</th><th>PSC Deficiencies</th><th>Retention</th><th>Overall Grade</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Bulk Carriers</strong></td><td>18</td><td>97%</td><td>$7,530</td><td>B</td><td>2</td><td>89%</td><td><span className="b b-green">A</span></td></tr>
                      <tr><td><strong>Tankers</strong></td><td>12</td><td>95%</td><td>$9,860</td><td>B</td><td>5</td><td>84%</td><td><span className="b b-gold">B</span></td></tr>
                      <tr><td><strong>Containers</strong></td><td>10</td><td>98%</td><td>$6,970</td><td>A</td><td>1</td><td>91%</td><td><span className="b b-green">A+</span></td></tr>
                      <tr><td><strong>Gas Carriers</strong></td><td>7</td><td>99%</td><td>$10,090</td><td>A</td><td>0</td><td>92%</td><td><span className="b b-green">A+</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('fo-tabs', 2) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Vessel Ranking — Composite Score</h3></div>
                  <p style={{ color: "var(--text2)", fontSize: "11px", marginBottom: "10px" }}>Ranked by composite score (Manning 25% + Cost Efficiency 25% + Safety 25% + CII 25%)</p>
                  <div className="tw"><table><thead><tr><th>Rank</th><th>Vessel</th><th>Type</th><th>Manning</th><th>Cost Eff.</th><th>Safety</th><th>CII</th><th>Composite</th><th>Trend</th></tr></thead>
                    <tbody>
                      <tr><td style={{ color: "var(--gold)", fontWeight: "700" }}>1</td><td><strong>MV Pacific Dawn</strong></td><td>Container</td><td>100</td><td>88</td><td>98</td><td>95</td><td><span className="b b-green">95.3</span></td><td>↑ +2</td></tr>
                      <tr><td style={{ color: "var(--gold)", fontWeight: "700" }}>2</td><td><strong>MT LNG Spirit</strong></td><td>Gas</td><td>100</td><td>72</td><td>96</td><td>98</td><td><span className="b b-green">91.5</span></td><td>→ 0</td></tr>
                      <tr><td>3</td><td><strong>MV Nordic Star</strong></td><td>Reefer</td><td>100</td><td>92</td><td>94</td><td>88</td><td><span className="b b-green">93.5</span></td><td>↑ +1</td></tr>
                      <tr><td>4</td><td><strong>MV Atlantic Pioneer</strong></td><td>Bulk</td><td>96</td><td>90</td><td>92</td><td>95</td><td><span className="b b-green">93.3</span></td><td>↓ -1</td></tr>
                      <tr><td style={{ color: "var(--danger)" }}>{fleetVesselsList.length || 47}</td><td><strong>MT Coral Sea</strong></td><td>Tanker</td><td>93</td><td>68</td><td>78</td><td>72</td><td><span className="b b-red">77.8</span></td><td>↓ -3</td></tr>
                    </tbody></table></div>
                </div>
              </div>
            </div>
          </div>

          {/*  ═══════════════════════════════════════════════════
     SCREEN 7: CREW SUMMARY
     ═══════════════════════════════════════════════════  */}
          <div className={`screen ${isScreenActive('crew-overview') ? 'active' : ''}`} id="sc-crew-overview">
            <div className="sh"><div><h2>Crew Summary</h2><div className="sub">{totalCrew.toLocaleString()} seafarers — headcount, retention, nationality, cost</div></div></div>
            <div className="tabs">
              <button className={`tb ${isTabActive('co-tabs', 0) ? 'active' : ''}`} onClick={() => switchTab('co-tabs', 0)}>Headcount</button>
              <button className={`tb ${isTabActive('co-tabs', 1) ? 'active' : ''}`} onClick={() => switchTab('co-tabs', 1)}>Retention & Turnover</button>
              <button className={`tb ${isTabActive('co-tabs', 2) ? 'active' : ''}`} onClick={() => switchTab('co-tabs', 2)}>By Nationality</button>
              <button className={`tb ${isTabActive('co-tabs', 3) ? 'active' : ''}`} onClick={() => switchTab('co-tabs', 3)}>Rank Distribution</button>
            </div>
            <div className="tab-panels" id="co-tabs">
              <div className={`tp ${isTabActive('co-tabs', 0) ? 'active' : ''}`}>
                <div className="row">
                  <div className="sc c3"><div className="sl">TOTAL ACTIVE CREW</div><div className="sv">{totalCrew.toLocaleString()}</div><div className="ss">Officers: 464 · Ratings: 820</div></div>
                  <div className="sc c3"><div className="sl">ONBOARD</div><div className="sv">1,196</div><div className="ss">93.1% of total</div></div>
                  <div className="sc c3"><div className="sl">ON LEAVE / STANDBY</div><div className="sv">88</div><div className="ss">42 leave · 28 standby · 18 training</div></div>
                </div>
                <div className="card"><div className="ch"><h3>Headcount Trend — Last 12 Months</h3></div>
                  <div className="chart-bars">
                    <div className="bar-col"><div className="bar-val">1,248</div><div className="bar" style={{ height: "78%", background: "var(--accent)" }}></div><div className="bar-lbl">May</div></div>
                    <div className="bar-col"><div className="bar-val">1,252</div><div className="bar" style={{ height: "79%", background: "var(--accent)" }}></div><div className="bar-lbl">Jun</div></div>
                    <div className="bar-col"><div className="bar-val">1,260</div><div className="bar" style={{ height: "80%", background: "var(--accent)" }}></div><div className="bar-lbl">Jul</div></div>
                    <div className="bar-col"><div className="bar-val">1,255</div><div className="bar" style={{ height: "79%", background: "var(--accent)" }}></div><div className="bar-lbl">Aug</div></div>
                    <div className="bar-col"><div className="bar-val">1,262</div><div className="bar" style={{ height: "80%", background: "var(--accent)" }}></div><div className="bar-lbl">Sep</div></div>
                    <div className="bar-col"><div className="bar-val">1,268</div><div className="bar" style={{ height: "81%", background: "var(--accent)" }}></div><div className="bar-lbl">Oct</div></div>
                    <div className="bar-col"><div className="bar-val">1,272</div><div className="bar" style={{ height: "82%", background: "var(--accent)" }}></div><div className="bar-lbl">Nov</div></div>
                    <div className="bar-col"><div className="bar-val">1,270</div><div className="bar" style={{ height: "81%", background: "var(--accent)" }}></div><div className="bar-lbl">Dec</div></div>
                    <div className="bar-col"><div className="bar-val">1,275</div><div className="bar" style={{ height: "82%", background: "var(--accent)" }}></div><div className="bar-lbl">Jan</div></div>
                    <div className="bar-col"><div className="bar-val">1,278</div><div className="bar" style={{ height: "82%", background: "var(--accent)" }}></div><div className="bar-lbl">Feb</div></div>
                    <div className="bar-col"><div className="bar-val">1,280</div><div className="bar" style={{ height: "83%", background: "var(--accent)" }}></div><div className="bar-lbl">Mar</div></div>
                    <div className="bar-col"><div className="bar-val">{totalCrew.toLocaleString()}</div><div className="bar" style={{ height: "83%", background: "var(--gold)" }}></div><div className="bar-lbl">Apr</div></div>
                  </div>
                </div>
              </div>
              <div className={`tp ${isTabActive('co-tabs', 1) ? 'active' : ''}`}>
                <div className="row">
                  <div className="sc c4"><div className="sl">RETENTION RATE</div><div className="sv" style={{ color: "var(--success)" }}>87.2%</div><div className="ss">Target: 85%</div></div>
                  <div className="sc c4"><div className="sl">VOLUNTARY TURNOVER</div><div className="sv">8.4%</div><div className="ss">Q1 annualized</div></div>
                  <div className="sc c4"><div className="sl">AVG TENURE</div><div className="sv">4.2 yrs</div><div className="ss">Officers: 5.1 · Ratings: 3.6</div></div>
                  <div className="sc c4"><div className="sl">RE-ENGAGEMENT RATE</div><div className="sv">82%</div><div className="ss">Of completed contracts</div></div>
                </div>
                <div className="card"><div className="ch"><h3>Turnover by Reason — Q1 2026</h3></div>
                  <div className="tw"><table><thead><tr><th>Reason</th><th>Count</th><th>% of Total</th><th>Trend vs Q4 2025</th></tr></thead>
                    <tbody>
                      <tr><td>Better compensation elsewhere</td><td>12</td><td>36%</td><td><span style={{ color: "var(--danger)" }}>↑ +3</span></td></tr>
                      <tr><td>Family / personal reasons</td><td>8</td><td>24%</td><td>→ Same</td></tr>
                      <tr><td>Retirement</td><td>5</td><td>15%</td><td>→ Same</td></tr>
                      <tr><td>Career change (shore job)</td><td>4</td><td>12%</td><td><span style={{ color: "var(--success)" }}>↓ -2</span></td></tr>
                      <tr><td>Performance / disciplinary</td><td>3</td><td>9%</td><td>→ Same</td></tr>
                      <tr><td>Health / medical</td><td>1</td><td>3%</td><td><span style={{ color: "var(--success)" }}>↓ -1</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('co-tabs', 2) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Crew by Nationality</h3></div>
                  <div className="tw"><table><thead><tr><th>Nationality</th><th>Officers</th><th>Ratings</th><th>Total</th><th>%</th><th>Avg CBA Rate</th><th>Retention</th></tr></thead>
                    <tbody>
                      <tr><td>Philippines</td><td>112</td><td>298</td><td>410</td><td>31.9%</td><td>$2,400</td><td><span className="b b-green">91%</span></td></tr>
                      <tr><td>India</td><td>98</td><td>186</td><td>284</td><td>22.1%</td><td>$2,100</td><td><span className="b b-green">88%</span></td></tr>
                      <tr><td>Myanmar</td><td>18</td><td>142</td><td>160</td><td>12.5%</td><td>$1,800</td><td><span className="b b-green">93%</span></td></tr>
                      <tr><td>Ukraine</td><td>76</td><td>52</td><td>128</td><td>10.0%</td><td>$3,200</td><td><span className="b b-gold">79%</span></td></tr>
                      <tr><td>Russia</td><td>54</td><td>38</td><td>92</td><td>7.2%</td><td>$3,400</td><td><span className="b b-gold">76%</span></td></tr>
                      <tr><td>Poland</td><td>44</td><td>22</td><td>66</td><td>5.1%</td><td>$3,800</td><td><span className="b b-green">85%</span></td></tr>
                      <tr><td>Others (18)</td><td>62</td><td>82</td><td>144</td><td>11.2%</td><td>Varies</td><td><span className="b b-blue">83%</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('co-tabs', 3) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Rank Distribution</h3></div>
                  <div className="tw"><table><thead><tr><th>Rank Category</th><th>Authorized</th><th>Filled</th><th>Vacant</th><th>Fill Rate</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Masters</strong></td><td>{fleetVesselsList.length || 47}</td><td>{fleetVesselsList.length || 47}</td><td>0</td><td><span className="b b-green">100%</span></td></tr>
                      <tr><td><strong>Chief Officers</strong></td><td>{fleetVesselsList.length || 47}</td><td>45</td><td>2</td><td><span className="b b-gold">96%</span></td></tr>
                      <tr><td><strong>Chief Engineers</strong></td><td>{fleetVesselsList.length || 47}</td><td>46</td><td>1</td><td><span className="b b-gold">98%</span></td></tr>
                      <tr><td><strong>2nd/3rd Officers</strong></td><td>141</td><td>134</td><td>7</td><td><span className="b b-gold">95%</span></td></tr>
                      <tr><td><strong>2nd/3rd Engineers</strong></td><td>94</td><td>91</td><td>3</td><td><span className="b b-gold">97%</span></td></tr>
                      <tr><td><strong>Ratings (Deck)</strong></td><td>376</td><td>362</td><td>14</td><td><span className="b b-gold">96%</span></td></tr>
                      <tr><td><strong>Ratings (Engine)</strong></td><td>235</td><td>228</td><td>7</td><td><span className="b b-gold">97%</span></td></tr>
                      <tr><td><strong>Catering</strong></td><td>141</td><td>135</td><td>6</td><td><span className="b b-gold">96%</span></td></tr>
                      <tr style={{ background: "var(--card2)", fontWeight: "700" }}><td><strong>TOTAL</strong></td><td><strong>1,128</strong></td><td><strong>1,088</strong></td><td><strong>40</strong></td><td><span className="b b-gold">96.5%</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
            </div>
          </div>

          {/*  ═══════════════════ REMAINING SCREENS (stubs with key data) ═══════════════════  */}

          {/*  SCREEN 8: WORLD MAP  */}
          <div className={`screen ${isScreenActive('worldmap') ? 'active' : ''}`} id="sc-worldmap">
            <div className="sh"><div><h2>World Map — Fleet Positions</h2><div className="sub">Real-time vessel positions — {processedFleetMapData.length} vessels across global trade routes</div></div></div>
            <div className="row">
              <div className="sc c4"><div className="si" style={{ background: "rgba(15,196,181,.14)", color: "var(--accent2)" }}><Globe size={18} strokeWidth={2.2} /></div><div className="sl">TRACKED LIVE</div><div className="sv">{processedFleetMapData.length}</div><div className="ss">AIS-linked fleet monitoring</div></div>
              <div className="sc c4"><div className="si" style={{ background: "rgba(46,204,113,.14)", color: "var(--success)" }}><Ship size={18} strokeWidth={2.2} /></div><div className="sl">AT SEA</div><div className="sv">{mapOperatingCount}</div><div className="ss">Underway on active trade lanes</div></div>
              <div className="sc c4"><div className="si" style={{ background: "rgba(26,143,227,.14)", color: "var(--accent)" }}><Anchor size={18} strokeWidth={2.2} /></div><div className="sl">IN PORT</div><div className="sv">{mapInPortCount}</div><div className="ss">Loading, bunkering or crew change</div></div>
              <div className="sc c4"><div className="si" style={{ background: "rgba(232,69,69,.14)", color: "var(--danger)" }}><AlertTriangle size={18} strokeWidth={2.2} /></div><div className="sl">ALERTS</div><div className="sv">{mapIssueCount + mapDryDockCount}</div><div className="ss">Issues and maintenance watchlist</div></div>
            </div>
            <div className="card world-map-card">
              <div className="world-map-surface">
                <div id="md-director-world-map" className="md-world-map-leaflet"></div>
                {vesselMapLoading && (
                  <div className="md-world-map-loading">
                    <div className="md-world-map-spinner"></div>
                    <span>Loading vessel positions...</span>
                  </div>
                )}

                <div className="map-top-controls">
                  <div className="map-style-toggle" role="tablist" aria-label="Map style selector">
                    <button
                      type="button"
                      className={`map-style-btn ${mapStyle === 'default' ? 'active' : ''}`}
                      onClick={() => setMapStyle('default')}
                    >
                      Default
                    </button>
                    <button
                      type="button"
                      className={`map-style-btn ${mapStyle === 'satellite' ? 'active' : ''}`}
                      onClick={() => setMapStyle('satellite')}
                    >
                      Satellite+
                    </button>
                  </div>
                  <div className="map-top-chip">
                    <Clock3 size={14} strokeWidth={2.2} />
                    Live updated {liveMapUpdatedAt}
                  </div>
                </div>

                <div className="fleet-legend-box">
                  <div className="fleet-legend-title">Fleet Legend</div>
                  <div className="fleet-legend-items">
                    <span><span className="legend-dot" style={{ background: "var(--success)" }}></span>Operating ({mapOperatingCount})</span>
                    <span><span className="legend-dot" style={{ background: "var(--accent)" }}></span>In Port ({mapInPortCount})</span>
                    <span><span className="legend-dot" style={{ background: "var(--danger)" }}></span>Issues ({mapIssueCount})</span>
                    <span><span className="legend-dot" style={{ background: "var(--gold)" }}></span>Dry Dock ({mapDryDockCount})</span>
                  </div>
                </div>
              </div>

              <div className="world-map-sidebar">
                <div className="world-map-sidebar-head">
                  <div>
                    <h3>Live Vessel Locations</h3>
                    <span>{processedFleetMapData.length} tracked vessels</span>
                  </div>
                  {totalVesselPages > 1 && (
                    <div className="vessel-pagination">
                      <button
                        className="p-btn"
                        onClick={() => setVesselPage(p => Math.max(1, p - 1))}
                        disabled={vesselPage === 1}
                      >
                        <ChevronLeft size={14} />
                      </button>
                      <span className="p-info">{vesselPage} / {totalVesselPages}</span>
                      <button
                        className="p-btn"
                        onClick={() => setVesselPage(p => Math.min(totalVesselPages, p + 1))}
                        disabled={vesselPage === totalVesselPages}
                      >
                        <ChevronRight size={14} />
                      </button>
                    </div>
                  )}
                </div>
                <div className="world-vessel-list">
                  {paginatedVessels.map((vessel) => (
                    <div
                      className="world-vessel-item"
                      key={`${vessel.name}-card`}
                      onClick={() => focusOnVessel(vessel)}
                    >
                      <div className="world-vessel-top">
                        <div>
                          <strong>{vessel.name}</strong>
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
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/*  SCREEN 9: COMPLIANCE STATUS  */}
          <div className={`screen ${isScreenActive('compliance') ? 'active' : ''}`} id="sc-compliance">
            <div className="sh"><div><h2>Compliance Status</h2><div className="sub">ISM, MLC, STCW, MARPOL — fleet-wide compliance overview</div></div></div>
            <div className="row">
              <div className="sc c4"><div className="sl">ISM COMPLIANCE</div><div className="sv" style={{ color: "var(--success)" }}>98.4%</div><div className="pb"><div className="pf g" style={{ width: "98%" }}></div></div></div>
              <div className="sc c4"><div className="sl">MLC COMPLIANCE</div><div className="sv" style={{ color: "var(--success)" }}>99.1%</div><div className="pb"><div className="pf g" style={{ width: "99%" }}></div></div></div>
              <div className="sc c4"><div className="sl">STCW COMPLIANCE</div><div className="sv" style={{ color: "var(--success)" }}>97.8%</div><div className="pb"><div className="pf g" style={{ width: "98%" }}></div></div></div>
              <div className="sc c4"><div className="sl">OVERDUE CERTIFICATES</div><div className="sv" style={{ color: "var(--danger)" }}>7</div><div className="ss">Requires immediate attention</div></div>
            </div>
            <div className="card"><div className="ch"><h3>Compliance Summary by Convention</h3></div>
              <div className="tw"><table><thead><tr><th>Convention</th><th>Vessels Compliant</th><th>Observations</th><th>NCRs</th><th>Overall</th><th>Last Audit</th></tr></thead>
                <tbody>
                  <tr><td><strong>ISM Code</strong></td><td>46/47</td><td>4</td><td>3</td><td><span className="b b-green">98.4%</span></td><td>Feb 2026</td></tr>
                  <tr><td><strong>MLC 2006</strong></td><td>47/47</td><td>1</td><td>0</td><td><span className="b b-green">99.1%</span></td><td>Jan 2026</td></tr>
                  <tr><td><strong>STCW 2010</strong></td><td>45/47</td><td>6</td><td>2</td><td><span className="b b-gold">97.8%</span></td><td>Mar 2026</td></tr>
                  <tr><td><strong>ISPS Code</strong></td><td>47/47</td><td>0</td><td>0</td><td><span className="b b-green">100%</span></td><td>Jan 2026</td></tr>
                  <tr><td><strong>MARPOL I-VI</strong></td><td>46/47</td><td>2</td><td>1</td><td><span className="b b-green">98.9%</span></td><td>Feb 2026</td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/*  SCREEN 10: SAFETY & INCIDENTS  */}
          <div className={`screen ${isScreenActive('safety') ? 'active' : ''}`} id="sc-safety">
            <div className="sh"><div><h2>Safety & Incidents</h2><div className="sub">Fleet safety overview — incidents, LTIF, near misses, PSC</div></div></div>
            <div className="row">
              <div className="sc c4"><div className="sl">LTIF (YTD)</div><div className="sv" style={{ color: "var(--success)" }}>0.32</div><div className="ss">Target: &lt;0.5</div></div>
              <div className="sc c4"><div className="sl">TOTAL INCIDENTS (YTD)</div><div className="sv">7</div><div className="ss">2 LTI · 5 near-miss</div></div>
              <div className="sc c4"><div className="sl">PSC INSPECTIONS (YTD)</div><div className="sv">12</div><div className="ss">0 detentions</div></div>
              <div className="sc c4"><div className="sl">SAFETY CULTURE SCORE</div><div className="sv" style={{ color: "var(--success)" }}>4.2/5</div><div className="ss">Fleet average (crew survey)</div></div>
            </div>
            <div className="card"><div className="ch"><h3>Recent Safety Incidents</h3></div>
              <div className="tw"><table><thead><tr><th>Date</th><th>Vessel</th><th>Type</th><th>Severity</th><th>Description</th><th>Status</th></tr></thead>
                <tbody>
                  <tr><td>12 Apr 2026</td><td>MT Coral Sea</td><td>Slip/Trip</td><td><span className="b b-gold">Medium</span></td><td>AB slipped on wet deck — minor ankle sprain</td><td><span className="b b-green">Closed</span></td></tr>
                  <tr><td>05 Apr 2026</td><td>MV Atlantic Pioneer</td><td>Near Miss</td><td><span className="b b-blue">Low</span></td><td>Unsecured hatch cover during cargo ops</td><td><span className="b b-green">Closed</span></td></tr>
                  <tr><td>28 Mar 2026</td><td>MT Gulf Trader</td><td>LTI</td><td><span className="b b-red">High</span></td><td>2/E hand injury during maintenance — 5 days off duty</td><td><span className="b b-gold">Under Investigation</span></td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/*  SCREEN 11: PSC READINESS  */}
          <div className={`screen ${isScreenActive('psc') ? 'active' : ''}`} id="sc-psc">
            <div className="sh"><div><h2>PSC Readiness</h2><div className="sub">Port State Control inspection preparedness — fleet risk scoring</div></div></div>
            <div className="card"><div className="ch"><h3>PSC Risk Score by Vessel</h3></div>
              <div className="tw"><table><thead><tr><th>Vessel</th><th>Flag</th><th>Last PSC</th><th>Deficiencies</th><th>Detainable?</th><th>Risk Score</th><th>Next Port</th><th>Readiness</th></tr></thead>
                <tbody>
                  <tr><td><strong>MT Coral Sea</strong></td><td>Panama</td><td>15 Feb 2026</td><td>3</td><td>No</td><td><span className="b b-gold">Medium (62)</span></td><td>Fujairah</td><td><span className="b b-gold">Action Needed</span></td></tr>
                  <tr><td><strong>MV Atlantic Pioneer</strong></td><td>Bahamas</td><td>10 Mar 2026</td><td>1</td><td>No</td><td><span className="b b-green">Low (28)</span></td><td>Rotterdam</td><td><span className="b b-green">Ready</span></td></tr>
                  <tr><td><strong>MV Pacific Dawn</strong></td><td>Marshall Is.</td><td>22 Jan 2026</td><td>0</td><td>No</td><td><span className="b b-green">Low (15)</span></td><td>Singapore</td><td><span className="b b-green">Ready</span></td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/*  SCREEN 12: KPI & TARGETS  */}
          <div className={`screen ${isScreenActive('kpi-targets') ? 'active' : ''}`} id="sc-kpi-targets">
            <div className="sh"><div><h2>KPI & Targets</h2><div className="sub">Strategic KPIs — set targets, track performance, quarterly review</div></div></div>
            <div className="card"><div className="ch"><h3>Strategic KPIs — Q1 2026 Performance</h3></div>
              <div className="tw"><table><thead><tr><th>KPI</th><th>Target</th><th>Actual</th><th>Variance</th><th>Trend</th><th>Status</th><th>Owner</th></tr></thead>
                <tbody>
                  <tr><td><strong>Manning Level</strong></td><td>98%</td><td>96.4%</td><td>-1.6%</td><td>→</td><td><span className="b b-gold">Below</span></td><td>Fleet Director</td></tr>
                  <tr><td><strong>Crew Retention</strong></td><td>85%</td><td>87.2%</td><td>+2.2%</td><td>↑</td><td><span className="b b-green">Above</span></td><td>HR Director</td></tr>
                  <tr><td><strong>Crew Cost / Vessel / Day</strong></td><td>$8,500</td><td>$8,210</td><td>-$290</td><td>↓</td><td><span className="b b-green">Under Budget</span></td><td>Fleet Director</td></tr>
                  <tr><td><strong>PSC Detentions</strong></td><td>0</td><td>0</td><td>0</td><td>→</td><td><span className="b b-green">Clean</span></td><td>DPA</td></tr>
                  <tr><td><strong>LTIF</strong></td><td>&lt;0.5</td><td>0.32</td><td>-0.18</td><td>↓</td><td><span className="b b-green">Excellent</span></td><td>DPA</td></tr>
                  <tr><td><strong>Certificate Compliance</strong></td><td>100%</td><td>99.1%</td><td>-0.9%</td><td>→</td><td><span className="b b-gold">Near Miss</span></td><td>Crewing Mgr</td></tr>
                  <tr><td><strong>Training Completion</strong></td><td>95%</td><td>92%</td><td>-3%</td><td>↑</td><td><span className="b b-gold">Improving</span></td><td>HR Director</td></tr>
                  <tr><td><strong>On-time Crew Change</strong></td><td>95%</td><td>89%</td><td>-6%</td><td>↓</td><td><span className="b b-red">Action Needed</span></td><td>Fleet Director</td></tr>
                  <tr><td><strong>MLC Complaints</strong></td><td>0</td><td>1</td><td>+1</td><td>↑</td><td><span className="b b-red">Open Case</span></td><td>HR Director</td></tr>
                  <tr><td><strong>Crew Satisfaction</strong></td><td>4.0/5</td><td>4.2/5</td><td>+0.2</td><td>↑</td><td><span className="b b-green">Above</span></td><td>DPA</td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/*  SCREEN 13: AI INSIGHTS  */}
          <div className={`screen ${isScreenActive('ai-insights') ? 'active' : ''}`} id="sc-ai-insights">
            <div className="sh"><div><h2>AI Insights</h2><div className="sub">AI-powered predictions, recommendations, and risk alerts for MD decision-making</div></div></div>
            <div className="tabs">
              <button className={`tb ${isTabActive('ai-tabs', 0) ? 'active' : ''}`} onClick={() => switchTab('ai-tabs', 0)}>Executive Summary</button>
              <button className={`tb ${isTabActive('ai-tabs', 1) ? 'active' : ''}`} onClick={() => switchTab('ai-tabs', 1)}>Cost Predictions</button>
              <button className={`tb ${isTabActive('ai-tabs', 2) ? 'active' : ''}`} onClick={() => switchTab('ai-tabs', 2)}>Retention Risk</button>
              <button className={`tb ${isTabActive('ai-tabs', 3) ? 'active' : ''}`} onClick={() => switchTab('ai-tabs', 3)}>Manning Forecast</button>
            </div>
            <div className="tab-panels" id="ai-tabs">
              <div className={`tp ${isTabActive('ai-tabs', 0) ? 'active' : ''}`}>
                <div className="ai-panel"><div className="ai-label"><i className="fa fa-robot"></i> AI EXECUTIVE BRIEFING — 17 April 2026</div>
                  <p><strong>1. Cost Outlook:</strong> Fleet crew OPEX trending 3.4% under budget. AI forecasts full-year savings of $1.3M if current rotation optimization continues. Recommend reinvesting $400K into retention bonuses for high-risk officers.</p>
                  <p style={{ marginTop: "10px" }}><strong>2. Manning Risk:</strong> MT Coral Sea has been below company standard for 12 days (2 vacancies). AI has identified 3 candidates from manning pool with &gt;90% match score. Recommend immediate approval of cross-fleet transfer.</p>
                  <p style={{ marginTop: "10px" }}><strong>3. Retention Alert:</strong> Sentiment analysis flags 8 officers at risk of resignation in Q2. Primary factor: compensation gap vs. market (+4.2% for Ukrainian officers). Cost of losing these officers: ~$96,000 in recruitment + training. Preventive retention bonus: ~$12,600.</p>
                  <p style={{ marginTop: "10px" }}><strong>4. Compliance:</strong> 7 certificates expired — all have renewals in progress. 37 expiring within 30 days — 30 have relief/renewal plans. Remaining 7 need Crewing Manager action this week.</p>
                  <p style={{ marginTop: "10px" }}><strong>5. Safety:</strong> Fatigue risk elevated on 3 vessels (MT Coral Sea, MV Harmony, MV Eastern Wind) due to short-staffing. AI recommends priority relief deployment.</p>
                </div>
              </div>
              <div className={`tp ${isTabActive('ai-tabs', 1) ? 'active' : ''}`}>
                <div className="ai-panel"><div className="ai-label"><i className="fa fa-robot"></i> AI COST PREDICTION MODEL</div>
                  <p>Machine learning model trained on 36 months of crew cost data across 47 vessels. Accuracy: 94.2% (MAE: $18K/month).</p>
                </div>
                <div className="card"><div className="ch"><h3>Predicted Monthly OPEX — Next 6 Months</h3></div>
                  <div className="tw"><table><thead><tr><th>Month</th><th>Predicted</th><th>Budget</th><th>Variance</th><th>Key Factors</th><th>Confidence</th></tr></thead>
                    <tbody>
                      <tr><td>May 2026</td><td>$4.18M</td><td>$4.20M</td><td style={{ color: "var(--success)" }}>-$20K</td><td>Rotation savings offset by OT</td><td>95%</td></tr>
                      <tr><td>Jun 2026</td><td>$4.22M</td><td>$4.20M</td><td style={{ color: "var(--danger)" }}>+$20K</td><td>Summer crew change surge</td><td>91%</td></tr>
                      <tr><td>Jul 2026</td><td>$4.15M</td><td>$4.20M</td><td style={{ color: "var(--success)" }}>-$50K</td><td>New rotation optimizer effect</td><td>87%</td></tr>
                      <tr><td>Aug 2026</td><td>$4.12M</td><td>$4.20M</td><td style={{ color: "var(--success)" }}>-$80K</td><td>Lower travel costs</td><td>82%</td></tr>
                      <tr><td>Sep 2026</td><td>$4.20M</td><td>$4.20M</td><td>$0</td><td>CBA renewal expected</td><td>78%</td></tr>
                      <tr><td>Oct 2026</td><td>$4.23M</td><td>$4.20M</td><td style={{ color: "var(--danger)" }}>+$30K</td><td>New CBA rates kick in</td><td>74%</td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('ai-tabs', 2) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>AI Retention Risk — Top 10 At-Risk Crew</h3></div>
                  <div className="tw"><table><thead><tr><th>Crew Member</th><th>Rank</th><th>Vessel</th><th>Risk Score</th><th>Primary Factor</th><th>Est. Replacement Cost</th><th>Recommendation</th></tr></thead>
                    <tbody>
                      <tr><td><strong>Oleg Kravchenko</strong></td><td>C/E</td><td>MT Coral Sea</td><td><span className="b b-red">92%</span></td><td>Pay gap -8% vs market</td><td>$14,200</td><td>Retention bonus +$1,800/mo</td></tr>
                      <tr><td><strong>Viktor Sokolov</strong></td><td>C/O</td><td>MV Atlantic Pioneer</td><td><span className="b b-red">87%</span></td><td>9 months onboard, fatigue</td><td>$12,400</td><td>Priority relief + bonus</td></tr>
                      <tr><td><strong>Andrei Popov</strong></td><td>2/O</td><td>MV Nordic Star</td><td><span className="b b-gold">78%</span></td><td>Career stagnation</td><td>$8,600</td><td>Fast-track to C/O promotion</td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('ai-tabs', 3) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>AI Manning Forecast — 6 Month Outlook</h3></div>
                  <div className="tw"><table><thead><tr><th>Month</th><th>Predicted Vacancies</th><th>Planned Reliefs</th><th>Gap</th><th>Risk Level</th><th>Action</th></tr></thead>
                    <tbody>
                      <tr><td>May 2026</td><td>38</td><td>42</td><td style={{ color: "var(--success)" }}>+4 surplus</td><td><span className="b b-green">Low</span></td><td>On track</td></tr>
                      <tr><td>Jun 2026</td><td>52</td><td>48</td><td style={{ color: "var(--danger)" }}>-4 gap</td><td><span className="b b-gold">Medium</span></td><td>Recruit 4 ABs from pool</td></tr>
                      <tr><td>Jul 2026</td><td>44</td><td>44</td><td>0</td><td><span className="b b-green">Low</span></td><td>On track</td></tr>
                      <tr><td>Aug 2026</td><td>36</td><td>38</td><td style={{ color: "var(--success)" }}>+2 surplus</td><td><span className="b b-green">Low</span></td><td>On track</td></tr>
                      <tr><td>Sep 2026</td><td>58</td><td>50</td><td style={{ color: "var(--danger)" }}>-8 gap</td><td><span className="b b-red">High</span></td><td>CBA renewal — risk of delays</td></tr>
                      <tr><td>Oct 2026</td><td>42</td><td>42</td><td>0</td><td><span className="b b-green">Low</span></td><td>On track</td></tr>
                    </tbody></table></div>
                </div>
              </div>
            </div>
          </div>

          {/*  SCREEN 14: STRATEGIC PLANNING  */}
          <div className={`screen ${isScreenActive('strategy') ? 'active' : ''}`} id="sc-strategy">
            <div className="sh"><div><h2>Strategic Planning</h2><div className="sub">Fleet expansion, crew strategy, long-term workforce planning</div></div></div>
            <div className="tabs">
              <button className={`tb ${isTabActive('str-tabs', 0) ? 'active' : ''}`} onClick={() => switchTab('str-tabs', 0)}>2026 Strategic Goals</button>
              <button className={`tb ${isTabActive('str-tabs', 1) ? 'active' : ''}`} onClick={() => switchTab('str-tabs', 1)}>Fleet Expansion Plan</button>
              <button className={`tb ${isTabActive('str-tabs', 2) ? 'active' : ''}`} onClick={() => switchTab('str-tabs', 2)}>Workforce Strategy</button>
            </div>
            <div className="tab-panels" id="str-tabs">
              <div className={`tp ${isTabActive('str-tabs', 0) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Strategic Goals — 2026</h3></div>
                  <div className="tw"><table><thead><tr><th>Goal</th><th>Target</th><th>Progress</th><th>Due</th><th>Owner</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>Reduce crew OPEX by 5%</td><td>$47.9M (vs $50.4M budget)</td><td><div className="pb" style={{ width: "120px" }}><div className="pf g" style={{ width: "35%" }}></div></div></td><td>Dec 2026</td><td>Fleet Director</td><td><span className="b b-green">On Track</span></td></tr>
                      <tr><td>Zero PSC detentions</td><td>0 detentions</td><td><div className="pb" style={{ width: "120px" }}><div className="pf g" style={{ width: "100%" }}></div></div></td><td>Dec 2026</td><td>DPA</td><td><span className="b b-green">Achieved</span></td></tr>
                      <tr><td>Crew retention &gt;85%</td><td>85% retention rate</td><td><div className="pb" style={{ width: "120px" }}><div className="pf g" style={{ width: "87%" }}></div></div></td><td>Dec 2026</td><td>HR Director</td><td><span className="b b-green">Exceeding</span></td></tr>
                      <tr><td>Onboard 5 new vessels</td><td>5 new builds crewed</td><td><div className="pb" style={{ width: "120px" }}><div className="pf a" style={{ width: "20%" }}></div></div></td><td>Dec 2026</td><td>Crewing Mgr</td><td><span className="b b-blue">1 of 5 Done</span></td></tr>
                      <tr><td>AI implementation across fleet</td><td>100% AI module adoption</td><td><div className="pb" style={{ width: "120px" }}><div className="pf t" style={{ width: "72%" }}></div></div></td><td>Dec 2026</td><td>IT + Crewing</td><td><span className="b b-gold">72%</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('str-tabs', 1) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Fleet Expansion — New Vessels 2026</h3></div>
                  <div className="tw"><table><thead><tr><th>Vessel</th><th>Type</th><th>Delivery</th><th>Crew Required</th><th>Recruitment Status</th><th>Budget</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td><strong>MV Northern Light</strong></td><td>LNG Carrier</td><td>Mar 2026</td><td>30</td><td><span className="b b-green">30/30 Crewed</span></td><td>$185K</td><td><span className="b b-green">Operational</span></td></tr>
                      <tr><td><strong>MV Eastern Wind</strong></td><td>Container</td><td>Jun 2026</td><td>24</td><td><span className="b b-blue">18/24 Hired</span></td><td>$142K</td><td><span className="b b-blue">In Progress</span></td></tr>
                      <tr><td><strong>MT Southern Cross</strong></td><td>Tanker</td><td>Sep 2026</td><td>27</td><td><span className="b b-gold">8/27 Hired</span></td><td>$165K</td><td><span className="b b-gold">Early Stage</span></td></tr>
                      <tr><td><strong>MV Western Star</strong></td><td>Bulk</td><td>Nov 2026</td><td>22</td><td><span className="b b-gray">Not Started</span></td><td>$128K</td><td><span className="b b-gray">Planned</span></td></tr>
                      <tr><td><strong>MT Ocean Breeze</strong></td><td>Gas Carrier</td><td>Dec 2026</td><td>30</td><td><span className="b b-gray">Not Started</span></td><td>$195K</td><td><span className="b b-gray">Planned</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('str-tabs', 2) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Workforce Strategy — 3 Year Plan</h3></div>
                  <div className="tw"><table><thead><tr><th>Initiative</th><th>Timeline</th><th>Investment</th><th>Expected ROI</th><th>Status</th></tr></thead>
                    <tbody>
                      <tr><td>Cadet training program (50 cadets/year)</td><td>2026-2028</td><td>$1.2M</td><td>30% reduction in agency fees by 2028</td><td><span className="b b-green">Active</span></td></tr>
                      <tr><td>AI-powered crew matching fleet-wide</td><td>2026</td><td>$340K</td><td>15% faster crew changes, 8% cost reduction</td><td><span className="b b-blue">72% Complete</span></td></tr>
                      <tr><td>Nationality diversification (add Indonesia, Vietnam)</td><td>2026-2027</td><td>$180K (agent setup)</td><td>10% CBA cost reduction for ratings</td><td><span className="b b-gold">Planning</span></td></tr>
                      <tr><td>Crew welfare tech upgrade (Wi-Fi + entertainment)</td><td>2026</td><td>$82K</td><td>+5% retention improvement</td><td><span className="b b-gold">Pending MD Approval</span></td></tr>
                      <tr><td>Digital competency platform</td><td>2027</td><td>$260K</td><td>20% reduction in training costs</td><td><span className="b b-gray">Planned</span></td></tr>
                    </tbody></table></div>
                </div>
              </div>
            </div>
          </div>

          {/*  SCREEN 15: AUDIT LOG  */}
          <div className={`screen ${isScreenActive('audit-log') ? 'active' : ''}`} id="sc-audit-log">
            <div className="sh"><div><h2>Audit Log</h2><div className="sub">System activity trail — all actions taken through MD portal</div></div></div>
            <div className="card"><div className="ch"><h3>Recent Actions — MD Portal</h3><select className="fsel"><option>Last 30 days</option><option>Last 7 days</option><option>Today</option></select></div>
              <div className="tw"><table><thead><tr><th>Timestamp</th><th>Action</th><th>Item</th><th>Details</th><th>IP Address</th></tr></thead>
                <tbody>
                  <tr><td>17 Apr 2026 14:22</td><td><span className="b b-green">Approved</span></td><td>MD-2026-033 — CBA Rate Adjustment</td><td>Ukrainian officers +5% ($18,400/mo impact)</td><td>192.168.1.45</td></tr>
                  <tr><td>15 Apr 2026 09:15</td><td><span className="b b-blue">Viewed</span></td><td>Q1 Board Report — Safety & Compliance</td><td>Draft review</td><td>192.168.1.45</td></tr>
                  <tr><td>12 Apr 2026 16:40</td><td><span className="b b-green">Approved</span></td><td>MD-2026-032 — New Vessel Crewing</td><td>MV Northern Light — $185,000 budget</td><td>192.168.1.45</td></tr>
                  <tr><td>10 Apr 2026 11:30</td><td><span className="b b-red">Rejected</span></td><td>MD-2026-029 — Premium Travel Class</td><td>Returned to Fleet Director — cost not justified</td><td>192.168.1.45</td></tr>
                </tbody></table></div>
            </div>
          </div>

          {/*  SCREEN 16: PROFILE  */}
          <div className={`screen ${isScreenActive('profile') ? 'active' : ''}`} id="sc-profile">
            <div className="sh"><div><h2>My Profile</h2><div className="sub">Manage your account details and profile settings</div></div></div>
            <div className="card profile-card">
              <div
                className="profile-banner"
                style={{
                  backgroundImage: profileBannerUrl ? `url(${profileBannerUrl})` : undefined
                }}
              >
                <div className="banner-actions">
                  <button type="button" className="banner-edit-btn" onClick={() => setIsBannerPickerOpen((open) => !open)}>
                    <PenSquare size={14} strokeWidth={2.2} /> Select Background
                  </button>
                  <button type="button" className="banner-edit-btn" onClick={() => bannerInputRef.current?.click()}>
                    <Camera size={14} strokeWidth={2.2} /> Upload
                  </button>
                  <input
                    ref={bannerInputRef}
                    type="file"
                    hidden
                    accept="image/jpeg,image/png,image/gif,image/webp"
                    onChange={handleBannerUpload}
                  />
                </div>

                {isBannerPickerOpen && (
                  <div className="banner-picker-popover">
                    <div className="picker-header">
                      <span>Maritime Themes</span>
                      <button type="button" onClick={() => setIsBannerPickerOpen(false)}>
                        <X size={14} strokeWidth={2.2} />
                      </button>
                    </div>
                    <div className="picker-grid">
                      {predefinedBanners.map((banner) => (
                        <div key={banner.id} className="picker-item" onClick={() => selectPredefinedBanner(banner.url)}>
                          <img src={banner.url.includes('unsplash.com') ? `${banner.url}&w=400` : banner.url} alt={banner.name} />
                          <div className="picker-item-label">{banner.name}</div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
              <div className="profile-hero">
                <input
                  ref={profileFileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/gif,image/webp"
                  className="hidden-file-input"
                  onChange={handleProfileFileChange}
                />
                <div className="profile-avatar-container" onClick={handleProfileAvatarClick}>
                  <button
                    type="button"
                    className="profile-avatar-button"
                    onClick={handleProfileAvatarClick}
                    disabled={profileUploading}
                  >
                    {profileImageUrl ? (
                      <img src={profileImageUrl} alt={displayName} className="profile-img-preview" />
                    ) : (
                      <span className="profile-avatar-fallback">{displayInitials}</span>
                    )}
                    <span className="avatar-overlay"><Camera size={18} strokeWidth={2.2} /></span>
                    {profileUploading && <span className="profile-avatar-spinner"></span>}
                  </button>
                </div>

                <div className="profile-summary">
                  <div className="profile-summary-head">
                    <div>
                      <h3>{displayName}</h3>
                      <div className="profile-role-tag">{displayRole}</div>
                    </div>
                    <span className={`profile-status-chip ${profileStatus === 'Active' ? 'active' : ''}`}>
                      <BadgeCheck size={13} strokeWidth={2.2} />
                      {profileStatus}
                    </span>
                  </div>

                  <div className="profile-action-row">
                    <button type="button" className="tbtn pri" onClick={handleProfileAvatarClick} disabled={profileUploading}>
                      <Camera size={14} strokeWidth={2.2} />
                      Change Photo
                    </button>
                    <button type="button" className="tbtn" onClick={() => nav('settings')}>
                      <Settings size={14} strokeWidth={2.2} />
                      Settings
                    </button>
                  </div>
                </div>
              </div>

              <div className="profile-stats-row">
                <div className="profile-stat-tile">
                  <div className="st-val">{fleetVesselsList.length}</div>
                  <div className="st-lbl"><Ship size={12} /> Vessels Managed</div>
                </div>
                <div className="profile-stat-tile">
                  <div className="st-val">12</div>
                  <div className="st-lbl"><Users size={12} /> Direct Reports</div>
                </div>
                <div className="profile-stat-tile">
                  <div className="st-val">98%</div>
                  <div className="st-lbl"><ShieldCheck size={12} /> Compliance Rate</div>
                </div>
                <div className="profile-stat-tile">
                  <div className="st-val">4</div>
                  <div className="st-lbl"><AlertTriangle size={12} /> Active Escalations</div>
                </div>
              </div>

              <div className="profile-grid">
                <div className="profile-info-card">
                  <div className="profile-info-icon"><User size={16} strokeWidth={2.2} /></div>
                  <div>
                    <span>Full Name</span>
                    <strong>{displayName}</strong>
                  </div>
                </div>
                <div className="profile-info-card">
                  <div className="profile-info-icon"><AtSign size={16} strokeWidth={2.2} /></div>
                  <div>
                    <span>Username / Staff ID</span>
                    <strong>{profileUsername}</strong>
                  </div>
                </div>
                <div className="profile-info-card">
                  <div className="profile-info-icon"><Mail size={16} strokeWidth={2.2} /></div>
                  <div>
                    <span>Email</span>
                    <strong>{profileEmail}</strong>
                  </div>
                </div>
                <div className="profile-info-card">
                  <div className="profile-info-icon"><Phone size={16} strokeWidth={2.2} /></div>
                  <div>
                    <span>Phone</span>
                    <strong>{profilePhone}</strong>
                  </div>
                </div>
                <div className="profile-info-card">
                  <div className="profile-info-icon"><Building2 size={16} strokeWidth={2.2} /></div>
                  <div>
                    <span>Company / Department</span>
                    <strong>{profileCompany}</strong>
                  </div>
                </div>
                <div className="profile-info-card">
                  <div className="profile-info-icon"><Crown size={16} strokeWidth={2.2} /></div>
                  <div>
                    <span>Designation</span>
                    <strong>{displayRole}</strong>
                  </div>
                </div>
                <div className="profile-info-card">
                  <div className="profile-info-icon"><Calendar size={16} strokeWidth={2.2} /></div>
                  <div>
                    <span>Member Since</span>
                    <strong>{profileCreatedAt}</strong>
                  </div>
                </div>
                <div className="profile-info-card">
                  <div className="profile-info-icon"><History size={16} strokeWidth={2.2} /></div>
                  <div>
                    <span>Last Login</span>
                    <strong>{profileLastLogin}</strong>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/*  SCREEN 17: SETTINGS  */}
          <div className={`screen ${isScreenActive('settings') ? 'active' : ''}`} id="sc-settings">
            <div className="sh"><div><h2>Settings</h2><div className="sub">MD Portal configuration, notification preferences, delegates</div></div></div>
            <div className="tabs">
              <button className={`tb ${isTabActive('set-tabs', 0) ? 'active' : ''}`} onClick={() => switchTab('set-tabs', 0)}>Notifications</button>
              <button className={`tb ${isTabActive('set-tabs', 1) ? 'active' : ''}`} onClick={() => switchTab('set-tabs', 1)}>Approval Thresholds</button>
              <button className={`tb ${isTabActive('set-tabs', 2) ? 'active' : ''}`} onClick={() => switchTab('set-tabs', 2)}>Delegate Access</button>
            </div>
            <div className="tab-panels" id="set-tabs">
              <div className={`tp ${isTabActive('set-tabs', 0) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Notification Preferences</h3></div>
                  <div className="fg">
                    <div className="fgroup"><label>Budget Approvals (&gt;$10K)</label><select className="fc"><option defaultValue={true}>Email + SMS + Dashboard</option><option>Email + Dashboard</option><option>Dashboard Only</option></select></div>
                    <div className="fgroup"><label>Legal / Disciplinary Escalations</label><select className="fc"><option defaultValue={true}>Email + SMS + Dashboard</option><option>Email + Dashboard</option></select></div>
                    <div className="fgroup"><label>Safety Incidents (High/Critical)</label><select className="fc"><option defaultValue={true}>SMS + Email + Dashboard (Immediate)</option><option>Email + Dashboard</option></select></div>
                    <div className="fgroup"><label>PSC Detention Risk Alerts</label><select className="fc"><option defaultValue={true}>SMS + Email (Immediate)</option><option>Email Only</option><option>Dashboard Only</option></select></div>
                    <div className="fgroup"><label>Manning Below Standard</label><select className="fc"><option defaultValue={true}>SMS + Email + Dashboard</option><option>Email + Dashboard</option><option>Dashboard Only</option></select></div>
                    <div className="fgroup"><label>Certificate Expiry (Fleet-wide)</label><select className="fc"><option defaultValue={true}>Weekly Summary — Email</option><option>Daily Digest — Email</option><option>Dashboard Only</option></select></div>
                    <div className="fgroup"><label>Weekly Summary Report</label><select className="fc"><option defaultValue={true}>Monday 08:00 — Email</option><option>Friday 17:00 — Email</option><option>Disabled</option></select></div>
                    <div className="fgroup"><label>AI Insights Digest</label><select className="fc"><option defaultValue={true}>Daily — Email</option><option>Weekly — Email</option><option>Dashboard Only</option></select></div>
                    <div className="fgroup"><label>Email Address</label><input className="fc" type="email" value="md@crewdex-shipping.com" /></div>
                    <div className="fgroup"><label>SMS Number</label><input className="fc" type="tel" value="+65 9123 4567" /></div>
                  </div>
                  <div style={{ marginTop: "14px", display: "flex", gap: "8px" }}><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Notification Settings</button> <button className="tbtn"><i className="fa-solid fa-rotate-left"></i> Reset to Default</button></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('set-tabs', 1) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Auto-Escalation Thresholds to MD</h3></div>
                  <div className="fg">
                    <div className="fgroup"><label>Budget Approval Threshold ($)</label><input className="fc" type="number" value="10000" step="1000" /><small style={{ color: "var(--text2)" }}>Items above this value require MD approval</small></div>
                    <div className="fgroup"><label>Contract Deviation Threshold (%)</label><input className="fc" type="number" value="5" step="1" /><small style={{ color: "var(--text2)" }}>CBA deviation above this % requires MD sign-off</small></div>
                    <div className="fgroup"><label>SLA Timeout Before Auto-Escalation</label><select className="fc"><option>4 hours after SLA breach</option><option defaultValue={true}>8 hours after SLA breach</option><option>24 hours after SLA breach</option><option>48 hours after SLA breach</option></select></div>
                    <div className="fgroup"><label>Manning Emergency Auto-Alert</label><select className="fc"><option defaultValue={true}>Below flag state minimum — Immediate</option><option>Below company standard — 24 hours</option><option>Both (flag state immediate + company 24hr)</option></select></div>
                    <div className="fgroup"><label>Legal/MLC Escalation</label><select className="fc"><option defaultValue={true}>Always route to MD — No threshold</option><option>Only if liability &gt; $5,000</option></select></div>
                    <div className="fgroup"><label>Termination Escalation</label><select className="fc"><option defaultValue={true}>All officer terminations + all disciplinary</option><option>Officer rank only</option><option>All crew (including ratings)</option></select></div>
                    <div className="fgroup"><label>Safety Incident Escalation</label><select className="fc"><option defaultValue={true}>High/Critical severity — Immediate</option><option>All incidents — Daily digest</option><option>Fatalities/Serious injuries only</option></select></div>
                    <div className="fgroup"><label>Auto-Approve Recurring Items</label><select className="fc"><option>Disabled — All items require manual approval</option><option defaultValue={true}>Enable for pre-approved vendors below $15K</option><option>Enable for all recurring items below threshold</option></select></div>
                  </div>
                  <div style={{ marginTop: "14px", display: "flex", gap: "8px" }}><button className="tbtn success"><i className="fa-solid fa-save"></i> Save Threshold Settings</button> <button className="tbtn"><i className="fa-solid fa-rotate-left"></i> Reset to Default</button></div>
                </div>
              </div>
              <div className={`tp ${isTabActive('set-tabs', 2) ? 'active' : ''}`}>
                <div className="card"><div className="ch"><h3>Delegate Access — When MD is Unavailable</h3></div>
                  <div className="fg">
                    <div className="fgroup"><label>Primary Delegate</label><select className="fc"><option defaultValue={true}>James Henderson — Fleet Director</option><option>Maria Santos — HR Director</option><option>Capt. Richard Osei — DPA</option></select></div>
                    <div className="fgroup"><label>Secondary Delegate</label><select className="fc"><option defaultValue={true}>Maria Santos — HR Director</option><option>James Henderson — Fleet Director</option><option>Capt. Richard Osei — DPA</option></select></div>
                    <div className="fgroup"><label>Delegate Budget Limit ($)</label><input className="fc" type="number" value="25000" step="5000" /><small style={{ color: "var(--text2)" }}>Delegate can approve up to this amount</small></div>
                    <div className="fgroup"><label>Auto-Delegate After</label><select className="fc"><option>Disabled</option><option>24 hours no response</option><option defaultValue={true}>48 hours no response</option><option>72 hours no response</option></select></div>
                    <div className="fgroup"><label>Delegate Cannot Approve</label><select className="fc" defaultValue="critical-only"><option value="critical-only">Critical approvals only</option><option value="legal-termination">Legal + Termination matters</option><option value="board-signoff">Board sign-off items</option><option value="high-value">Contracts above $50K</option></select></div>
                    <div className="fgroup"><label>Delegation Period</label><select className="fc"><option>Always Active (auto-delegate on timeout)</option><option defaultValue={true}>Manual Activation Only</option><option>Scheduled (set dates below)</option></select></div>
                    <div className="fgroup"><label>Delegation Start Date</label><input className="fc" type="date" placeholder="Set if scheduled" /></div>
                    <div className="fgroup"><label>Delegation End Date</label><input className="fc" type="date" placeholder="Set if scheduled" /></div>
                    <div className="fgroup"><label>Out-of-Office Message</label><select className="fc"><option defaultValue={true}>None — Delegate handles silently</option><option>Auto-reply to escalators: "MD unavailable, delegate handling"</option></select></div>
                    <div className="fgroup"><label>Notify MD of Delegate Actions</label><select className="fc"><option defaultValue={true}>Yes — Email summary of all delegate approvals</option><option>Yes — Daily digest</option><option>No — Trust delegate fully</option></select></div>
                  </div>
                  <div style={{ marginTop: "14px", display: "flex", gap: "8px" }}>
                    <button className="tbtn success"><i className="fa-solid fa-save"></i> Save Delegate Settings</button>
                    <button className="tbtn gold"><i className="fa-solid fa-play"></i> Activate Delegation Now</button>
                    <button className="tbtn"><i className="fa-solid fa-rotate-left"></i> Reset to Default</button>
                  </div>
                </div>
              </div>
            </div>
          </div>

        </div>{/*  end content  */}
      </div>{/*  end main  */}

      {/*  ═══════ MODALS ═══════  */}
      <div id="modal-overlay" className={`md-modal-overlay ${activeModal ? 'open' : ''}`} onClick={(e) => { if (e.target === e.currentTarget) closeModal() }}>

        {/*  Approve Legal Modal  */}
        <div id="modal-approve-legal" className={`md-modal md-modal-approval ${activeModal === 'approve-legal' ? 'show' : ''}`}>
          <div className="mhdr"><h3><i className="fa-solid fa-gavel" style={{ color: "var(--danger)" }}></i> Legal — MLC Complaint Resolution</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            <CollapsibleNotice className="al al-d"><i className="fa-solid fa-triangle-exclamation"></i> <strong>Escalated by HR Director</strong> — Maria Santos, 17 Apr 2026</CollapsibleNotice>
            {/*  Approval Chain  */}
            <div className="card" style={{ marginBottom: "14px", padding: "12px 14px", background: "var(--card2)" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text2)", letterSpacing: ".5px", marginBottom: "8px" }}><i className="fa-solid fa-route"></i> Approval Chain</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", fontSize: "11.5px" }}>
                <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: "8px" }}></i> Crewing Officer — A. Santos (10 Apr)</span>
                <i className="fa-solid fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: "8px" }}></i> Crewing Manager — R. Cruz (12 Apr)</span>
                <i className="fa-solid fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: "8px" }}></i> HR Director — M. Santos (15 Apr)</span>
                <i className="fa-solid fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-gold"><i className="fa-solid fa-clock" style={{ fontSize: "8px" }}></i> MD — Pending (You)</span>
              </div>
            </div>
            <div className="fg">
              <div className="fgroup"><label>Approval ID</label><input className="fc" value="MD-2026-041" readOnly={true} /></div>
              <div className="fgroup"><label>Priority</label><select className="fc"><option defaultValue={true}>Critical — Overdue 1d</option><option>High</option><option>Normal</option></select></div>
              <div className="fgroup"><label>Vessel</label><input className="fc" value="MV Pacific Dawn" readOnly={true} /></div>
              <div className="fgroup"><label>Complainant</label><input className="fc" value="AB Carlos Reyes — Philippines" readOnly={true} /></div>
              <div className="fgroup"><label>Complaint Type</label><input className="fc" value="MLC Standard 2.2 — Wages Dispute" readOnly={true} /></div>
              <div className="fgroup"><label>Proposed Resolution</label><input className="fc" value="$12,000 settlement + corrective action" readOnly={true} /></div>
              <div className="fgroup"><label>P&amp;I Club Reference</label><input className="fc" value="WOE-2026-CR-0441" readOnly={true} /></div>
              <div className="fgroup"><label>Legal Counsel Reviewed</label><select className="fc"><option defaultValue={true}>Yes — No objection</option><option>Yes — With conditions</option><option>No — Pending review</option></select></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>HR Director Recommendation</label><textarea className="fc" rows="3" readOnly={true}>Recommend settlement at $12,000. Crew member has valid claim regarding overtime calculation error over 3 months. P&amp;I Club has been consulted — they agree settlement is appropriate. Corrective action: update OT calculation formula fleet-wide.</textarea></div>
              <div className="fgroup"><label>Assign Execution To</label><select className="fc"><option>Select person...</option><option defaultValue={true}>Maria Santos — HR Director</option><option>James Henderson — Fleet Director</option><option>Capt. Richard Osei — DPA</option><option>R. Cruz — Crewing Manager</option></select></div>
              <div className="fgroup"><label>Execution Deadline</label><input className="fc" type="date" value="2026-04-25" /></div>
              <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="fleet-dpa"><option value="fleet-dpa">Fleet Director + DPA</option><option value="fleet-dpa-crewing">Fleet Director + DPA + Crewing Manager</option><option value="legal">P&amp;I Club + Legal Counsel</option></select></div>
              <div className="fgroup"><label>Payment Method</label><select className="fc"><option defaultValue={true}>Wire Transfer to Crew Account</option><option>Added to Final Wages</option><option>Via P&amp;I Club</option></select></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Conditions (if any)</label><textarea className="fc" rows="2" placeholder="Enter any conditions for approval... e.g., 'Subject to crew signing release form'"></textarea></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>MD Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter your decision notes..."></textarea></div>
            </div>
          </div>
          <div className="mfoot">
            <button className="tbtn" onClick={closeModal}><i className="fa-solid fa-clock"></i> Defer</button>
            <button className="tbtn" onClick={closeModal}><i className="fa-solid fa-paper-plane"></i> Return for More Info</button>
            <button className="tbtn danger" onClick={closeModal}><i className="fa-solid fa-xmark"></i> Reject — Request Alternative</button>
            <button className="tbtn success" onClick={closeModal}><i className="fa-solid fa-check"></i> Approve $12,000 Settlement</button>
          </div>
        </div>

        {/*  Approve Budget Modal  */}
        <div id="modal-approve-budget" className={`md-modal md-modal-approval ${activeModal === 'approve-budget' ? 'show' : ''}`}>
          <div className="mhdr"><h3><i className="fa-solid fa-dollar-sign" style={{ color: "var(--gold)" }}></i> Budget Approval — STCW Training</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            <CollapsibleNotice className="al al-w"><i className="fa-solid fa-clock"></i> <strong>SLA: Due Today</strong> — Submitted 16 Apr, approved by HR Director</CollapsibleNotice>
            {/*  Approval Chain  */}
            <div className="card" style={{ marginBottom: "14px", padding: "12px 14px", background: "var(--card2)" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text2)", letterSpacing: ".5px", marginBottom: "8px" }}><i className="fa-solid fa-route"></i> Approval Chain</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", fontSize: "11.5px" }}>
                <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: "8px" }}></i> Crewing Manager — R. Cruz (12 Apr)</span>
                <i className="fa-solid fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-green"><i className="fa-solid fa-check" style={{ fontSize: "8px" }}></i> HR Director — M. Santos (14 Apr)</span>
                <i className="fa-solid fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-gold"><i className="fa fa-clock" style={{ fontSize: "8px" }}></i> MD — Pending (You)</span>
              </div>
            </div>
            <div className="fg">
              <div className="fgroup"><label>Approval ID</label><input className="fc" value="MD-2026-040" readOnly={true} /></div>
              <div className="fgroup"><label>Priority</label><select className="fc"><option>Critical</option><option defaultValue={true}>High — Due Today</option><option>Normal</option></select></div>
              <div className="fgroup"><label>Request</label><input className="fc" value="STCW Amendment Training — 12 Officers" readOnly={true} /></div>
              <div className="fgroup"><label>Amount</label><input className="fc" value="$45,000 ($3,750 per officer)" readOnly={true} /></div>
              <div className="fgroup"><label>Cost Center</label><select className="fc"><option defaultValue={true}>Training &amp; Development — CC-3600</option><option>Crew Wages — CC-3300</option><option>Manning Agency — CC-2400</option></select></div>
              <div className="fgroup"><label>Budget Category</label><input className="fc" value="Training &amp; Development ($3.6M annual)" readOnly={true} /></div>
              <div className="fgroup"><label>Submitted By</label><input className="fc" value="Crewing Manager → HR Director → MD" readOnly={true} /></div>
              <div className="fgroup"><label>Training Provider</label><input className="fc" value="ECDIS Training Center (A-rated vendor)" readOnly={true} /></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Justification</label><textarea className="fc" rows="3" readOnly={true}>STCW 2025 amendments require updated ECDIS type-specific training for all navigating officers by Q3 2026. 12 officers due for renewal. Non-compliance risk: PSC detainable deficiency. Training budget YTD only 22.8% utilized — sufficient room.</textarea></div>
              <div className="fgroup"><label>Budget Impact</label><input className="fc" value="Within annual training budget ($3.6M — 23.5% YTD after this)" readOnly={true} /></div>
              <div className="fgroup"><label>Risk if Rejected</label><input className="fc" value="PSC detention risk — officers non-compliant from Jul 2026" readOnly={true} /></div>
              <div className="fgroup"><label>Assign Execution To</label><select className="fc"><option>Select person...</option><option defaultValue={true}>Maria Santos — HR Director</option><option>James Henderson — Fleet Director</option><option>R. Cruz — Crewing Manager</option></select></div>
              <div className="fgroup"><label>Execution Deadline</label><input className="fc" type="date" value="2026-06-30" /></div>
              <div className="fgroup"><label>Payment Schedule</label><select className="fc"><option>One-time payment</option><option defaultValue={true}>Split — 50% upfront / 50% on completion</option><option>Monthly installments</option></select></div>
              <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="fleet-crewing"><option value="fleet-crewing">Fleet Director + Crewing Manager</option><option value="fleet-crewing-dpa">Fleet Director + Crewing Manager + DPA</option><option value="finance">Finance Department Included</option></select></div>
              <div className="fgroup"><label>Approved Amount (editable)</label><input className="fc" type="text" value="$45,000" /></div>
              <div className="fgroup"><label>Partial Approval?</label><select className="fc"><option defaultValue={true}>No — Full Amount</option><option>Yes — Partial (enter amount above)</option></select></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Conditions (if any)</label><textarea className="fc" rows="2" placeholder="Enter any conditions... e.g., 'Proceed with 6 officers first, remaining 6 in Q3'"></textarea></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>MD Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter your decision notes..."></textarea></div>
            </div>
          </div>
          <div className="mfoot">
            <button className="tbtn" onClick={closeModal}><i className="fa fa-clock"></i> Defer</button>
            <button className="tbtn" onClick={closeModal}><i className="fa fa-paper-plane"></i> Return for More Info</button>
            <button className="tbtn danger" onClick={closeModal}><i className="fa fa-times"></i> Reject</button>
            <button className="tbtn success" onClick={closeModal}><i className="fa fa-check"></i> Approve $45,000</button>
          </div>
        </div>

        {/*  Approve Policy Modal  */}
        <div id="modal-approve-policy" className={`md-modal md-modal-approval ${activeModal === 'approve-policy' ? 'show' : ''}`}>
          <div className="mhdr"><h3><i className="fa fa-scroll" style={{ color: "var(--purple)" }}></i> Policy Approval</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            <CollapsibleNotice className="al al-i"><i className="fa fa-info-circle"></i> <strong>Policy Change Request</strong> — Requires MD strategic sign-off</CollapsibleNotice>
            <div className="card" style={{ marginBottom: "14px", padding: "12px 14px", background: "var(--card2)" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text2)", letterSpacing: ".5px", marginBottom: "8px" }}><i className="fa fa-route"></i> Approval Chain</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", fontSize: "11.5px" }}>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> Originator Submitted</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> Director Reviewed</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-gold"><i className="fa fa-clock" style={{ fontSize: "8px" }}></i> MD — Pending (You)</span>
              </div>
            </div>
            <div className="fg">
              <div className="fgroup"><label>Approval ID</label><input className="fc" id="pol-id" value={policyData.id || ''} readOnly={true} /></div>
              <div className="fgroup"><label>Priority</label><select className="fc"><option>Critical</option><option defaultValue={true}>High</option><option>Normal</option></select></div>
              <div className="fgroup"><label>Policy Subject</label><input className="fc" id="pol-subject" value={policyData.subject || ''} readOnly={true} /></div>
              <div className="fgroup"><label>Requested Amount</label><input className="fc" id="pol-amount" value={policyData.amount || ''} readOnly={true} /></div>
              <div className="fgroup"><label>Escalated By</label>
                <select className="fc" id="pol-escalator" value={policyData.escalator} readOnly={true}>
                  <option>Fleet Director</option>
                  <option>HR Director</option>
                  <option>DPA</option>
                </select>
              </div>
              <div className="fgroup"><label>Scope</label><select className="fc"><option defaultValue={true}>Fleet-wide (all 47 vessels)</option><option>Specific segment only</option><option>Shore-side only</option></select></div>
              <div className="fgroup"><label>Effective Date</label><input className="fc" type="date" value="2026-05-01" /></div>
              <div className="fgroup"><label>Review Period</label><select className="fc"><option>3 months</option><option defaultValue={true}>6 months</option><option>12 months</option><option>Permanent</option></select></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Policy Description &amp; Impact</label><textarea className="fc" rows="3" id="pol-desc" placeholder="Policy details loaded from request..." value={policyData.desc || ''} readOnly={true}></textarea></div>
              <div className="fgroup"><label>Assign Implementation To</label><select className="fc"><option>Select person...</option><option>James Henderson — Fleet Director</option><option>Maria Santos — HR Director</option><option>Capt. Richard Osei — DPA</option><option>R. Cruz — Crewing Manager</option></select></div>
              <div className="fgroup"><label>Implementation Deadline</label><input className="fc" type="date" value="2026-06-01" /></div>
              <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="core-policy"><option value="core-policy">Fleet Director + HR Director + DPA</option><option value="management">All Crewing Managers + Superintendents</option><option value="fleet-wide">Fleet-wide Masters Notification</option></select></div>
              <div className="fgroup"><label>Requires Board Notification?</label><select className="fc"><option>No</option><option defaultValue={true}>Yes — Include in next board report</option></select></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Conditions (if any)</label><textarea className="fc" rows="2" placeholder="Enter conditions... e.g., 'Pilot on 5 vessels first, then fleet-wide rollout'"></textarea></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>MD Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter your decision notes..."></textarea></div>
            </div>
          </div>
          <div className="mfoot">
            <button className="tbtn" onClick={closeModal}><i className="fa fa-clock"></i> Defer</button>
            <button className="tbtn" onClick={closeModal}><i className="fa fa-paper-plane"></i> Return for More Info</button>
            <button className="tbtn danger" onClick={closeModal}><i className="fa fa-times"></i> Reject Policy</button>
            <button className="tbtn success" onClick={closeModal}><i className="fa fa-check"></i> Approve Policy</button>
          </div>
        </div>

        {/*  Approve Contract Modal  */}
        <div id="modal-approve-contract" className={`md-modal md-modal-approval ${activeModal === 'approve-contract' ? 'show' : ''}`}>
          <div className="mhdr"><h3><i className="fa fa-file-contract" style={{ color: "var(--accent)" }}></i> Senior Officer Contract Approval</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            <CollapsibleNotice className="al al-i"><i className="fa fa-user-tie"></i> <strong>Special Terms Contract</strong> — Deviation from standard CBA requires MD sign-off</CollapsibleNotice>
            <div className="card" style={{ marginBottom: "14px", padding: "12px 14px", background: "var(--card2)" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text2)", letterSpacing: ".5px", marginBottom: "8px" }}><i className="fa fa-route"></i> Approval Chain</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", fontSize: "11.5px" }}>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> Crewing Officer — Prepared Contract</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> Crewing Manager — Reviewed Terms</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> HR Director — Approved (14 Apr)</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-gold"><i className="fa fa-clock" style={{ fontSize: "8px" }}></i> MD — Pending (You)</span>
              </div>
            </div>
            <div className="fg">
              <div className="fgroup"><label>Approval ID</label><input className="fc" value="MD-2026-036" readOnly={true} /></div>
              <div className="fgroup"><label>Priority</label><select className="fc"><option>Critical</option><option>High</option><option defaultValue={true}>Normal</option></select></div>
              <div className="fgroup"><label>Crew Member</label><input className="fc" value="Capt. Juan Mendoza" readOnly={true} /></div>
              <div className="fgroup"><label>Rank</label><select className="fc"><option defaultValue={true}>Master</option><option>Chief Officer</option><option>Chief Engineer</option><option>2nd Officer</option><option>2nd Engineer</option></select></div>
              <div className="fgroup"><label>Nationality</label><input className="fc" value="Philippines" readOnly={true} /></div>
              <div className="fgroup"><label>Assigned Vessel</label><select className="fc"><option defaultValue={true}>MV Pacific Dawn — Container</option><option>MV Atlantic Pioneer — Bulk</option><option>MT LNG Spirit — Gas</option><option>MV Nordic Star — Reefer</option><option>Other (specify)</option></select></div>
              <div className="fgroup"><label>Contract Duration</label><select className="fc"><option>6 months</option><option defaultValue={true}>9 months (+1 extension)</option><option>12 months</option></select></div>
              <div className="fgroup"><label>Standard CBA Rate</label><input className="fc" value="$9,200/month" readOnly={true} /></div>
              <div className="fgroup"><label>Proposed Rate</label><input className="fc" value="$10,120/month (+10%)" readOnly={true} /></div>
              <div className="fgroup"><label>Deviation %</label><input className="fc" value="+10% above CBA standard" readOnly={true} /></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Justification for Premium</label><textarea className="fc" rows="2" readOnly={true}>15+ years experience, LNG dual-qualified, zero PSC deficiencies in 8 years. Competitor offer at $10,500/mo. Retention critical — top-rated Master.</textarea></div>
              <div className="fgroup"><label>Additional Benefits</label><select className="fc" defaultValue="travel-medical"><option value="travel-medical">Leave Travel + Family Medical</option><option value="bonus">Performance Bonus</option><option value="repatriation">Early Repatriation Clause</option><option value="promotion">Promotion Pathway Guarantee</option></select></div>
              <div className="fgroup"><label>Contract Start Date</label><input className="fc" type="date" value="2026-05-01" /></div>
              <div className="fgroup"><label>Assign Contract Execution To</label><select className="fc"><option>Select person...</option><option defaultValue={true}>Maria Santos — HR Director</option><option>R. Cruz — Crewing Manager</option></select></div>
              <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="fleet-crewing"><option value="fleet-crewing">Fleet Director + Crewing Manager</option><option value="finance-payroll">Finance Department + Payroll</option><option value="full-chain">Fleet + Crewing + Payroll</option></select></div>
              <div className="fgroup"><label>Approved Rate (editable)</label><input className="fc" type="text" value="$10,120/month" /></div>
              <div className="fgroup"><label>Rate Negotiation</label><select className="fc"><option defaultValue={true}>Accept proposed rate</option><option>Counter-offer (enter rate above)</option><option>Match CBA standard only</option></select></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Conditions (if any)</label><textarea className="fc" rows="2" placeholder="Enter conditions... e.g., 'Premium valid for first contract only, subject to performance review'"></textarea></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>MD Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter your decision notes..."></textarea></div>
            </div>
          </div>
          <div className="mfoot">
            <button className="tbtn" onClick={closeModal}><i className="fa fa-clock"></i> Defer</button>
            <button className="tbtn" onClick={closeModal}><i className="fa fa-paper-plane"></i> Return for Renegotiation</button>
            <button className="tbtn danger" onClick={closeModal}><i className="fa fa-times"></i> Reject Special Terms</button>
            <button className="tbtn success" onClick={closeModal}><i className="fa fa-check"></i> Approve Contract</button>
          </div>
        </div>

        {/*  Approve Termination Modal  */}
        <div id="modal-approve-termination" className={`md-modal md-modal-approval ${activeModal === 'approve-termination' ? 'show' : ''}`}>
          <div className="mhdr"><h3><i className="fa fa-user-xmark" style={{ color: "var(--danger)" }}></i> Crew Termination Review</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            <CollapsibleNotice className="al al-d"><i className="fa fa-triangle-exclamation"></i> <strong>Disciplinary Termination</strong> — Requires MD final approval per company policy</CollapsibleNotice>
            <div className="card" style={{ marginBottom: "14px", padding: "12px 14px", background: "var(--card2)" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text2)", letterSpacing: ".5px", marginBottom: "8px" }}><i className="fa fa-route"></i> Approval Chain</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", fontSize: "11.5px" }}>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> Master — Incident Report Filed</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> Superintendent — Investigation Complete</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> HR Director — Recommends Termination (11 Apr)</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-gold"><i className="fa fa-clock" style={{ fontSize: "8px" }}></i> MD — Pending (You)</span>
              </div>
            </div>
            <div className="fg">
              <div className="fgroup"><label>Approval ID</label><input className="fc" value="MD-2026-035" readOnly={true} /></div>
              <div className="fgroup"><label>Priority</label><select className="fc"><option>Critical</option><option defaultValue={true}>High</option><option>Normal</option></select></div>
              <div className="fgroup"><label>Crew Member</label><input className="fc" value="John Okafor" readOnly={true} /></div>
              <div className="fgroup"><label>Rank</label><input className="fc" value="Able Seaman (AB)" readOnly={true} /></div>
              <div className="fgroup"><label>Nationality</label><input className="fc" value="Nigeria" readOnly={true} /></div>
              <div className="fgroup"><label>Current Vessel</label><input className="fc" value="MT Gulf Trader — Tanker" readOnly={true} /></div>
              <div className="fgroup"><label>Service Duration</label><input className="fc" value="2 years 4 months (3 contracts)" readOnly={true} /></div>
              <div className="fgroup"><label>Termination Reason</label><select className="fc"><option defaultValue={true}>Disciplinary — Repeated safety violations</option><option>Disciplinary — Insubordination</option><option>Disciplinary — D&amp;A positive</option><option>Performance — Below standard</option><option>Redundancy</option><option>Medical — Unfit for sea service</option></select></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Investigation Summary</label><textarea className="fc" rows="3" readOnly={true}>Three documented safety violations in 6 months: (1) Working aloft without harness — 12 Jan 2026, (2) Unauthorized entry to engine room — 28 Feb 2026, (3) Failure to attend mandatory safety drill — 05 Apr 2026. Written warnings issued for incidents 1 &amp; 2. Final warning issued after incident 3. Crew member acknowledged all warnings in writing.</textarea></div>
              <div className="fgroup"><label>Previous Warnings</label><input className="fc" value="2 written warnings + 1 final warning (all acknowledged)" readOnly={true} /></div>
              <div className="fgroup"><label>Union/CBA Consultation</label><select className="fc"><option defaultValue={true}>Yes — ITF notified, no objection</option><option>Yes — ITF objected (details below)</option><option>No — Not required</option><option>Pending</option></select></div>
              <div className="fgroup"><label>Severance Amount</label><input className="fc" value="$4,200 (per CBA + local law)" readOnly={true} /></div>
              <div className="fgroup"><label>Repatriation</label><select className="fc"><option defaultValue={true}>Company-arranged (est. $1,800)</option><option>Self-arranged (allowance paid)</option></select></div>
              <div className="fgroup"><label>Blacklist from Re-hire?</label><select className="fc"><option>No — Eligible for re-hire after 12 months</option><option defaultValue={true}>Yes — Permanent blacklist</option><option>Yes — 24 month blacklist</option></select></div>
              <div className="fgroup"><label>Legal Risk Assessment</label><select className="fc"><option defaultValue={true}>Low — Documentation complete, CBA followed</option><option>Medium — Some procedural gaps</option><option>High — Possible legal challenge</option></select></div>
              <div className="fgroup"><label>Assign Execution To</label><select className="fc"><option>Select person...</option><option defaultValue={true}>Maria Santos — HR Director</option><option>R. Cruz — Crewing Manager</option></select></div>
              <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="termination-core"><option value="termination-core">Fleet Director + DPA + Crewing Manager</option><option value="external-risk">P&amp;I Club + ITF Representative</option><option value="flag-state">Flag State (if required)</option></select></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>MD Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter your decision notes..."></textarea></div>
            </div>
          </div>
          <div className="mfoot">
            <button className="tbtn" onClick={closeModal}><i className="fa fa-clock"></i> Defer — Request More Info</button>
            <button className="tbtn gold" onClick={closeModal}><i className="fa fa-rotate-left"></i> Downgrade to Final Warning</button>
            <button className="tbtn danger" onClick={closeModal}><i className="fa fa-times"></i> Reject Termination</button>
            <button className="tbtn success" onClick={closeModal}><i className="fa fa-check"></i> Approve Termination</button>
          </div>
        </div>

        {/*  General Budget Approval Modal  */}
        <div id="modal-approve-genbudget" className={`md-modal md-modal-approval ${activeModal === 'approve-genbudget' ? 'show' : ''}`}>
          <div className="mhdr"><h3><i className="fa fa-coins" style={{ color: "var(--gold)" }}></i> Budget Approval</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            <CollapsibleNotice className="al al-w"><i className="fa fa-dollar-sign"></i> <strong>Budget Request</strong> — Exceeds $10,000 threshold, requires MD authorization</CollapsibleNotice>
            <div className="card" style={{ marginBottom: "14px", padding: "12px 14px", background: "var(--card2)" }}>
              <div style={{ fontSize: "10px", fontWeight: "700", textTransform: "uppercase", color: "var(--text2)", letterSpacing: ".5px", marginBottom: "8px" }}><i className="fa fa-route"></i> Approval Chain</div>
              <div style={{ display: "flex", alignItems: "center", gap: "6px", flexWrap: "wrap", fontSize: "11.5px" }}>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> Originator Submitted</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-green"><i className="fa fa-check" style={{ fontSize: "8px" }}></i> Director Approved</span>
                <i className="fa fa-arrow-right" style={{ color: "var(--text2)", fontSize: "9px" }}></i>
                <span className="b b-gold"><i className="fa fa-clock" style={{ fontSize: "8px" }}></i> MD — Pending (You)</span>
              </div>
            </div>
            <div className="fg">
              <div className="fgroup"><label>Approval ID</label><input className="fc" id="gb-id" value={budgetData.id || ''} readOnly={true} /></div>
              <div className="fgroup"><label>Priority</label><select className="fc"><option>Critical</option><option>High</option><option defaultValue={true}>Normal</option></select></div>
              <div className="fgroup"><label>Subject</label><input className="fc" id="gb-subject" value={budgetData.subject || ''} readOnly={true} /></div>
              <div className="fgroup"><label>Requested Amount</label><input className="fc" id="gb-amount" value={budgetData.amount || ''} readOnly={true} /></div>
              <div className="fgroup"><label>Escalated By</label>
                <select className="fc" id="gb-escalator" value={budgetData.escalator} readOnly={true}>
                  <option>Fleet Director</option>
                  <option>HR Director</option>
                  <option>DPA</option>
                  <option>Crewing Manager</option>
                </select>
              </div>
              <div className="fgroup"><label>Cost Center</label><select className="fc"><option>Training &amp; Development — CC-3600</option><option>Crew Wages — CC-3300</option><option>Travel &amp; Crew Change — CC-4800</option><option>Manning Agency — CC-2400</option><option defaultValue={true}>Insurance &amp; Medical — CC-1200</option><option>Victualling — CC-1200</option><option>Capital — Fleet Expansion</option></select></div>
              <div className="fgroup"><label>Budget Category Impact</label><input className="fc" id="gb-impact" value={budgetData.costCenter || ''} readOnly={true} /></div>
              <div className="fgroup"><label>Vendor / Supplier</label><input className="fc" id="gb-vendor" value={budgetData.vendor || ''} readOnly={true} /></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Description &amp; Justification</label><textarea className="fc" rows="3" id="gb-desc" value={budgetData.desc || ''} readOnly={true}></textarea></div>
              <div className="fgroup"><label>Assign Execution To</label><select className="fc"><option>Select person...</option><option>James Henderson — Fleet Director</option><option>Maria Santos — HR Director</option><option>Capt. Richard Osei — DPA</option><option>R. Cruz — Crewing Manager</option></select></div>
              <div className="fgroup"><label>Execution Deadline</label><input className="fc" type="date" value="2026-05-15" /></div>
              <div className="fgroup"><label>Payment Schedule</label><select className="fc"><option defaultValue={true}>One-time payment</option><option>Split — 50/50</option><option>Monthly installments</option><option>Quarterly</option></select></div>
              <div className="fgroup"><label>Notify / CC</label><select className="fc" defaultValue="fleet-hr"><option value="fleet-hr">Fleet Director + HR Director</option><option value="finance">Finance Department</option><option value="procurement">Procurement</option><option value="full-ops">Fleet + HR + Finance</option></select></div>
              <div className="fgroup"><label>Approved Amount (editable)</label><input className="fc" type="text" id="gb-approved" value={budgetData.amount || ''} readOnly={true} /></div>
              <div className="fgroup"><label>Partial Approval?</label><select className="fc"><option defaultValue={true}>No — Full Amount</option><option>Yes — Partial (enter amount above)</option></select></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Conditions (if any)</label><textarea className="fc" rows="2" placeholder="Enter any conditions for this budget approval..."></textarea></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>MD Decision Notes</label><textarea className="fc" rows="2" placeholder="Enter your decision notes..."></textarea></div>
            </div>
          </div>
          <div className="mfoot">
            <button className="tbtn" onClick={closeModal}><i className="fa fa-clock"></i> Defer</button>
            <button className="tbtn" onClick={closeModal}><i className="fa fa-paper-plane"></i> Return for More Info</button>
            <button className="tbtn danger" onClick={closeModal}><i className="fa fa-times"></i> Reject</button>
            <button className="tbtn success" onClick={closeModal}><i className="fa fa-check"></i> Approve Budget</button>
          </div>
        </div>

        {/*  View Original Budget Request (read-only)  */}
        <div id="modal-view-original-budget" className={`md-modal ${activeModal === 'view-original-budget' ? 'show' : ''}`}>
          <div className="mhdr"><h3><Eye size={16} strokeWidth={2.2} style={{ color: "var(--accent)", marginRight: "8px" }} /> Original Submission Details</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            <CollapsibleNotice className="al al-i"><FileText size={14} strokeWidth={2.2} /> Read-only original request data</CollapsibleNotice>
            <div className="fg" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="fgroup"><label>Approval ID</label><div className="fc" style={{ display: "flex", alignItems: "center", minHeight: "38px" }}>{originalBudgetData.id || '-'}</div></div>
              <div className="fgroup"><label>Requested Amount</label><div className="fc" style={{ display: "flex", alignItems: "center", minHeight: "38px" }}>{originalBudgetData.amount || '-'}</div></div>
              <div className="fgroup"><label>Subject</label><div className="fc" style={{ display: "flex", alignItems: "center", minHeight: "38px" }}>{originalBudgetData.subject || '-'}</div></div>
              <div className="fgroup"><label>Escalated By</label><div className="fc" style={{ display: "flex", alignItems: "center", minHeight: "38px" }}>{originalBudgetData.escalator || '-'}</div></div>
              <div className="fgroup"><label>Cost Center</label><div className="fc" style={{ display: "flex", alignItems: "center", minHeight: "38px" }}>{originalBudgetData.costCenter || '-'}</div></div>
              <div className="fgroup"><label>Vendor / Supplier</label><div className="fc" style={{ display: "flex", alignItems: "center", minHeight: "38px" }}>{originalBudgetData.vendor || '-'}</div></div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>Description & Justification</label><div className="fc" style={{ minHeight: "86px", whiteSpace: "pre-wrap" }}>{originalBudgetData.desc || '-'}</div></div>
            </div>
          </div>
          <div className="mfoot">
            <button className="tbtn" onClick={closeModal}>Close</button>
          </div>
        </div>

        {/*  Review Resubmission Modal — MD-2026-027  */}
        <div id="modal-review-resubmission" className={`md-modal md-modal-lg ${activeModal === 'review-resubmission' ? 'show' : ''}`}>
          <div className="mhdr"><h3><i className="fa-solid fa-coins" style={{ color: "var(--gold)" }}></i> Budget Approval</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            <CollapsibleNotice className="al al-w" style={{ marginBottom: "16px" }}><i className="fa-solid fa-dollar-sign"></i> <strong>Budget Request</strong> — Exceeds $10,000 threshold, requires MD authorization</CollapsibleNotice>

            {/* Approval Chain */}
            <div className="card" style={{ marginBottom: "20px", padding: "14px 18px", background: "var(--card2)" }}>
              <div style={{ fontSize: "10px", fontWeight: "800", textTransform: "uppercase", color: "var(--text2)", letterSpacing: "1px", marginBottom: "10px", display: "flex", alignItems: "center", gap: "6px" }}><Network size={12} strokeWidth={2.4} /> APPROVAL CHAIN</div>
              <div style={{ display: "flex", alignItems: "center", gap: "12px", flexWrap: "wrap", fontSize: "12px" }}>
                <span className="b b-green" style={{ padding: "6px 14px", borderRadius: "8px" }}><Check size={11} strokeWidth={2.2} /> Originator Submitted</span>
                <ArrowRight size={14} style={{ color: "var(--text2)", opacity: 0.5 }} />
                <span className="b b-green" style={{ padding: "6px 14px", borderRadius: "8px" }}><Check size={11} strokeWidth={2.2} /> Director Approved</span>
                <ArrowRight size={14} style={{ color: "var(--text2)", opacity: 0.5 }} />
                <span className="b b-gold" style={{ padding: "6px 14px", borderRadius: "8px" }}><Clock3 size={11} strokeWidth={2.2} /> MD — Pending (You)</span>
              </div>
            </div>

            <div className="fg" style={{ gridTemplateColumns: "1fr 1fr" }}>
              <div className="fgroup"><label>APPROVAL ID</label><input className="fc" value="MD-2026-027" readOnly={true} /></div>
              <div className="fgroup"><label>PRIORITY</label>
                <select className="fc"><option>Critical</option><option>High</option><option defaultValue={true}>Normal</option></select>
              </div>

              <div className="fgroup"><label>SUBJECT</label><input className="fc" value="New manning agent contract (Indonesia) — RESUBMIT" readOnly={true} /></div>
              <div className="fgroup"><label>REQUESTED AMOUNT</label><input className="fc" value="$180,000/yr" readOnly={true} /></div>

              <div className="fgroup"><label>ESCALATED BY</label>
                <select className="fc" defaultValue="Fleet Director">
                  <option>Fleet Director</option>
                  <option>HR Director</option>
                  <option>DPA</option>
                </select>
              </div>
              <div className="fgroup"><label>COST CENTER</label>
                <select className="fc" defaultValue="insurance">
                  <option value="training">Training & Development — CC-3600</option>
                  <option value="wages">Crew Wages — CC-3300</option>
                  <option value="travel">Travel & Crew Change — CC-4800</option>
                  <option value="manning">Manning Agency — CC-2400</option>
                  <option value="insurance">Insurance & Medical — CC-1200</option>
                  <option value="victualling">Victualling — CC-1200</option>
                  <option value="capital">Capital — Fleet Expansion</option>
                </select>
              </div>

              <div className="fgroup"><label>BUDGET CATEGORY IMPACT</label><input className="fc" value="Manning Agency — CC-2400" readOnly={true} /></div>
              <div className="fgroup"><label>VENDOR / SUPPLIER</label><input className="fc" value="PT Indo Maritime" readOnly={true} /></div>

              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>DESCRIPTION & JUSTIFICATION</label>
                <textarea className="fc" rows="3" readOnly={true} style={{ fontSize: "12.5px" }} defaultValue="Resubmitted with 3 vendor quotes: (1) PT Indo Maritime $180K, (2) Jakarta Crew Services $195K, (3) Bali Shipping HR $210K. PT Indo Maritime recommended — best rate + 92% KPI from references." />
              </div>

              <div className="fgroup"><label>ASSIGN EXECUTION TO</label>
                <select className="fc">
                  <option>Select person...</option>
                  <option>James Henderson — Fleet Director</option>
                  <option>Maria Santos — HR Director</option>
                  <option>R. Cruz — Crewing Manager</option>
                </select>
              </div>
              <div className="fgroup"><label>EXECUTION DEADLINE</label>
                <div style={{ position: "relative" }}>
                  <input className="fc" type="text" defaultValue="15 - 05 - 2026" />
                  <Calendar size={14} style={{ position: "absolute", right: "12px", top: "50%", transform: "translateY(-50%)", color: "var(--text2)", opacity: 0.6 }} />
                </div>
              </div>

              <div className="fgroup"><label>PAYMENT SCHEDULE</label>
                <select className="fc">
                  <option defaultValue={true}>One-time payment</option>
                  <option>Split — 50/50</option>
                  <option>Monthly installments</option>
                </select>
              </div>
              <div className="fgroup"><label>NOTIFY / CC</label>
                <div className="scroll-list" style={{ height: "42px", minHeight: "42px" }}>
                  <div style={{ fontSize: "12px", fontWeight: "500", marginBottom: "4px" }}>Fleet Director</div>
                  <div style={{ fontSize: "12px", fontWeight: "500", marginBottom: "4px" }}>HR Director</div>
                  <div style={{ fontSize: "12px", fontWeight: "500", marginBottom: "4px" }}>Finance Department</div>
                  <div style={{ fontSize: "12px", fontWeight: "500" }}>Procurement</div>
                </div>
              </div>

              <div className="fgroup"><label>APPROVED AMOUNT (EDITABLE)</label><input className="fc" type="text" defaultValue="$180,000/yr" /></div>
              <div className="fgroup"><label>PARTIAL APPROVAL?</label>
                <select className="fc">
                  <option defaultValue={true}>No — Full Amount</option>
                  <option>Yes — Partial (enter amount above)</option>
                </select>
              </div>

              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>CONDITIONS (IF ANY)</label>
                <textarea className="fc" rows="2" placeholder="Enter any conditions for this budget approval..." style={{ fontSize: "12.5px" }}></textarea>
              </div>
              <div className="fgroup" style={{ gridColumn: "1/-1" }}><label>MD DECISION NOTES</label>
                <textarea className="fc" rows="2" placeholder="Enter your decision notes..." style={{ fontSize: "12.5px" }}></textarea>
              </div>
            </div>
          </div>
          <div className="mfoot" style={{ justifyContent: "center", gap: "16px", padding: "20px 24px" }}>
            <button className="tbtn" onClick={closeModal} style={{ background: "rgba(148,163,184,0.1)", minWidth: "100px" }}><Clock3 size={14} strokeWidth={2.4} /> Defer</button>
            <button className="tbtn" onClick={closeModal} style={{ background: "rgba(148,163,184,0.1)", minWidth: "160px" }}><PenSquare size={14} strokeWidth={2.4} /> Return for More Info</button>
            <button className="tbtn danger" onClick={closeModal} style={{ minWidth: "100px" }}><X size={14} strokeWidth={2.4} /> Reject</button>
            <button className="tbtn success" onClick={closeModal} style={{ minWidth: "140px" }}><Check size={14} strokeWidth={2.4} /> Approve Budget</button>
          </div>
        </div>

        {/*  Escalations Modal  */}
        <div id="modal-escalations" className={`md-modal ${activeModal === 'escalations' ? 'show' : ''}`}>
          <div className="mhdr"><h3><AlertTriangle size={18} strokeWidth={2.2} style={{ color: "var(--gold)", marginRight: "8px" }} /> Active Escalations</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            {escalationsList.map((esc, i) => (
              <div key={i} className={`al al-${esc.color === 'danger' ? 'd' : esc.color === 'gold' ? 'w' : esc.color === 'accent' ? 'i' : 's'}`} style={{ display: 'flex', alignItems: 'center' }}>
                {esc.icon} <strong style={{ marginRight: '6px', marginLeft: '6px' }}>{esc.type}:</strong> {esc.subject}
                <button className={`tbtn ${esc.color}`} style={{ marginLeft: "auto" }} onClick={() => {
                  closeModal();
                  if (esc.isNav) {
                    setTimeout(() => nav(esc.link), 200);
                  } else {
                    setTimeout(() => openModal(esc.link), 200);
                  }
                }}>
                  {esc.isNav ? 'View' : 'Review'}
                </button>
              </div>
            ))}
          </div>
          <div className="mfoot"><button className="tbtn" onClick={closeModal}>Close</button></div>
        </div>

        {/*  Notifications Modal  */}
        <div id="modal-notifications" className={`md-modal ${activeModal === 'notifications' ? 'show' : ''}`}>
          <div className="mhdr"><h3><Bell size={18} strokeWidth={2.2} style={{ marginRight: "8px" }} /> Notifications</h3><button className="modal-close-btn" onClick={closeModal} aria-label="Close modal"><X size={16} strokeWidth={2.4} /></button></div>
          <div className="mbody">
            {notificationsList.map((notif, i) => (
              <div key={i} className="tl-item">
                <div className="tl-dot" style={{
                  background: notif.color === 'danger' ? 'rgba(232,69,69,.15)' : notif.color === 'gold' ? 'rgba(244,185,66,.15)' : notif.color === 'accent' ? 'rgba(26,143,227,.15)' : notif.color === 'success' ? 'rgba(46,204,113,.15)' : 'rgba(15,196,181,.15)',
                  borderColor: `var(--${notif.color})`,
                  color: `var(--${notif.color})`,
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center'
                }}>
                  {notif.icon}
                </div>
                <div className="tl-body">
                  <div className="tt">{notif.subject}</div>
                  <div className="tm">{notif.time}</div>
                </div>
              </div>
            ))}
          </div>
          <div className="mfoot"><button className="tbtn" onClick={closeModal}>Close</button> <button className="tbtn pri">Mark All Read</button></div>
        </div>

      </div>

      {/*  ═══════ JAVASCRIPT ═══════  */}


      {/* Static JS port completed */}
    </div>
  );
};

export default MDDirectorPortal;
