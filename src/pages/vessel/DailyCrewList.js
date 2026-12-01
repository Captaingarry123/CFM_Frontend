import React, { useState, useEffect, useRef, useMemo } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Save, Lock, Calendar, Users, ClipboardList, Unlock, Clock, List, CheckCircle, Plus, X, Ship, MapPin, UserPlus, ChevronRight, History, FileText, LogIn, ChevronDown, Crown, Anchor, Shield, Wrench, User2, UserCheck, AlertTriangle, LocateFixed } from 'lucide-react';
import { CREW_TIERS } from '../../constants/crewRanks';
import { readDevicePosition, watchDevicePosition } from '../../utils/devicePosition';
import { getPositionsSocket, subscribeToVesselPositions, disconnectPositionsSocket } from '../../services/socket';
import { validateContractLogin } from '../../utils/contractAuth';
import { resolveCityName } from '../../utils/reverseGeocode';
import useDemoLoginMode from '../../hooks/useDemoLoginMode';
import './DailyCrewList.css';

const TIER_ICONS = { Crown, Shield, Anchor, Wrench };

const DailyCrewList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
  const demoLogin = useDemoLoginMode();
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().split('T')[0]);
  const [crewList, setCrewList] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [masterSignOff, setMasterSignOff] = useState({ signed: false });
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [unlockReason, setUnlockReason] = useState('');
  const [formType, setFormType] = useState('Arrival');
  const [pageNumber, setPageNumber] = useState(1);
  const [vesselInfo, setVesselInfo] = useState({
    name: '',
    imoNumber: '',
    callSign: '',
    voyageNumber: '',
    portOfArrivalDeparture: '',
    dateOfArrivalDeparture: '',
    flagState: '',
    lastPortOfCall: ''
  });
  const [currentTime, setCurrentTime] = useState(new Date());
  const [manualTimezone, setManualTimezone] = useState(null); // For manual override
  const [showTimezoneModal, setShowTimezoneModal] = useState(false);
  const [timezoneInput, setTimezoneInput] = useState('');
  const [timezoneDetecting, setTimezoneDetecting] = useState(false);
  const [savedDates, setSavedDates] = useState([]);
  const [showSavedDates, setShowSavedDates] = useState(false);
  const [showAddCrewModal, setShowAddCrewModal] = useState(false);
  const [showLoginDropdown, setShowLoginDropdown] = useState(false);
  const [expandedTier, setExpandedTier] = useState(null);
  const [loginPanelPos, setLoginPanelPos] = useState({ top: 0, right: 0 });
  const loginButtonRef = useRef(null);
  const loginPanelRef = useRef(null);
  const [crewLoginContext, setCrewLoginContext] = useState(null);
  const [crewLoginForm, setCrewLoginForm] = useState({ userId: '' });
  const [crewLoginSubmitting, setCrewLoginSubmitting] = useState(false);
  const [crewLoginError, setCrewLoginError] = useState(null);
  const [liveLocation, setLiveLocation] = useState(null); // { latitude, longitude, accuracy, place }
  const [resolvingPlace, setResolvingPlace] = useState(false);
  const [sessionPlaces, setSessionPlaces] = useState({});
  const [mapTarget, setMapTarget] = useState(null); // { latitude, longitude, accuracy?, place?, label?, subLabel? }
  const [activeSessions, setActiveSessions] = useState([]); // other vessel users currently online

  const crewTiers = CREW_TIERS.map((tier) => ({
    ...tier,
    icon: TIER_ICONS[tier.iconName] || Users
  }));

  useEffect(() => {
    if (!showLoginDropdown) return;
    const handleClickOutside = (e) => {
      const clickedButton = loginButtonRef.current && loginButtonRef.current.contains(e.target);
      const clickedPanel = loginPanelRef.current && loginPanelRef.current.contains(e.target);
      if (!clickedButton && !clickedPanel) {
        setShowLoginDropdown(false);
        setExpandedTier(null);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, [showLoginDropdown]);

  const updateLoginPanelPosition = () => {
    if (loginButtonRef.current) {
      const rect = loginButtonRef.current.getBoundingClientRect();
      setLoginPanelPos({
        top: rect.bottom + 12,
        right: Math.max(8, window.innerWidth - rect.right)
      });
    }
  };

  useEffect(() => {
    if (!showLoginDropdown) return;
    updateLoginPanelPosition();
    window.addEventListener('resize', updateLoginPanelPosition);
    window.addEventListener('scroll', updateLoginPanelPosition, true);
    return () => {
      window.removeEventListener('resize', updateLoginPanelPosition);
      window.removeEventListener('scroll', updateLoginPanelPosition, true);
    };
  }, [showLoginDropdown]);

  useEffect(() => {
    if (!crewLoginContext || !demoLogin.enabled) return;
    const demoId = `DEMO-${String(crewLoginContext.rank || 'CREW').replace(/\s+/g, '').toUpperCase()}`;
    setCrewLoginForm({ userId: demoId });
  }, [crewLoginContext, demoLogin.enabled]);

  const closeCrewLoginModal = () => {
    if (crewLoginSubmitting) return;
    setCrewLoginContext(null);
    setCrewLoginForm({ userId: '' });
  };

  const persistCrewPortalSession = (portalSession) => {
    try {
      sessionStorage.setItem('crewPortalSession', JSON.stringify(portalSession));
    } catch {
      /* ignore storage failures */
    }
    try {
      localStorage.setItem('crewPortalSession', JSON.stringify(portalSession));
    } catch {
      /* ignore storage failures */
    }
  };

  const enterCrewRankPortal = (tier, rank, contract = {}, { demo = false } = {}) => {
    const vesselName = contract.vessel || user?.vessel?.name || vesselInfo.name || '';
    const portalSession = {
      id: contract.id || `DEMO-${String(rank || 'CREW').replace(/\s+/g, '').toUpperCase()}`,
      crewMember: contract.crewMember || (demo ? `Demo ${rank}` : rank),
      rank: contract.rank || rank,
      vessel: vesselName,
      vesselImo: contract.imoNumber || contract.imo || user?.vessel?.imoNumber || vesselInfo.imoNumber || '',
      vesselFlag: contract.flagState || contract.flag || vesselInfo.flagState || '',
      vesselCallSign: contract.callSign || vesselInfo.callSign || '',
      tierId: tier?.id || 1,
      tierName: tier?.name || 'Tier 1',
      tierTitle: tier?.title || '',
      signedInAt: new Date().toISOString(),
      demoLogin: Boolean(demo),
    };
    persistCrewPortalSession(portalSession);
    toast.success(`Signed in as ${portalSession.crewMember} (${portalSession.rank})`);
    setShowLoginDropdown(false);
    setExpandedTier(null);
    setCrewLoginContext(null);
    setCrewLoginForm({ userId: '' });
    navigate(`/vessel/crew-portal/${portalSession.tierId}`, {
      state: { session: portalSession },
    });
  };

  const handleRankLogin = (tier, rank) => {
    if (demoLogin.enabled) {
      enterCrewRankPortal(tier, rank, {}, { demo: true });
      return;
    }
    setCrewLoginContext({ tier, rank });
    setCrewLoginForm({ userId: '' });
    setShowLoginDropdown(false);
    setExpandedTier(null);
  };

  const handleCrewLoginSubmit = async (e) => {
    e?.preventDefault?.();
    if (crewLoginSubmitting) return;
    const userId = crewLoginForm.userId.trim();
    if (demoLogin.enabled && crewLoginContext) {
      enterCrewRankPortal(
        crewLoginContext.tier,
        crewLoginContext.rank,
        { id: userId || undefined },
        { demo: true }
      );
      return;
    }
    if (!userId) {
      toast.error('Please enter your Contract ID');
      return;
    }
    try {
      setCrewLoginSubmitting(true);
      setCrewLoginError(null);
      console.log('[CREW LOGIN] Attempting login', {
        enteredContractId: userId,
        selectedRank: crewLoginContext?.rank,
        vesselName: user?.vessel?.name || vesselInfo.name || ''
      });

      const result = await validateContractLogin({
        userId,
        selectedRank: crewLoginContext?.rank,
        vesselName: user?.vessel?.name || vesselInfo.name || '',
        vesselId: user?.vessel?._id || user?.vessel?.id || ''
      });

      if (!result.ok) {
        console.warn('[CREW LOGIN] Failed:', result);
        if (result.code === 'rank-mismatch' || result.code === 'vessel-mismatch') {
          setCrewLoginError({
            title: result.code === 'rank-mismatch' ? 'Rank Does Not Match' : 'Wrong Vessel',
            message: result.reason || 'You are not authorized to sign in with this Contract ID.'
          });
        } else {
          toast.error(result.reason || 'Invalid credentials');
        }
        return;
      }

      const crewName = result.contract.crewMember || crewLoginContext?.rank || 'Crew';
      const contractRank = result.contract.rank || crewLoginContext?.rank || '';
      const tierForLogin = crewLoginContext?.tier;

      const portalSession = {
        id: result.contract.id || userId,
        crewMember: crewName,
        rank: contractRank,
        vessel: result.contract.vessel || '',
        // Vessel particulars (if backend provides them). Used by TechDex PMS topbar.
        vesselImo:
          result.contract.imoNumber ||
          result.contract.imo ||
          result.contract.vesselImo ||
          result.contract.imoNo ||
          '',
        vesselFlag:
          result.contract.flagState ||
          result.contract.flag ||
          result.contract.vesselFlag ||
          '',
        vesselCallSign: result.contract.callSign || result.contract.callsign || '',
        tierId: tierForLogin?.id || 1,
        tierName: tierForLogin?.name || 'Tier 1',
        tierTitle: tierForLogin?.title || '',
        signedInAt: new Date().toISOString()
      };

      try {
        sessionStorage.setItem('crewPortalSession', JSON.stringify(portalSession));
      } catch {
        /* ignore storage failures */
      }
      try {
        // TechDex PMS is opened in a new tab; sessionStorage doesn't carry over.
        // Keep a copy in localStorage so the PMS topbar can show the logged-in vessel.
        localStorage.setItem('crewPortalSession', JSON.stringify(portalSession));
      } catch {
        /* ignore storage failures */
      }

      toast.success(
        contractRank ? `Signed in as ${crewName} (${contractRank})` : `Signed in as ${crewName}`
      );
      closeCrewLoginModal();

      const targetTierId = portalSession.tierId;
      navigate(`/vessel/crew-portal/${targetTierId}`, {
        state: { session: portalSession }
      });
    } catch (err) {
      toast.error(err?.response?.data?.message || 'Login failed');
    } finally {
      setCrewLoginSubmitting(false);
    }
  };
  const [newCrewMember, setNewCrewMember] = useState({
    // Vessel and Voyage Information
    vesselName: '',
    imoNumber: '',
    callSign: '',
    voyageNumber: '',
    portOfArrivalDeparture: '',
    dateOfArrivalDeparture: '',
    flagState: '',
    lastPortOfCall: '',
    // Crew Member Information
    familyName: '',
    givenNames: '',
    rankOrRating: '',
    nationality: '',
    dateOfBirth: '',
    placeOfBirth: '',
    gender: '',
    identityDocument: {
      nature: '',
      number: '',
      issuingState: '',
      expiryDate: ''
    },
    onboardStatus: 'Signing On',
    signingOnDate: new Date().toISOString().split('T')[0],
    signingOffDate: '',
    workingHours: 0,
    remarks: ''
  });

  useEffect(() => {
    loadDailyCrewList();
    loadSavedDates();
  }, [selectedDate]);

  useEffect(() => {
    if (!user) {
      setLiveLocation(null);
      setMapTarget(null);
      setActiveSessions([]);
      return undefined;
    }

    const stopWatch = watchDevicePosition((fix) => {
      setLiveLocation((prev) => ({
        latitude: fix.latitude,
        longitude: fix.longitude,
        accuracy: fix.accuracy,
        place: prev?.place || ''
      }));
    });

    let cancelled = false;
    const load = async () => {
      try {
        const res = await api.get('/vessel/active-locations');
        if (cancelled) return;
        setActiveSessions(Array.isArray(res.data?.sessions) ? res.data.sessions : []);
      } catch (err) {
        if (!cancelled) {
          console.warn('[ACTIVE LOCATIONS] fetch error:', err?.response?.data || err.message);
        }
      }
    };
    load();

    const socket = getPositionsSocket();
    const onConnect = () => load();
    if (socket) socket.on('connect', onConnect);
    const unsubscribe = subscribeToVesselPositions(() => {
      load();
    });

    return () => {
      cancelled = true;
      stopWatch();
      unsubscribe();
      if (socket) socket.off('connect', onConnect);
      disconnectPositionsSocket();
    };
  }, [user]);

  useEffect(() => {
    if (!user || liveLocation?.latitude == null || liveLocation?.longitude == null) {
      setResolvingPlace(false);
      return undefined;
    }

    let cancelled = false;
    const timer = setTimeout(async () => {
      setResolvingPlace(true);
      try {
        const place = await resolveCityName(liveLocation.latitude, liveLocation.longitude);
        if (cancelled || !place) return;

        setLiveLocation((prev) => {
          if (!prev) return prev;
          if (prev.place === place) return prev;
          return { ...prev, place };
        });

        await api.post('/vessel/location', {
          latitude: liveLocation.latitude,
          longitude: liveLocation.longitude,
          place
        });
      } catch (err) {
        console.warn('[LIVE PLACE] reverse geocode failed:', err?.message || err);
      } finally {
        if (!cancelled) setResolvingPlace(false);
      }
    }, 700);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [user, liveLocation?.latitude, liveLocation?.longitude]);

  useEffect(() => {
    if (!activeSessions.length) {
      setSessionPlaces({});
      return undefined;
    }

    let cancelled = false;
    const resolveSessionPlaces = async () => {
      await Promise.all(
        activeSessions.map(async (session) => {
          if (session.location?.place) return;
          const place = await resolveCityName(session.location.latitude, session.location.longitude);
          if (!cancelled && place) {
            setSessionPlaces((prev) => (
              prev[session.id] ? prev : { ...prev, [session.id]: place }
            ));
          }
        })
      );
    };

    resolveSessionPlaces();
    return () => {
      cancelled = true;
    };
  }, [activeSessions]);

  const formatRelativeTime = (timestamp) => {
    if (!timestamp) return 'Just now';
    const diff = Math.max(0, Date.now() - new Date(timestamp).getTime());
    const sec = Math.floor(diff / 1000);
    if (sec < 30) return 'Just now';
    if (sec < 60) return `${sec}s ago`;
    const min = Math.floor(sec / 60);
    if (min < 60) return `${min}m ago`;
    const hr = Math.floor(min / 60);
    return `${hr}h ago`;
  };

  const liveLocationRows = useMemo(() => {
    const rows = [];

    if (liveLocation) {
      const vesselName = vesselInfo?.name || user?.vessel?.name || 'Your Vessel';
      rows.push({
        id: 'self',
        vesselName,
        crewName: user?.fullName || user?.loginName || 'You',
        role: user?.role || '',
        latitude: liveLocation.latitude,
        longitude: liveLocation.longitude,
        accuracy: liveLocation.accuracy,
        place: liveLocation.place,
        lastUpdated: null,
        isSelf: true,
        mapTarget: {
          latitude: liveLocation.latitude,
          longitude: liveLocation.longitude,
          accuracy: liveLocation.accuracy,
          place: liveLocation.place,
          label: vesselName,
          subLabel: 'Your live position'
        }
      });
    }

    activeSessions.forEach((s) => {
      const vesselName = s.vessel?.name || 'Unknown vessel';
      rows.push({
        id: s.id,
        vesselName,
        crewName: s.fullName || 'Crew',
        role: s.role || '',
        latitude: s.location.latitude,
        longitude: s.location.longitude,
        accuracy: null,
        place: s.location.place || sessionPlaces[s.id] || null,
        lastUpdated: s.location.lastUpdated,
        isSelf: false,
        mapTarget: {
          latitude: s.location.latitude,
          longitude: s.location.longitude,
          accuracy: null,
          place: s.location.place || null,
          label: vesselName,
          subLabel: `${s.fullName || ''}${s.role ? ` · ${s.role}` : ''}`.trim()
        }
      });
    });

    return rows;
  }, [liveLocation, activeSessions, sessionPlaces, vesselInfo, user]);

  // When Saved Lists modal opens, always load fresh data so saved changes are visible
  useEffect(() => {
    if (showSavedDates) loadSavedDates();
  }, [showSavedDates]);

  const loadSavedDates = async () => {
    try {
      const response = await api.get('/vessel/daily-crew-list-dates');
      setSavedDates(response.data.dates || []);
    } catch (error) {
      console.error('Error loading saved dates:', error);
    }
  };

  // Update time every second
  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const loadDailyCrewList = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/vessel/daily-crew-list/${selectedDate}`);
      const data = response.data;
      
      setCrewList(data.crewList || []);
      setIsLocked(data.isLocked || false);
      setMasterSignOff(data.masterSignOff || { signed: false });
      setFormType(data.formType || 'Arrival');
      setPageNumber(data.pageNumber || 1);
      
      if (data.vesselInfo) {
        setVesselInfo({
          ...data.vesselInfo,
          dateOfArrivalDeparture: data.vesselInfo.dateOfArrivalDeparture 
            ? new Date(data.vesselInfo.dateOfArrivalDeparture).toISOString().split('T')[0]
            : selectedDate
        });
      }
    } catch (error) {
      console.error('[FRONTEND DAILY CREW LIST] Error:', error);
      toast.error(error.response?.data?.message || 'Failed to load daily crew list');
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateCrew = (index, field, value) => {
    if (isLocked) {
      toast.error('This record is locked and cannot be edited');
      return;
    }
    const updated = [...crewList];
    if (field.includes('.')) {
      const [parent, child] = field.split('.');
      if (!updated[index][parent]) updated[index][parent] = {};
      updated[index][parent][child] = value;
    } else {
      updated[index][field] = value;
    }
    setCrewList(updated);
  };

  const handleAddCrewMember = () => {
    if (isLocked) {
      toast.error('This record is locked and cannot be edited');
      return;
    }
    
    // Validate required fields
    if (!newCrewMember.familyName.trim() || !newCrewMember.givenNames.trim()) {
      toast.error('Please enter family name and given names');
      return;
    }

    // Update vessel info if provided
    if (newCrewMember.vesselName || newCrewMember.imoNumber || newCrewMember.callSign || 
        newCrewMember.voyageNumber || newCrewMember.portOfArrivalDeparture || 
        newCrewMember.dateOfArrivalDeparture || newCrewMember.flagState || newCrewMember.lastPortOfCall) {
      setVesselInfo({
        name: newCrewMember.vesselName || vesselInfo.name,
        imoNumber: newCrewMember.imoNumber || vesselInfo.imoNumber,
        callSign: newCrewMember.callSign || vesselInfo.callSign,
        voyageNumber: newCrewMember.voyageNumber || vesselInfo.voyageNumber,
        portOfArrivalDeparture: newCrewMember.portOfArrivalDeparture || vesselInfo.portOfArrivalDeparture,
        dateOfArrivalDeparture: newCrewMember.dateOfArrivalDeparture || vesselInfo.dateOfArrivalDeparture,
        flagState: newCrewMember.flagState || vesselInfo.flagState,
        lastPortOfCall: newCrewMember.lastPortOfCall || vesselInfo.lastPortOfCall
      });
    }

    // Create new crew member object
    const crewMember = {
      ...newCrewMember,
      sequenceNumber: crewList.length + 1,
      crew: null, // Manual entry, no crew assignment
      dateOfBirth: newCrewMember.dateOfBirth || null,
      signingOnDate: newCrewMember.signingOnDate || null,
      signingOffDate: newCrewMember.signingOffDate || null,
      identityDocument: {
        nature: newCrewMember.identityDocument.nature || '',
        number: newCrewMember.identityDocument.number || '',
        issuingState: newCrewMember.identityDocument.issuingState || '',
        expiryDate: newCrewMember.identityDocument.expiryDate || null
      }
    };

    // Add to crew list
    setCrewList([...crewList, crewMember]);
    
    // Reset form
    setNewCrewMember({
      // Vessel and Voyage Information
      vesselName: '',
      imoNumber: '',
      callSign: '',
      voyageNumber: '',
      portOfArrivalDeparture: '',
      dateOfArrivalDeparture: '',
      flagState: '',
      lastPortOfCall: '',
      // Crew Member Information
      familyName: '',
      givenNames: '',
      rankOrRating: '',
      nationality: '',
      dateOfBirth: '',
      placeOfBirth: '',
      gender: '',
      identityDocument: {
        nature: '',
        number: '',
        issuingState: '',
        expiryDate: ''
      },
      onboardStatus: 'Signing On',
      signingOnDate: new Date().toISOString().split('T')[0],
      signingOffDate: '',
      workingHours: 0,
      remarks: ''
    });
    
    setShowAddCrewModal(false);
    toast.success('Crew member added successfully');
  };

  const handleRemoveCrewMember = (index) => {
    if (isLocked) {
      toast.error('This record is locked and cannot be edited');
      return;
    }
    const updated = crewList.filter((_, i) => i !== index);
    // Update sequence numbers
    updated.forEach((crew, i) => {
      crew.sequenceNumber = i + 1;
    });
    setCrewList(updated);
    toast.success('Crew member removed');
  };

  const handleVesselInfoChange = (field, value) => {
    if (isLocked) {
      toast.error('This record is locked and cannot be edited');
      return;
    }
    setVesselInfo({ ...vesselInfo, [field]: value });
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await api.post('/vessel/daily-crew-list', {
        date: selectedDate,
        crewList,
        formType,
        pageNumber,
        vesselInfo: {
          ...vesselInfo,
          dateOfArrivalDeparture: vesselInfo.dateOfArrivalDeparture || selectedDate
        }
      });
      // Check if this date already exists
      const dateExists = savedDates.some(d => {
        const savedDateStr = new Date(d.date).toISOString().split('T')[0];
        return savedDateStr === selectedDate;
      });
      
      if (dateExists) {
        toast.success('Daily crew list updated successfully (existing record updated)');
      } else {
        toast.success('Daily crew list saved successfully');
      }
      loadDailyCrewList();
      loadSavedDates(); // Refresh saved dates list
    } catch (error) {
      console.error('Submit error:', error);
      toast.error('Failed to update daily crew list');
    } finally {
      setLoading(false);
    }
  };

  const handleSignOff = async () => {
    try {
      setLoading(true);
      const response = await api.post(`/vessel/daily-crew-list/${selectedDate}/sign-off`);
      setIsLocked(true);
      setMasterSignOff(response.data.masterSignOff);
      toast.success('Master sign-off completed. Record is now locked.');
    } catch (error) {
      console.error('Sign-off error:', error);
      toast.error('Failed to complete sign-off');
    } finally {
      setLoading(false);
    }
  };

  const handleUnlockRequest = async () => {
    if (!unlockReason.trim()) {
      toast.error('Please provide a reason for unlock request');
      return;
    }
    try {
      setLoading(true);
      const response = await api.get(`/vessel/daily-crew-list/${selectedDate}`);
      const dailyCrewListId = response.data._id;
      
      if (!dailyCrewListId) {
        toast.error('Daily crew list not found. Please save the list first.');
        return;
      }
      
      await api.post('/vessel/unlock-request', {
        documentType: 'DailyCrewList',
        documentId: dailyCrewListId,
        reason: unlockReason
      });
      
      toast.success('Unlock request submitted successfully');
      setShowUnlockModal(false);
      setUnlockReason('');
    } catch (error) {
      console.error('Unlock request error:', error);
      toast.error(error.response?.data?.message || 'Failed to submit unlock request');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (date) => {
    if (!date) return '';
    try {
      return new Date(date).toISOString().split('T')[0];
    } catch {
      return '';
    }
  };

  // Country/Port to timezone mapping
  const getTimezoneByCountry = (country) => {
    if (!country) return null;
    
    const countryLower = country.toLowerCase().trim();
    const timezoneMap = {
      // Countries
      'saudi arabia': 'Asia/Riyadh',
      'uae': 'Asia/Dubai',
      'united arab emirates': 'Asia/Dubai',
      'kuwait': 'Asia/Kuwait',
      'qatar': 'Asia/Qatar',
      'bahrain': 'Asia/Bahrain',
      'oman': 'Asia/Muscat',
      'india': 'Asia/Kolkata',
      'pakistan': 'Asia/Karachi',
      'bangladesh': 'Asia/Dhaka',
      'philippines': 'Asia/Manila',
      'indonesia': 'Asia/Jakarta',
      'singapore': 'Asia/Singapore',
      'malaysia': 'Asia/Kuala_Lumpur',
      'thailand': 'Asia/Bangkok',
      'china': 'Asia/Shanghai',
      'japan': 'Asia/Tokyo',
      'south korea': 'Asia/Seoul',
      'uk': 'Europe/London',
      'united kingdom': 'Europe/London',
      'usa': 'America/New_York',
      'united states': 'America/New_York',
      'canada': 'America/Toronto',
      'australia': 'Australia/Sydney',
      'new zealand': 'Pacific/Auckland',
      'egypt': 'Africa/Cairo',
      'south africa': 'Africa/Johannesburg',
      'brazil': 'America/Sao_Paulo',
      'mexico': 'America/Mexico_City',
      'argentina': 'America/Argentina/Buenos_Aires',
      'russia': 'Europe/Moscow',
      'germany': 'Europe/Berlin',
      'france': 'Europe/Paris',
      'italy': 'Europe/Rome',
      'spain': 'Europe/Madrid',
      'greece': 'Europe/Athens',
      'turkey': 'Europe/Istanbul',
      'panama': 'America/Panama',
      'liberia': 'Africa/Monrovia',
      'marshall islands': 'Pacific/Majuro',
      'malta': 'Europe/Malta',
      'cyprus': 'Asia/Nicosia',
      'hong kong': 'Asia/Hong_Kong',
      'taiwan': 'Asia/Taipei',
      // Common ports
      'dubai': 'Asia/Dubai',
      'jebel ali': 'Asia/Dubai',
      'dammam': 'Asia/Riyadh',
      'jeddah': 'Asia/Riyadh',
      'riyadh': 'Asia/Riyadh',
      'mumbai': 'Asia/Kolkata',
      'chennai': 'Asia/Kolkata',
      'kolkata': 'Asia/Kolkata',
      'singapore': 'Asia/Singapore',
      'port klang': 'Asia/Kuala_Lumpur',
      'penang': 'Asia/Kuala_Lumpur',
      'manila': 'Asia/Manila',
      'jakarta': 'Asia/Jakarta',
      'bangkok': 'Asia/Bangkok',
      'shanghai': 'Asia/Shanghai',
      'hongkong': 'Asia/Hong_Kong',
      'tokyo': 'Asia/Tokyo',
      'yokohama': 'Asia/Tokyo',
      'busan': 'Asia/Seoul',
      'rotterdam': 'Europe/Amsterdam',
      'hamburg': 'Europe/Berlin',
      'antwerp': 'Europe/Brussels',
      'london': 'Europe/London',
      'southampton': 'Europe/London',
      'new york': 'America/New_York',
      'los angeles': 'America/Los_Angeles',
      'miami': 'America/New_York',
      'houston': 'America/Chicago',
      'panama': 'America/Panama',
      'colón': 'America/Panama',
      'sydney': 'Australia/Sydney',
      'melbourne': 'Australia/Melbourne',
      'durban': 'Africa/Johannesburg',
      'cape town': 'Africa/Johannesburg'
    };

    // Try exact match first
    if (timezoneMap[countryLower]) {
      return timezoneMap[countryLower];
    }

    // Try partial match
    for (const [key, timezone] of Object.entries(timezoneMap)) {
      if (countryLower.includes(key) || key.includes(countryLower)) {
        return timezone;
      }
    }

    // Return null if no match found (will use browser timezone)
    return null;
  };

  const formatDateTime = (date, location) => {
    try {
      const tz = getTimezoneByCountry(location);
      const formatter = new Intl.DateTimeFormat('en-GB', {
        timeZone: tz || Intl.DateTimeFormat().resolvedOptions().timeZone,
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      return formatter.format(date);
    } catch (error) {
      // Fallback to local time if timezone is invalid
      const formatter = new Intl.DateTimeFormat('en-GB', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: false
      });
      return formatter.format(date);
    }
  };

  const handleAutoDetectTimezone = async () => {
    setTimezoneDetecting(true);
    try {
      let lat = liveLocation?.latitude;
      let lng = liveLocation?.longitude;
      let place = liveLocation?.place?.trim() || '';

      if (lat == null || lng == null) {
        const fix = await readDevicePosition();
        if (fix) {
          lat = fix.latitude;
          lng = fix.longitude;
        }
      }

      if (!place && lat != null && lng != null) {
        place = await resolveCityName(lat, lng);
      }

      if (place) {
        setTimezoneInput(place);
        toast.success(`Detected: ${place}`);
        return;
      }

      const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      const regionLabel = browserTz.split('/').pop()?.replace(/_/g, ' ') || 'Local time';
      setTimezoneInput(regionLabel);
      toast.success('Using device timezone region');
    } catch (err) {
      console.warn('[TIMEZONE AUTO DETECT]', err);
      toast.error('Could not detect your location. Enter manually or allow GPS.');
    } finally {
      setTimezoneDetecting(false);
    }
  };

  const getTimezoneAbbr = (location) => {
    try {
      const tz = getTimezoneByCountry(location);
      if (!tz) {
        // Use browser's timezone
        const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
        const formatter = new Intl.DateTimeFormat('en', {
          timeZone: browserTz,
          timeZoneName: 'short'
        });
        return formatter.formatToParts(new Date()).find(part => part.type === 'timeZoneName')?.value || browserTz.split('/').pop();
      }
      const formatter = new Intl.DateTimeFormat('en', {
        timeZone: tz,
        timeZoneName: 'short'
      });
      return formatter.formatToParts(new Date()).find(part => part.type === 'timeZoneName')?.value || tz.split('/').pop();
    } catch {
      const browserTz = Intl.DateTimeFormat().resolvedOptions().timeZone;
      return browserTz.split('/').pop() || 'UTC';
    }
  };

  return (
    <div className="daily-crew-list-container w-full max-w-[100%] mx-auto min-h-screen">
      <div className="max-w-[1600px] mx-auto">
        {/* Premium Header */}
        <div className="premium-vessel-header">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="header-title-section">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                  <ClipboardList className="h-7 w-7 text-sky-400" />
                </div>
                <h1 className="text-white">DAILY CREW LIST</h1>
              </div>
              <p className="text-slate-400 font-medium">Daily crew list management & submission portal</p>
            </div>

            <div className="flex flex-wrap items-center gap-4">
              <div className="header-meta-section flex items-center gap-6">
                <div className="flex items-center gap-3">
                  <Calendar className="h-5 w-5 text-sky-400" />
                  <input
                    type="date"
                    value={selectedDate}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="bg-transparent text-white border-none focus:ring-0 cursor-pointer font-semibold"
                    disabled={isLocked}
                  />
                </div>
                <div className="h-8 w-px bg-white/10 hidden sm:block"></div>
                <button
                  onClick={() => setShowSavedDates(!showSavedDates)}
                  className="flex items-center gap-2 px-4 py-2 bg-sky-500/10 hover:bg-sky-500/20 text-sky-400 rounded-xl transition-all border border-sky-500/20 font-bold text-sm"
                >
                  <List className="h-4 w-4" />
                  <span>Saved ({savedDates.length})</span>
                </button>
              </div>

              <div className="header-meta-section flex flex-col gap-1 min-w-[200px]">
                <div className="flex items-center gap-2">
                  <Clock className="h-4 w-4 text-sky-400" />
                  <span className="text-white font-bold text-lg leading-none">
                    {formatDateTime(
                      currentTime, 
                      manualTimezone || vesselInfo.portOfArrivalDeparture || vesselInfo.flagState
                    )}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-[10px] text-slate-400 font-bold uppercase tracking-wider">
                    {manualTimezone
                      ? `Manual: ${manualTimezone} (${getTimezoneAbbr(manualTimezone)})`
                      : vesselInfo.portOfArrivalDeparture
                        ? `Port: ${vesselInfo.portOfArrivalDeparture}`
                        : vesselInfo.flagState
                          ? `Flag: ${vesselInfo.flagState}`
                          : `Local Time`
                    }
                  </span>
                  {!isLocked && (
                    <button
                      type="button"
                      onClick={() => {
                        setTimezoneInput(manualTimezone || '');
                        setShowTimezoneModal(true);
                      }}
                      className="vessel-set-tz-btn"
                    >
                      SET TZ
                    </button>
                  )}
                </div>
              </div>

              {isLocked && (
                <div className="flex items-center gap-2 px-4 py-2 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400 font-bold text-sm">
                  <Lock className="h-4 w-4" />
                  LOCKED
                </div>
              )}

              {/* Login Dropdown Trigger */}
              <button
                ref={loginButtonRef}
                onClick={() => {
                  setShowLoginDropdown((prev) => !prev);
                  setExpandedTier(null);
                }}
                className="login-trigger-btn group flex items-center gap-2.5 px-5 py-2.5 rounded-xl font-bold text-sm transition-all"
              >
                <LogIn className="h-4 w-4" />
                <span className="tracking-wide">LOGIN</span>
                <ChevronDown
                  className={`h-4 w-4 transition-transform duration-200 ${showLoginDropdown ? 'rotate-180' : ''}`}
                />
              </button>
            </div>
          </div>
        </div>

          {/* Live Locations panel - shown in the white space below the header.
              Shows the vessel's own live location plus any other vessel users
              currently online. Hidden completely when the vessel user is
              logged out. */}
          {user && (liveLocation || activeSessions.length > 0) && (
            <div className="vessel-live-locations mb-6">
              <div className="flex items-center justify-between mb-4 px-1 flex-wrap gap-2">
                <div>
                  <h3 className="text-sm font-black uppercase tracking-wider">
                    Live Locations
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">
                    {liveLocationRows.length === 1 && activeSessions.length === 0
                      ? 'Your live GPS position. Other vessels appear here only while they are online.'
                      : `${liveLocationRows.length} live ${liveLocationRows.length === 1 ? 'location' : 'locations'} — scroll the table when many vessels are online`}
                  </p>
                </div>
                <span className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <span className="relative inline-flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 animate-ping"></span>
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                  </span>
                  LIVE ({liveLocationRows.length})
                </span>
              </div>
              <div className="vessel-live-locations-table-wrap">
                <table className="vessel-live-locations-table">
                  <thead>
                    <tr>
                      <th>Vessel</th>
                      <th>User</th>
                      <th>Coordinates</th>
                      <th>Place</th>
                      <th className="hidden sm:table-cell">Accuracy</th>
                      <th className="hidden lg:table-cell">Updated</th>
                      <th>Status</th>
                      <th>Map</th>
                    </tr>
                  </thead>
                  <tbody>
                    {liveLocationRows.map((row) => (
                      <tr
                        key={row.id}
                        className={row.isSelf ? 'is-self' : ''}
                        onClick={() => setMapTarget(row.mapTarget)}
                        title="Click row to view on map"
                      >
                        <td className="vessel-live-locations-vessel">
                          <span className="inline-flex items-center gap-1.5 min-w-0">
                            {row.isSelf ? (
                              <MapPin className="h-3.5 w-3.5 shrink-0 text-emerald-600" />
                            ) : (
                              <Ship className="h-3.5 w-3.5 shrink-0 text-[var(--depth)]" />
                            )}
                            <span className="truncate">{row.vesselName}</span>
                          </span>
                        </td>
                        <td className="vessel-live-locations-user">
                          <span className="block truncate">{row.crewName}</span>
                          {row.role ? (
                            <span className="block truncate text-[10px] text-slate-400">{row.role}</span>
                          ) : null}
                        </td>
                        <td className="vessel-live-locations-coords font-mono">
                          {Number(row.latitude).toFixed(4)}, {Number(row.longitude).toFixed(4)}
                        </td>
                        <td className={`vessel-live-locations-place ${!row.place ? 'is-locating' : ''}`}>
                          {row.place || (row.isSelf && resolvingPlace ? 'Locating…' : 'Locating…')}
                        </td>
                        <td className="hidden sm:table-cell">
                          {row.accuracy != null ? `~${Math.round(row.accuracy)}m` : '—'}
                        </td>
                        <td className="hidden lg:table-cell">
                          {row.isSelf ? 'Now' : formatRelativeTime(row.lastUpdated)}
                        </td>
                        <td>
                          <span className={`vessel-live-locations-badge ${row.isSelf ? 'is-you' : 'is-live'}`}>
                            {row.isSelf ? 'You' : 'Live'}
                          </span>
                        </td>
                        <td>
                          <button
                            type="button"
                            className="vessel-live-locations-map-btn"
                            onClick={(e) => {
                              e.stopPropagation();
                              setMapTarget(row.mapTarget);
                            }}
                          >
                            View
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {loading && crewList.length === 0 && (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-slate-300">Loading crew list...</p>
            </div>
          )}

      {/* Premium Add Crew Member Modal */}
      {showAddCrewModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4 overflow-y-auto">
          <div className="bg-white rounded-[2rem] shadow-2xl max-w-5xl w-full flex flex-col max-h-[90vh] overflow-hidden border border-white/20 animate-in fade-in zoom-in duration-300">
            {/* Modal Header */}
            <div className="flex items-center justify-between p-8 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20">
                  <UserPlus className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Add New Passenger</h2>
                  <p className="text-sm text-slate-500 font-medium">Register a new crew member to the daily list</p>
                </div>
              </div>
              <button
                onClick={() => setShowAddCrewModal(false)}
                className="p-2.5 bg-white border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-100 hover:bg-rose-50 rounded-xl transition-all shadow-sm"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {/* Modal Content */}
            <div className="overflow-y-auto flex-1 p-8 space-y-10 custom-scrollbar">
              {/* Vessel and Voyage Section */}
              <div className="vessel-info-section">
                <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                  <Ship className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-slate-900">Vessel & Voyage Details</h3>
                </div>
                <div className="vessel-info-grid">
                  <div className="info-input-group">
                    <label>1.1 Name of ship</label>
                    <input
                      type="text"
                      value={newCrewMember.vesselName}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, vesselName: e.target.value })}
                      className="premium-input"
                      placeholder="Ship name"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>1.2 IMO number</label>
                    <input
                      type="text"
                      value={newCrewMember.imoNumber}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, imoNumber: e.target.value })}
                      className="premium-input"
                      placeholder="IMO Number"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>1.3 Call sign</label>
                    <input
                      type="text"
                      value={newCrewMember.callSign}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, callSign: e.target.value })}
                      className="premium-input"
                      placeholder="Call Sign"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>1.4 Voyage number</label>
                    <input
                      type="text"
                      value={newCrewMember.voyageNumber}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, voyageNumber: e.target.value })}
                      className="premium-input"
                      placeholder="Voyage Number"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>2. Port of arrival/departure</label>
                    <input
                      type="text"
                      value={newCrewMember.portOfArrivalDeparture}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, portOfArrivalDeparture: e.target.value })}
                      className="premium-input"
                      placeholder="Port Location"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>3. Date of arrival/departure</label>
                    <input
                      type="date"
                      value={newCrewMember.dateOfArrivalDeparture}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, dateOfArrivalDeparture: e.target.value })}
                      className="premium-input"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>4. Flag State of ship</label>
                    <input
                      type="text"
                      value={newCrewMember.flagState}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, flagState: e.target.value })}
                      className="premium-input"
                      placeholder="Flag State"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>5. Last port of call</label>
                    <input
                      type="text"
                      value={newCrewMember.lastPortOfCall}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, lastPortOfCall: e.target.value })}
                      className="premium-input"
                      placeholder="Last Port"
                    />
                  </div>
                </div>
              </div>

              {/* Personal Information Section */}
              <div className="vessel-info-section">
                <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                  <Users className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-slate-900">Personal Information</h3>
                </div>
                <div className="vessel-info-grid">
                  <div className="info-input-group">
                    <label>Family Name *</label>
                    <input
                      type="text"
                      value={newCrewMember.familyName}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, familyName: e.target.value })}
                      className="premium-input"
                      placeholder="Surname"
                      required
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Given Names *</label>
                    <input
                      type="text"
                      value={newCrewMember.givenNames}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, givenNames: e.target.value })}
                      className="premium-input"
                      placeholder="First names"
                      required
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Rank or Rating</label>
                    <input
                      type="text"
                      value={newCrewMember.rankOrRating}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, rankOrRating: e.target.value })}
                      className="premium-input"
                      placeholder="Rank/Position"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Nationality</label>
                    <input
                      type="text"
                      value={newCrewMember.nationality}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, nationality: e.target.value })}
                      className="premium-input"
                      placeholder="Country"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Date of Birth</label>
                    <input
                      type="date"
                      value={newCrewMember.dateOfBirth}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, dateOfBirth: e.target.value })}
                      className="premium-input"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Place of Birth</label>
                    <input
                      type="text"
                      value={newCrewMember.placeOfBirth}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, placeOfBirth: e.target.value })}
                      className="premium-input"
                      placeholder="City, Country"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Gender</label>
                    <select
                      value={newCrewMember.gender}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, gender: e.target.value })}
                      className="premium-input"
                    >
                      <option value="">Select</option>
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                  <div className="info-input-group">
                    <label>Onboard Status</label>
                    <select
                      value={newCrewMember.onboardStatus}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, onboardStatus: e.target.value })}
                      className="premium-input font-bold text-blue-600"
                    >
                      <option value="Onboard">Onboard</option>
                      <option value="On Leave">On Leave</option>
                      <option value="Signing Off">Signing Off</option>
                      <option value="Signing On">Signing On</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Identity Document Section */}
              <div className="vessel-info-section bg-slate-50/50 border-blue-100">
                <div className="flex items-center gap-2 mb-6 border-b border-blue-100 pb-4">
                  <FileText className="h-5 w-5 text-blue-600" />
                  <h3 className="text-lg font-bold text-slate-900">Identity Document</h3>
                </div>
                <div className="vessel-info-grid">
                  <div className="info-input-group">
                    <label>Nature (Passport/Seaman Book)</label>
                    <input
                      type="text"
                      value={newCrewMember.identityDocument.nature}
                      onChange={(e) => setNewCrewMember({
                        ...newCrewMember,
                        identityDocument: { ...newCrewMember.identityDocument, nature: e.target.value }
                      })}
                      className="premium-input"
                      placeholder="Document type"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Document Number</label>
                    <input
                      type="text"
                      value={newCrewMember.identityDocument.number}
                      onChange={(e) => setNewCrewMember({
                        ...newCrewMember,
                        identityDocument: { ...newCrewMember.identityDocument, number: e.target.value }
                      })}
                      className="premium-input"
                      placeholder="Number"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Issuing State</label>
                    <input
                      type="text"
                      value={newCrewMember.identityDocument.issuingState}
                      onChange={(e) => setNewCrewMember({
                        ...newCrewMember,
                        identityDocument: { ...newCrewMember.identityDocument, issuingState: e.target.value }
                      })}
                      className="premium-input"
                      placeholder="State"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Expiry Date</label>
                    <input
                      type="date"
                      value={newCrewMember.identityDocument.expiryDate}
                      onChange={(e) => setNewCrewMember({
                        ...newCrewMember,
                        identityDocument: { ...newCrewMember.identityDocument, expiryDate: e.target.value }
                      })}
                      className="premium-input"
                    />
                  </div>
                </div>
              </div>

              {/* Other Details */}
              <div className="vessel-info-section">
                <div className="vessel-info-grid">
                  <div className="info-input-group">
                    <label>Signing On Date *</label>
                    <input
                      type="date"
                      value={newCrewMember.signingOnDate}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, signingOnDate: e.target.value })}
                      className="premium-input"
                      required
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Signing Off Date</label>
                    <input
                      type="date"
                      value={newCrewMember.signingOffDate}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, signingOffDate: e.target.value })}
                      className="premium-input"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Working Hours</label>
                    <input
                      type="number"
                      min="0"
                      max="24"
                      value={newCrewMember.workingHours}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, workingHours: parseInt(e.target.value) || 0 })}
                      className="premium-input"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>Remarks</label>
                    <textarea
                      value={newCrewMember.remarks}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, remarks: e.target.value })}
                      className="premium-input !min-h-[100px]"
                      placeholder="Any additional notes..."
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Modal Footer */}
            <div className="p-8 border-t border-slate-100 bg-slate-50/80 flex items-center justify-end gap-4">
              <button
                type="button"
                onClick={() => setShowAddCrewModal(false)}
                className="px-8 py-3 rounded-xl font-bold text-slate-500 hover:text-slate-700 hover:bg-white transition-all border border-transparent hover:border-slate-200"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCrewMember}
                className="bg-blue-600 hover:bg-blue-700 text-white px-10 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20 active:scale-95 flex items-center gap-2"
              >
                <Plus className="h-5 w-5" />
                ADD PASSENGER
              </button>
            </div>
          </div>
        </div>
      )}


      {/* Set timezone modal */}
      {showTimezoneModal && (
        <div
          className="vessel-portal-modal-overlay"
          onClick={() => setShowTimezoneModal(false)}
        >
          <div
            className="vessel-portal-modal vessel-portal-modal--sm"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vessel-timezone-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vessel-portal-modal-header">
              <div className="vessel-portal-modal-head-main">
                <div className="vessel-portal-modal-icon">
                  <Clock className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h2 id="vessel-timezone-modal-title" className="vessel-portal-modal-title">
                    Set Timezone
                  </h2>
                  <p className="vessel-portal-modal-sub">
                    Enter a country or port name to display vessel time for that location.
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setShowTimezoneModal(false)}
                className="vessel-portal-modal-close"
                aria-label="Close"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="vessel-portal-modal-body">
              <div className="vessel-portal-modal-field-head">
                <label className="vessel-portal-modal-label" htmlFor="vessel-timezone-input">
                  Country or port
                </label>
                <button
                  type="button"
                  className="vessel-portal-modal-detect-btn"
                  onClick={handleAutoDetectTimezone}
                  disabled={timezoneDetecting}
                >
                  <LocateFixed className="h-3.5 w-3.5" />
                  {timezoneDetecting ? 'Detecting…' : 'Auto Detect'}
                </button>
              </div>
              <input
                id="vessel-timezone-input"
                type="text"
                value={timezoneInput}
                onChange={(e) => setTimezoneInput(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' && timezoneInput.trim()) {
                    setManualTimezone(timezoneInput.trim());
                    setShowTimezoneModal(false);
                  }
                }}
                className="vessel-portal-modal-input"
                placeholder="e.g. Dubai, Singapore, India"
                autoFocus
              />
              {timezoneInput.trim() ? (
                <p className="vessel-portal-modal-preview">
                  Preview: {getTimezoneAbbr(timezoneInput.trim())} — {timezoneInput.trim()}
                </p>
              ) : (
                <p className="vessel-portal-modal-hint">
                  Use Auto Detect for your current city, or enter manually. Examples: Dubai, Mumbai, Singapore
                </p>
              )}
            </div>
            <div className="vessel-portal-modal-actions">
              {manualTimezone && (
                <button
                  type="button"
                  className="vessel-portal-modal-btn vessel-portal-modal-btn--ghost"
                  onClick={() => {
                    setManualTimezone(null);
                    setTimezoneInput('');
                    setShowTimezoneModal(false);
                  }}
                >
                  Use local time
                </button>
              )}
              <button
                type="button"
                className="vessel-portal-modal-btn vessel-portal-modal-btn--secondary"
                onClick={() => setShowTimezoneModal(false)}
              >
                Cancel
              </button>
              <button
                type="button"
                className="vessel-portal-modal-btn vessel-portal-modal-btn--primary"
                disabled={!timezoneInput.trim()}
                onClick={() => {
                  setManualTimezone(timezoneInput.trim());
                  setShowTimezoneModal(false);
                }}
              >
                Apply
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Live Location Map Modal (works for self + any other active vessel) */}
      {mapTarget && user && (
        <div
          className="vessel-portal-modal-overlay"
          onClick={() => setMapTarget(null)}
        >
          <div
            className="vessel-portal-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="vessel-map-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="vessel-portal-modal-header">
              <div className="vessel-portal-modal-head-main">
                <div className="vessel-portal-modal-icon">
                  <MapPin className="h-4 w-4" />
                </div>
                <div className="min-w-0">
                  <h2 id="vessel-map-modal-title" className="vessel-portal-modal-title">
                    {mapTarget.label || 'Live Vessel Location'}
                  </h2>
                  <p className="vessel-portal-modal-sub">
                    {mapTarget.subLabel ? `${mapTarget.subLabel} · ` : ''}
                    {mapTarget.place ||
                      `${Number(mapTarget.latitude).toFixed(5)}, ${Number(mapTarget.longitude).toFixed(5)}`}
                    {mapTarget.accuracy != null && ` · Accuracy ~${Math.round(mapTarget.accuracy)}m`}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => setMapTarget(null)}
                className="vessel-portal-modal-close"
                aria-label="Close map"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="vessel-portal-modal-body vessel-portal-modal-body--map">
              {(() => {
                const lat = Number(mapTarget.latitude);
                const lng = Number(mapTarget.longitude);
                const delta = 0.02;
                const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
                const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
                return (
                  <iframe
                    title="Vessel Location Map"
                    className="vessel-portal-modal-iframe"
                    src={src}
                  />
                );
              })()}
              <div className="vessel-portal-modal-attribution-cover" aria-hidden="true" />
            </div>
            <div className="vessel-portal-modal-footer">
              <span>Map updates as the vessel moves.</span>
              <a
                href={`https://www.openstreetmap.org/?mlat=${mapTarget.latitude}&mlon=${mapTarget.longitude}#map=14/${mapTarget.latitude}/${mapTarget.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="vessel-portal-modal-link"
              >
                Open in OpenStreetMap →
              </a>
            </div>
          </div>
        </div>
      )}

      {/* Premium Saved Dates Modal */}
      {showSavedDates && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl max-w-2xl w-full max-h-[80vh] overflow-hidden border border-white/20 animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between p-8 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-4">
                <div className="p-3 bg-blue-600 rounded-2xl shadow-lg shadow-blue-600/20">
                  <Calendar className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-2xl font-black text-slate-900">Saved Lists</h2>
                  <p className="text-sm text-slate-500 font-medium whitespace-nowrap">Access historical crew list records</p>
                </div>
              </div>
              <button
                onClick={() => setShowSavedDates(false)}
                className="p-2.5 bg-white border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-100 hover:bg-rose-50 rounded-xl transition-all shadow-sm"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="overflow-y-auto p-8 max-h-[calc(80vh-160px)] custom-scrollbar">
              {savedDates.length === 0 ? (
                <div className="text-center py-16">
                  <div className="w-20 h-20 bg-slate-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <History className="h-10 w-10 text-slate-300" />
                  </div>
                  <p className="text-slate-500 font-bold text-lg">No saved records found</p>
                  <p className="text-slate-400 text-sm mt-1">Save changes on a date to see it here. All saved data (month-wise) will appear below.</p>
                </div>
              ) : (
                <div className="space-y-6">
                  {(() => {
                    const byMonth = savedDates.reduce((acc, item) => {
                      const d = new Date(item.date);
                      const key = `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;
                      if (!acc[key]) acc[key] = [];
                      acc[key].push(item);
                      return acc;
                    }, {});
                    const monthKeys = Object.keys(byMonth).sort((a, b) => b.localeCompare(a));
                    return monthKeys.map(monthKey => {
                      const [y, m] = monthKey.split('-');
                      const monthLabel = new Date(parseInt(y, 10), parseInt(m, 10) - 1, 1).toLocaleDateString('en-GB', { month: 'long', year: 'numeric' });
                      return (
                        <div key={monthKey}>
                          <h3 className="text-sm font-black text-slate-500 uppercase tracking-wider mb-3 sticky top-0 bg-white py-1 border-b border-slate-100">{monthLabel}</h3>
                          <div className="grid gap-4">
                            {byMonth[monthKey].map((item, index) => {
                              const dateStr = new Date(item.date).toISOString().split('T')[0];
                              const formattedDate = new Date(item.date).toLocaleDateString('en-GB', {
                                day: '2-digit',
                                month: '2-digit',
                                year: 'numeric'
                              });
                              const isSelected = dateStr === selectedDate;
                              return (
                                <div
                                  key={`${monthKey}-${index}`}
                                  onClick={() => {
                                    if (!item.isLocked) {
                                      setSelectedDate(dateStr);
                                      setShowSavedDates(false);
                                    }
                                  }}
                                  className={`group relative p-5 rounded-2xl border-2 transition-all ${
                                    isSelected
                                      ? 'bg-blue-50 border-blue-500 shadow-md shadow-blue-500/10'
                                      : item.isLocked
                                      ? 'bg-slate-50 border-slate-100 cursor-not-allowed grayscale'
                                      : 'bg-white border-slate-100 hover:border-blue-200 hover:shadow-lg hover:shadow-slate-200/50 cursor-pointer pointer-events-auto'
                                  }`}
                                >
                                  <div className="flex items-center justify-between">
                                    <div className="flex items-center gap-4">
                                      <div className={`p-3 rounded-xl ${isSelected ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-400 group-hover:bg-blue-100 group-hover:text-blue-500 transition-colors'}`}>
                                        <Calendar className="h-5 w-5" />
                                      </div>
                                      <div>
                                        <div className={`font-black text-lg ${isSelected ? 'text-blue-900' : 'text-slate-900'}`}>{formattedDate}</div>
                                        <div className="flex items-center gap-2 mt-1">
                                          <span className="text-[10px] font-bold px-2 py-0.5 bg-slate-200/50 text-slate-500 rounded-md uppercase tracking-wider">
                                            {item.formType}
                                          </span>
                                          {item.isLocked ? (
                                            <span className="flex items-center gap-1.5 text-[10px] font-bold text-rose-500 uppercase tracking-wider">
                                              <Lock className="h-3 w-3" /> Locked
                                            </span>
                                          ) : (
                                            <span className="flex items-center gap-1.5 text-[10px] font-bold text-emerald-500 uppercase tracking-wider">
                                              <CheckCircle className="h-3 w-3" /> Editable
                                            </span>
                                          )}
                                        </div>
                                      </div>
                                    </div>
                                    <ChevronRight className={`h-6 w-6 flex-shrink-0 transition-all ${isSelected ? 'text-blue-500 translate-x-1' : 'text-slate-300 group-hover:text-blue-400 group-hover:translate-x-1'}`} />
                                  </div>
                                </div>
                              );
                            })}
                          </div>
                        </div>
                      );
                    });
                  })()}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Premium Unlock Request Modal */}
      {showUnlockModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[110] p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl max-w-md w-full overflow-hidden border border-white/20 animate-in fade-in zoom-in duration-300">
            <div className="p-8 pb-0 text-center">
              <div className="w-20 h-20 bg-amber-50 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-white shadow-xl shadow-amber-500/10">
                <Unlock className="h-10 w-10 text-amber-500" />
              </div>
              <h2 className="text-2xl font-black text-slate-900 mb-2">Request Unlock</h2>
              <p className="text-sm text-slate-500 font-medium">Provide a valid reason to request an administrative unlock for this record.</p>
            </div>

            <div className="p-8">
              <div className="info-input-group !mb-0">
                <label className="!text-xs">Reason for Unlock *</label>
                <textarea
                  value={unlockReason}
                  onChange={(e) => setUnlockReason(e.target.value)}
                  className="premium-input !min-h-[120px] resize-none"
                  placeholder="Explain why this record needs adjustment..."
                  required
                />
              </div>
            </div>

            <div className="p-8 pt-0 flex gap-4">
              <button
                type="button"
                onClick={() => {
                  setShowUnlockModal(false);
                  setUnlockReason('');
                }}
                className="flex-1 py-3.5 rounded-xl font-bold text-slate-500 hover:bg-slate-50 transition-all active:scale-95"
              >
                Cancel
              </button>
              <button
                onClick={handleUnlockRequest}
                disabled={loading || !unlockReason.trim()}
                className="flex-1 bg-amber-500 hover:bg-amber-600 text-white py-3.5 rounded-xl font-bold transition-all shadow-lg shadow-amber-500/20 active:scale-95 disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {loading ? 'Submitting...' : 'Send Request'}
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Login Dropdown Panel (rendered in portal to escape clipping parents) */}
      {showLoginDropdown && createPortal(
        <div
          ref={loginPanelRef}
          className="dexcentral-root login-dropdown-panel vessel-portal-themed"
          style={{
            top: `${loginPanelPos.top}px`,
            right: `${loginPanelPos.right}px`
          }}
        >
          <div className="login-dropdown-header">
            <div className="flex items-center gap-2.5">
              <div className="p-1.5 bg-sky-500/15 rounded-lg">
                <Users className="h-4 w-4 text-sky-400" />
              </div>
              <div>
                <p className="text-[13px] font-bold text-white leading-tight">Login as Crew</p>
                <p className="text-[10px] text-slate-400 uppercase tracking-wider font-semibold mt-0.5">Select tier &amp; rank</p>
              </div>
            </div>
          </div>

          <div className="login-dropdown-body">
            {crewTiers.map((tier) => {
              const TierIcon = tier.icon;
              const isExpanded = expandedTier === tier.id;
              return (
                <div key={tier.id} className="tier-item">
                  <button
                    onClick={() => setExpandedTier(isExpanded ? null : tier.id)}
                    className="tier-header"
                    style={{
                      borderLeftColor: tier.accent,
                      backgroundColor: isExpanded ? tier.accentSoft : 'transparent'
                    }}
                  >
                    <div className="flex items-center gap-3 min-w-0">
                      <div
                        className="tier-icon-wrap"
                        style={{ backgroundColor: tier.accentSoft, color: tier.accent }}
                      >
                        <TierIcon className="h-4 w-4" />
                      </div>
                      <div className="text-left min-w-0">
                        <p className="text-[13px] font-extrabold leading-tight" style={{ color: tier.accent }}>
                          {tier.name}
                        </p>
                        <p className="text-[11px] text-slate-600 font-semibold truncate">{tier.title}</p>
                      </div>
                    </div>
                    <ChevronRight
                      className={`h-4 w-4 text-slate-400 flex-shrink-0 transition-transform duration-200 ${isExpanded ? 'rotate-90' : ''}`}
                    />
                  </button>

                  {isExpanded && (
                    <div className="tier-ranks">
                      {tier.ranks.map((rank) => (
                        <button
                          key={rank}
                          onClick={() => handleRankLogin(tier, rank)}
                          className="rank-pill"
                          style={{ borderColor: tier.accentBorder }}
                          onMouseEnter={(e) => {
                            e.currentTarget.style.backgroundColor = tier.accentSoft;
                            e.currentTarget.style.color = tier.accent;
                          }}
                          onMouseLeave={(e) => {
                            e.currentTarget.style.backgroundColor = 'transparent';
                            e.currentTarget.style.color = '#334155';
                          }}
                        >
                          <span className="rank-dot" style={{ backgroundColor: tier.accent }} />
                          <span className="truncate">{rank}</span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>,
        document.body
      )}

      {/* Crew Rank Login Modal */}
      {crewLoginContext && createPortal(
        <div
          className="crew-login-modal-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeCrewLoginModal();
          }}
        >
          <div className="crew-login-modal-card" role="dialog" aria-modal="true">
            <button
              type="button"
              className="crew-login-modal-close"
              onClick={closeCrewLoginModal}
              aria-label="Close"
              disabled={crewLoginSubmitting}
            >
              <X className="h-4 w-4" />
            </button>

            <div className="crew-login-modal-header">
              <div className="crew-login-modal-logo">
                <img src="/logo_dex.png?v=2" alt="DexCentral" />
              </div>
              <h2 className="crew-login-modal-title">Crew Sign In</h2>
              <p className="crew-login-modal-subtitle">Enter your credentials to continue</p>
            </div>

            <div
              className="crew-login-modal-context"
              style={{
                backgroundColor: crewLoginContext.tier.accentSoft,
                borderLeftColor: crewLoginContext.tier.accent
              }}
            >
              <div
                className="crew-login-modal-context-icon"
                style={{ color: crewLoginContext.tier.accent }}
              >
                <UserCheck className="h-5 w-5" />
              </div>
              <div className="min-w-0">
                <p className="crew-login-modal-context-label">Logging in as</p>
                <p className="crew-login-modal-context-rank">{crewLoginContext.rank}</p>
                <p
                  className="crew-login-modal-context-tier"
                  style={{ color: crewLoginContext.tier.accent }}
                >
                  {crewLoginContext.tier.name} &middot; {crewLoginContext.tier.title}
                </p>
              </div>
            </div>

            <form className="crew-login-modal-form" onSubmit={handleCrewLoginSubmit}>
              <div className="crew-login-field">
                <label htmlFor="crew-login-id">CONTRACT ID *</label>
                <div className="crew-login-input-wrap">
                  <User2 className="crew-login-input-icon" />
                  <input
                    id="crew-login-id"
                    type="text"
                    autoComplete="username"
                    value={crewLoginForm.userId}
                    onChange={(e) => setCrewLoginForm((prev) => ({ ...prev, userId: e.target.value }))}
                    placeholder="e.g. SEA-2026-0451"
                    disabled={crewLoginSubmitting}
                    autoFocus
                  />
                </div>
              </div>

              <div className="crew-login-actions">
                <button
                  type="button"
                  className="crew-login-cancel"
                  onClick={closeCrewLoginModal}
                  disabled={crewLoginSubmitting}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="crew-login-submit"
                  disabled={crewLoginSubmitting}
                  style={{
                    background: `linear-gradient(135deg, ${crewLoginContext.tier.accent}, ${crewLoginContext.tier.accent}cc)`
                  }}
                >
                  {crewLoginSubmitting ? (
                    <span className="crew-login-spinner" />
                  ) : (
                    <>
                      <LogIn className="h-4 w-4" />
                      <span>SIGN IN</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}

      {/* Crew login validation error popup */}
      {crewLoginError && createPortal(
        <div
          className="crew-login-error-overlay"
          onClick={(e) => {
            if (e.target === e.currentTarget) setCrewLoginError(null);
          }}
        >
          <div className="crew-login-error-card" role="alertdialog" aria-modal="true">
            <div className="crew-login-error-icon-wrap">
              <AlertTriangle className="h-7 w-7" />
            </div>
            <h3 className="crew-login-error-title">{crewLoginError.title}</h3>
            <p className="crew-login-error-message">{crewLoginError.message}</p>
            <button
              type="button"
              className="crew-login-error-btn"
              onClick={() => setCrewLoginError(null)}
            >
              OK
            </button>
          </div>
        </div>,
        document.body
      )}
      </div>
    </div>
  );
};

export default DailyCrewList;
