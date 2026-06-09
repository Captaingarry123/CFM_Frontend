import React, { useState, useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Save, Lock, Calendar, Users, ClipboardList, Unlock, Clock, List, CheckCircle, Plus, X, Ship, MapPin, UserPlus, ChevronRight, History, FileText, LogIn, ChevronDown, Crown, Anchor, Shield, Wrench, User2, UserCheck } from 'lucide-react';
import { CREW_TIERS } from '../../constants/crewRanks';
import { validateContractLogin } from '../../utils/contractAuth';
import './DailyCrewList.css';

const TIER_ICONS = { Crown, Shield, Anchor, Wrench };

const DailyCrewList = () => {
  const { user } = useAuth();
  const navigate = useNavigate();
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
  const [liveLocation, setLiveLocation] = useState(null); // { latitude, longitude, accuracy, place }
  const [mapTarget, setMapTarget] = useState(null); // { latitude, longitude, accuracy?, place?, label?, subLabel? }
  const [activeSessions, setActiveSessions] = useState([]); // other vessel users currently online
  const lastGeocodeRef = useRef({ at: 0, lat: null, lng: null });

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

  const handleRankLogin = (tier, rank) => {
    setCrewLoginContext({ tier, rank });
    setCrewLoginForm({ userId: '' });
    setShowLoginDropdown(false);
    setExpandedTier(null);
  };

  const closeCrewLoginModal = () => {
    if (crewLoginSubmitting) return;
    setCrewLoginContext(null);
    setCrewLoginForm({ userId: '' });
  };

  const handleCrewLoginSubmit = async (e) => {
    e?.preventDefault?.();
    if (crewLoginSubmitting) return;
    const userId = crewLoginForm.userId.trim();
    if (!userId) {
      toast.error('Please enter your Contract ID');
      return;
    }
    try {
      setCrewLoginSubmitting(true);
      console.log('[CREW LOGIN] Attempting login', { enteredContractId: userId });

      const result = await validateContractLogin({ userId });

      if (!result.ok) {
        console.warn('[CREW LOGIN] Failed:', result);
        toast.error(result.reason || 'Invalid credentials');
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

  // Track live vessel location while the vessel user is logged in.
  // Watcher is torn down (and card hidden) the moment `user` becomes null,
  // which happens on logout.
  useEffect(() => {
    if (!user) {
      setLiveLocation(null);
      setMapTarget(null);
      setActiveSessions([]);
      return undefined;
    }
    if (typeof navigator === 'undefined' || !navigator.geolocation) {
      return undefined;
    }

    let cancelled = false;

    const reverseGeocodeIfNeeded = async (lat, lng) => {
      const now = Date.now();
      const last = lastGeocodeRef.current;
      const movedFar =
        last.lat == null ||
        Math.abs(last.lat - lat) > 0.01 ||
        Math.abs(last.lng - lng) > 0.01;
      const stale = now - last.at > 60_000;
      if (!movedFar && !stale) return;
      try {
        const controller = new AbortController();
        const timer = setTimeout(() => controller.abort(), 4000);
        const res = await fetch(
          `https://nominatim.openstreetmap.org/reverse?format=json&lat=${lat}&lon=${lng}&zoom=12&addressdetails=1`,
          { signal: controller.signal, headers: { 'Accept-Language': 'en' } }
        );
        clearTimeout(timer);
        if (!res.ok || cancelled) return;
        const data = await res.json();
        const a = data.address || {};
        const place =
          [
            a.city || a.town || a.village || a.hamlet || a.suburb,
            a.state,
            a.country
          ]
            .filter(Boolean)
            .join(', ') ||
          data.display_name ||
          null;
        lastGeocodeRef.current = { at: now, lat, lng };
        if (!cancelled) {
          setLiveLocation((prev) => (prev ? { ...prev, place } : prev));
        }
      } catch {
        /* network/timeout/abort - keep showing coords */
      }
    };

    const watchId = navigator.geolocation.watchPosition(
      (position) => {
        const { latitude, longitude, accuracy } = position.coords || {};
        if (!Number.isFinite(latitude) || !Number.isFinite(longitude)) return;
        setLiveLocation((prev) => ({
          latitude,
          longitude,
          accuracy: accuracy ?? null,
          place: prev?.place || null
        }));
        reverseGeocodeIfNeeded(latitude, longitude);
      },
      (err) => {
        console.warn('[VESSEL LIVE LOCATION] watchPosition error:', err);
      },
      { enableHighAccuracy: true, maximumAge: 10_000, timeout: 30_000 }
    );

    return () => {
      cancelled = true;
      navigator.geolocation.clearWatch(watchId);
    };
  }, [user]);

  // Poll for other currently-logged-in vessel users so we can show their live
  // locations side-by-side with our own. The backend returns sessions whose
  // location was updated in the last ~10 minutes, so logged-out users
  // disappear naturally.
  useEffect(() => {
    if (!user) {
      setActiveSessions([]);
      return undefined;
    }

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
    const id = setInterval(load, 30_000);
    return () => {
      cancelled = true;
      clearInterval(id);
    };
  }, [user]);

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
    <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-900">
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
                      onClick={() => {
                        const tz = prompt('Enter country or port name for timezone (e.g., Dubai, Singapore, India):');
                        if (tz && tz.trim()) {
                          setManualTimezone(tz.trim());
                        }
                      }}
                      className="text-[10px] text-sky-400 hover:text-sky-300 underline font-bold"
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
            <div className="mb-6">
              <div className="flex items-center justify-between mb-3 px-1 flex-wrap gap-2">
                <div>
                  <h3 className="text-sm font-black text-white uppercase tracking-wider">
                    Live Locations
                  </h3>
                  <p className="text-xs text-slate-400 font-medium">
                    {activeSessions.length === 0
                      ? 'Sharing your live position. Other vessels will appear here when they log in.'
                      : `${activeSessions.length} other ${activeSessions.length === 1 ? 'vessel is' : 'vessels are'} sharing live location right now`}
                  </p>
                </div>
                <span className="flex items-center gap-2 text-xs font-bold text-emerald-400">
                  <span className="relative inline-flex h-2.5 w-2.5">
                    <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 animate-ping"></span>
                    <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-500"></span>
                  </span>
                  LIVE
                </span>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3">
                {/* Own live location card - styled as the "You" card */}
                {liveLocation && (
                  <button
                    type="button"
                    onClick={() =>
                      setMapTarget({
                        latitude: liveLocation.latitude,
                        longitude: liveLocation.longitude,
                        accuracy: liveLocation.accuracy,
                        place: liveLocation.place,
                        label: vesselInfo?.name || user?.vessel?.name || user?.fullName || 'This Vessel',
                        subLabel: 'Your live position'
                      })
                    }
                    className="bg-gradient-to-br from-emerald-50 to-white border-2 border-emerald-200 hover:border-emerald-400 hover:shadow-md rounded-2xl p-4 text-left transition-all flex items-start gap-3 group"
                    title="Click to view on map"
                  >
                    <span className="relative inline-flex h-9 w-9 items-center justify-center bg-emerald-100 group-hover:bg-emerald-200 rounded-xl shrink-0 transition-colors">
                      <span className="absolute inline-flex h-full w-full rounded-xl bg-emerald-400/30 animate-ping"></span>
                      <MapPin className="relative h-5 w-5 text-emerald-600" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm font-bold text-slate-900 truncate">
                          {vesselInfo?.name || user?.vessel?.name || 'Your Vessel'}
                        </span>
                        <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">
                          You
                        </span>
                      </div>
                      <p
                        className="text-xs text-slate-700 font-semibold truncate"
                        title={liveLocation.place || ''}
                      >
                        {liveLocation.place ||
                          `${liveLocation.latitude.toFixed(4)}, ${liveLocation.longitude.toFixed(4)}`}
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono mt-1 truncate">
                        {Number(liveLocation.latitude).toFixed(4)},{' '}
                        {Number(liveLocation.longitude).toFixed(4)}
                      </p>
                      {liveLocation.accuracy != null && (
                        <p className="text-[10px] text-slate-400 mt-0.5">
                          Accuracy ~{Math.round(liveLocation.accuracy)}m · Tap for map
                        </p>
                      )}
                    </div>
                  </button>
                )}

                {/* Other active vessels */}
                {activeSessions.map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() =>
                      setMapTarget({
                        latitude: s.location.latitude,
                        longitude: s.location.longitude,
                        accuracy: null,
                        place: null,
                        label: s.vessel?.name || s.fullName || 'Vessel',
                        subLabel: `${s.fullName || ''}${s.role ? ` · ${s.role}` : ''}`.trim()
                      })
                    }
                    className="bg-white border border-slate-200 hover:border-emerald-300 hover:shadow-md rounded-2xl p-4 text-left transition-all flex items-start gap-3 group"
                  >
                    <div className="p-2 bg-emerald-50 group-hover:bg-emerald-100 rounded-xl text-emerald-600 shrink-0 transition-colors">
                      <Ship className="h-5 w-5" />
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex items-center gap-2 mb-0.5">
                        <span className="text-sm font-bold text-slate-900 truncate">
                          {s.vessel?.name || 'Unknown vessel'}
                        </span>
                        <span className="text-[9px] font-bold text-emerald-700 bg-emerald-100 px-1.5 py-0.5 rounded uppercase tracking-wider shrink-0">
                          Live
                        </span>
                      </div>
                      <p className="text-xs text-slate-600 font-medium truncate">
                        {s.fullName || 'Crew'}
                        {s.role ? ` · ${s.role}` : ''}
                      </p>
                      <p className="text-[11px] text-slate-500 font-mono mt-1 truncate">
                        {Number(s.location.latitude).toFixed(4)},{' '}
                        {Number(s.location.longitude).toFixed(4)}
                      </p>
                      <p className="text-[10px] text-slate-400 mt-0.5">
                        Updated {formatRelativeTime(s.location.lastUpdated)}
                      </p>
                    </div>
                    <MapPin className="h-4 w-4 text-slate-400 group-hover:text-emerald-500 shrink-0 mt-1 transition-colors" />
                  </button>
                ))}
              </div>
            </div>
          )}

          {loading && crewList.length === 0 ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-slate-300">Loading crew list...</p>
            </div>
          ) : (
            /* ============================================
               Maritime Hero Scene — SVG ocean illustration
               with ship silhouette, moon, stars, and animated
               waves. Pure CSS/SVG, no external images.
               ============================================ */
            <div className="relative overflow-hidden rounded-3xl border border-white/10 mt-2 vessel-hero">
              <svg
                className="absolute inset-0 w-full h-full"
                viewBox="0 0 1200 360"
                preserveAspectRatio="xMidYMid slice"
                xmlns="http://www.w3.org/2000/svg"
                aria-hidden="true"
              >
                <defs>
                  <linearGradient id="skyGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0b1326" />
                    <stop offset="55%" stopColor="#0f2547" />
                    <stop offset="100%" stopColor="#0a1a36" />
                  </linearGradient>
                  <radialGradient id="moonGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="rgba(186,230,253,0.45)" />
                    <stop offset="60%" stopColor="rgba(186,230,253,0.08)" />
                    <stop offset="100%" stopColor="rgba(186,230,253,0)" />
                  </radialGradient>
                  <linearGradient id="oceanGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0c2c54" />
                    <stop offset="100%" stopColor="#061a36" />
                  </linearGradient>
                  <linearGradient id="moonShine" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="rgba(186,230,253,0.55)" />
                    <stop offset="100%" stopColor="rgba(186,230,253,0)" />
                  </linearGradient>
                </defs>

                {/* Sky */}
                <rect width="1200" height="240" fill="url(#skyGrad)" />

                {/* Stars (subtle twinkles) */}
                <g className="vessel-hero-stars" fill="#e2e8f0">
                  <circle cx="80" cy="40" r="1.2" opacity="0.7" />
                  <circle cx="180" cy="80" r="0.9" opacity="0.55" />
                  <circle cx="260" cy="30" r="1" opacity="0.8" />
                  <circle cx="360" cy="70" r="0.7" opacity="0.5" />
                  <circle cx="500" cy="55" r="1.1" opacity="0.75" />
                  <circle cx="620" cy="35" r="0.8" opacity="0.55" />
                  <circle cx="760" cy="90" r="1" opacity="0.7" />
                  <circle cx="880" cy="50" r="0.9" opacity="0.6" />
                  <circle cx="980" cy="100" r="1.2" opacity="0.8" />
                  <circle cx="1080" cy="40" r="0.8" opacity="0.55" />
                  <circle cx="1150" cy="75" r="1" opacity="0.7" />
                  <circle cx="420" cy="110" r="0.7" opacity="0.45" />
                  <circle cx="700" cy="120" r="0.7" opacity="0.45" />
                </g>

                {/* Moon glow */}
                <circle cx="950" cy="90" r="80" fill="url(#moonGlow)" />
                <circle cx="950" cy="90" r="26" fill="#e0f2fe" opacity="0.95" />
                <circle cx="942" cy="84" r="22" fill="#0f2547" opacity="0.55" />

                {/* Distant clouds */}
                <g fill="#1e3a64" opacity="0.45">
                  <ellipse cx="150" cy="160" rx="120" ry="10" />
                  <ellipse cx="450" cy="180" rx="160" ry="8" />
                  <ellipse cx="820" cy="170" rx="140" ry="9" />
                </g>

                {/* Distant ship silhouette */}
                <g transform="translate(170,180)" opacity="0.55">
                  <rect x="-30" y="-4" width="60" height="6" fill="#1e3a64" />
                  <polygon points="-30,2 30,2 22,8 -22,8" fill="#1e3a64" />
                  <rect x="-3" y="-22" width="2" height="20" fill="#1e3a64" />
                  <rect x="6" y="-16" width="2" height="14" fill="#1e3a64" />
                </g>

                {/* Ocean */}
                <rect y="220" width="1200" height="140" fill="url(#oceanGrad)" />

                {/* Moon reflection on water */}
                <path
                  d="M935 230 Q950 260 965 230 Z"
                  fill="url(#moonShine)"
                  opacity="0.7"
                />
                <ellipse cx="950" cy="252" rx="30" ry="3" fill="#bae6fd" opacity="0.18" />
                <ellipse cx="950" cy="262" rx="20" ry="2" fill="#bae6fd" opacity="0.12" />

                {/* Animated wave lines */}
                <g className="vessel-hero-wave-1" fill="none" stroke="#38bdf8" strokeOpacity="0.22" strokeWidth="1.5">
                  <path d="M-100 270 Q 50 260 200 270 T 500 270 T 800 270 T 1100 270 T 1400 270" />
                </g>
                <g className="vessel-hero-wave-2" fill="none" stroke="#0ea5e9" strokeOpacity="0.18" strokeWidth="1.2">
                  <path d="M-100 295 Q 100 285 280 295 T 600 295 T 900 295 T 1200 295 T 1500 295" />
                </g>
                <g className="vessel-hero-wave-3" fill="none" stroke="#7dd3fc" strokeOpacity="0.14" strokeWidth="1">
                  <path d="M-100 320 Q 80 312 240 320 T 540 320 T 840 320 T 1140 320 T 1440 320" />
                </g>

                {/* Hero ship — bigger, foreground */}
                <g className="vessel-hero-ship" transform="translate(560,240)">
                  {/* Hull */}
                  <path
                    d="M-110 0 L110 0 L92 26 L-92 26 Z"
                    fill="#0f172a"
                    stroke="#38bdf8"
                    strokeOpacity="0.55"
                    strokeWidth="1.2"
                  />
                  {/* Hull windows */}
                  <circle cx="-70" cy="13" r="2.2" fill="#fde68a" opacity="0.85" />
                  <circle cx="-50" cy="13" r="2.2" fill="#fde68a" opacity="0.85" />
                  <circle cx="-30" cy="13" r="2.2" fill="#fde68a" opacity="0.85" />
                  <circle cx="-10" cy="13" r="2.2" fill="#fde68a" opacity="0.85" />
                  <circle cx="10" cy="13" r="2.2" fill="#fde68a" opacity="0.85" />
                  <circle cx="30" cy="13" r="2.2" fill="#fde68a" opacity="0.85" />
                  <circle cx="50" cy="13" r="2.2" fill="#fde68a" opacity="0.85" />
                  <circle cx="70" cy="13" r="2.2" fill="#fde68a" opacity="0.85" />
                  {/* Superstructure */}
                  <rect x="-50" y="-32" width="80" height="32" fill="#1e293b" stroke="#38bdf8" strokeOpacity="0.45" />
                  <rect x="-44" y="-26" width="14" height="10" fill="#fde68a" opacity="0.9" />
                  <rect x="-22" y="-26" width="14" height="10" fill="#fde68a" opacity="0.9" />
                  <rect x="0" y="-26" width="14" height="10" fill="#fde68a" opacity="0.9" />
                  <rect x="18" y="-26" width="14" height="10" fill="#fde68a" opacity="0.9" />
                  {/* Bridge */}
                  <rect x="-22" y="-50" width="34" height="18" fill="#334155" stroke="#38bdf8" strokeOpacity="0.45" />
                  <rect x="-18" y="-46" width="26" height="6" fill="#fde68a" opacity="0.95" />
                  {/* Funnel */}
                  <rect x="32" y="-44" width="14" height="14" fill="#0ea5e9" />
                  <rect x="32" y="-44" width="14" height="3" fill="#f8fafc" />
                  {/* Mast */}
                  <line x1="-5" y1="-50" x2="-5" y2="-82" stroke="#94a3b8" strokeWidth="1.2" />
                  <line x1="-15" y1="-72" x2="5" y2="-72" stroke="#94a3b8" strokeWidth="1" />
                  <circle cx="-5" cy="-82" r="2" fill="#fde68a" opacity="0.9" />
                </g>

                {/* Ship reflection */}
                <g transform="translate(560,266)" opacity="0.25">
                  <path d="M-100 0 L100 0 L80 14 L-80 14 Z" fill="#38bdf8" />
                  <rect x="-44" y="-16" width="74" height="16" fill="#38bdf8" />
                </g>
              </svg>

              {/* Content overlay */}
              <div className="relative z-10 px-6 sm:px-10 py-7 sm:py-9 flex flex-col sm:flex-row items-start sm:items-end justify-between gap-5 min-h-[300px] sm:min-h-[340px]">
                <div className="max-w-xl">
                  <div className="inline-flex items-center gap-2 px-3 py-1 bg-sky-500/15 border border-sky-400/30 rounded-full mb-3">
                    <Anchor className="h-3 w-3 text-sky-300" />
                    <span className="text-[10px] font-black text-sky-200 uppercase tracking-[0.2em]">
                      Vessel Portal · {formType}
                    </span>
                  </div>
                  <h2 className="text-2xl sm:text-3xl font-black text-white tracking-tight leading-tight drop-shadow">
                    {vesselInfo.name || user?.vessel?.name || 'MV Crewdex Voyager'}
                  </h2>
                  <p className="text-sm text-slate-300 font-medium mt-1.5 max-w-md drop-shadow">
                    Sailing through {new Date(selectedDate).toLocaleDateString('en-GB', {
                      weekday: 'long',
                      day: '2-digit',
                      month: 'long',
                      year: 'numeric'
                    })}
                    {vesselInfo.portOfArrivalDeparture ? ` · ${vesselInfo.portOfArrivalDeparture}` : ''}
                  </p>
                </div>

                {/* Right-side compass / status badge */}
                <div className="hidden sm:flex flex-col items-end gap-2.5">
                  <div className="relative">
                    <div className="absolute inset-0 bg-sky-400/20 blur-2xl rounded-full" />
                    <svg
                      className="relative vessel-hero-compass"
                      width="92"
                      height="92"
                      viewBox="0 0 100 100"
                      xmlns="http://www.w3.org/2000/svg"
                      aria-hidden="true"
                    >
                      <circle cx="50" cy="50" r="46" fill="#0f172a" stroke="#38bdf8" strokeOpacity="0.5" strokeWidth="1.5" />
                      <circle cx="50" cy="50" r="36" fill="none" stroke="#38bdf8" strokeOpacity="0.2" strokeWidth="0.8" />
                      <g stroke="#94a3b8" strokeWidth="0.8">
                        <line x1="50" y1="8" x2="50" y2="16" />
                        <line x1="50" y1="84" x2="50" y2="92" />
                        <line x1="8" y1="50" x2="16" y2="50" />
                        <line x1="84" y1="50" x2="92" y2="50" />
                      </g>
                      <text x="50" y="22" textAnchor="middle" fill="#e2e8f0" fontSize="9" fontWeight="900">N</text>
                      <text x="50" y="84" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="700">S</text>
                      <text x="14" y="53" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="700">W</text>
                      <text x="86" y="53" textAnchor="middle" fill="#94a3b8" fontSize="8" fontWeight="700">E</text>
                      <g className="vessel-hero-needle">
                        <polygon points="50,18 46,52 50,48 54,52" fill="#ef4444" />
                        <polygon points="50,82 46,48 50,52 54,48" fill="#e2e8f0" />
                        <circle cx="50" cy="50" r="3" fill="#0f172a" stroke="#38bdf8" strokeWidth="1" />
                      </g>
                    </svg>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-1 bg-white/5 border border-white/10 rounded-full backdrop-blur">
                    {isLocked ? (
                      <>
                        <Lock className="h-3 w-3 text-rose-300" />
                        <span className="text-[10px] font-black text-rose-200 uppercase tracking-wider">Locked</span>
                      </>
                    ) : masterSignOff?.signed ? (
                      <>
                        <CheckCircle className="h-3 w-3 text-emerald-300" />
                        <span className="text-[10px] font-black text-emerald-200 uppercase tracking-wider">Signed</span>
                      </>
                    ) : (
                      <>
                        <span className="relative inline-flex h-2 w-2">
                          <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400/60 animate-ping"></span>
                          <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400"></span>
                        </span>
                        <span className="text-[10px] font-black text-emerald-200 uppercase tracking-wider">Underway</span>
                      </>
                    )}
                  </div>
                </div>
              </div>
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


      {/* Live Location Map Modal (works for self + any other active vessel) */}
      {mapTarget && user && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm flex items-center justify-center z-[100] p-4">
          <div className="bg-white rounded-[2rem] shadow-2xl max-w-3xl w-full max-h-[85vh] overflow-hidden border border-white/20 flex flex-col animate-in fade-in zoom-in duration-300">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
              <div className="flex items-center gap-3 min-w-0">
                <div className="p-2.5 bg-emerald-600 rounded-2xl shadow-lg shadow-emerald-600/20 shrink-0">
                  <MapPin className="h-5 w-5 text-white" />
                </div>
                <div className="min-w-0">
                  <h2 className="text-xl font-black text-slate-900 truncate">
                    {mapTarget.label || 'Live Vessel Location'}
                  </h2>
                  <p className="text-xs text-slate-500 font-medium truncate">
                    {mapTarget.subLabel ? `${mapTarget.subLabel} · ` : ''}
                    {mapTarget.place ||
                      `${Number(mapTarget.latitude).toFixed(5)}, ${Number(mapTarget.longitude).toFixed(5)}`}
                    {mapTarget.accuracy != null && ` · Accuracy ~${Math.round(mapTarget.accuracy)}m`}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setMapTarget(null)}
                className="p-2.5 bg-white border border-slate-200 text-slate-400 hover:text-rose-600 hover:border-rose-100 hover:bg-rose-50 rounded-xl transition-all shadow-sm shrink-0"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="relative flex-1 min-h-[420px] bg-slate-100 overflow-hidden">
              {(() => {
                const lat = Number(mapTarget.latitude);
                const lng = Number(mapTarget.longitude);
                const delta = 0.02;
                const bbox = `${lng - delta},${lat - delta},${lng + delta},${lat + delta}`;
                const src = `https://www.openstreetmap.org/export/embed.html?bbox=${bbox}&layer=mapnik&marker=${lat},${lng}`;
                return (
                  <iframe
                    title="Vessel Location Map"
                    className="w-full h-full min-h-[420px] border-0 block"
                    src={src}
                  />
                );
              })()}
              {/* Cover OpenStreetMap's built-in attribution / "Report a problem"
                  footer bar so the map looks clean inside our premium modal. */}
              <div
                className="pointer-events-none absolute left-0 right-0 bottom-0 bg-slate-100"
                style={{ height: '22px' }}
                aria-hidden="true"
              />
            </div>
            <div className="p-4 border-t border-slate-100 bg-slate-50/50 flex justify-between items-center text-xs text-slate-500">
              <span className="font-medium">Map updates as the vessel moves.</span>
              <a
                href={`https://www.openstreetmap.org/?mlat=${mapTarget.latitude}&mlon=${mapTarget.longitude}#map=14/${mapTarget.latitude}/${mapTarget.longitude}`}
                target="_blank"
                rel="noreferrer"
                className="text-sky-600 hover:text-sky-700 font-bold"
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
          className="login-dropdown-panel"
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
                <img src="/Crewdex.png?v=1" alt="Crewdex" />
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
      </div>
    </div>
  );
};

export default DailyCrewList;
