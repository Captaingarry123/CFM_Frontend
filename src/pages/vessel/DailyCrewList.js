import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Save, Lock, Calendar, Users, ClipboardList, Unlock, Clock, List, CheckCircle, Plus, X, Ship, MapPin, UserPlus, ChevronRight, History, FileText } from 'lucide-react';
import './DailyCrewList.css';

const DailyCrewList = () => {
  const { user } = useAuth();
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
    <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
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
            </div>
          </div>
        </div>

          {loading && crewList.length === 0 ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading crew list...</p>
            </div>
          ) : (
            <>
              {/* Form Type Selector */}
              <div className="mb-8 flex items-center gap-2 p-1 bg-slate-100 w-fit rounded-xl">
                <button 
                  onClick={() => setFormType('Arrival')}
                  disabled={isLocked}
                  className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${formType === 'Arrival' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  ARRIVAL
                </button>
                <button 
                  onClick={() => setFormType('Departure')}
                  disabled={isLocked}
                  className={`px-6 py-2 rounded-lg font-bold text-sm transition-all ${formType === 'Departure' ? 'bg-white text-blue-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
                >
                  DEPARTURE
                </button>
              </div>

              {/* Vessel Information Section */}
              <div className="vessel-info-section">
                <div className="flex items-center gap-2 mb-6 border-b border-slate-100 pb-4">
                  <Ship className="h-5 w-5 text-blue-600" />
                  <h2 className="text-lg font-bold text-slate-900">Vessel and Voyage Information</h2>
                </div>
                <div className="vessel-info-grid">
                  <div className="info-input-group">
                    <label>1.1 Name of ship</label>
                    <input
                      type="text"
                      value={vesselInfo.name}
                      onChange={(e) => handleVesselInfoChange('name', e.target.value)}
                      disabled={isLocked}
                      className="premium-input"
                      placeholder="Enter vessel name"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>1.2 IMO number</label>
                    <input
                      type="text"
                      value={vesselInfo.imoNumber}
                      onChange={(e) => handleVesselInfoChange('imoNumber', e.target.value)}
                      disabled={isLocked}
                      className="premium-input"
                      placeholder="IMO Number"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>1.3 Call sign</label>
                    <input
                      type="text"
                      value={vesselInfo.callSign}
                      onChange={(e) => handleVesselInfoChange('callSign', e.target.value)}
                      disabled={isLocked}
                      className="premium-input"
                      placeholder="Call Sign"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>1.4 Voyage number</label>
                    <input
                      type="text"
                      value={vesselInfo.voyageNumber}
                      onChange={(e) => handleVesselInfoChange('voyageNumber', e.target.value)}
                      disabled={isLocked}
                      className="premium-input"
                      placeholder="Voyage Number"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>2. Port of arrival/departure</label>
                    <div className="relative">
                      <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                      <input
                        type="text"
                        value={vesselInfo.portOfArrivalDeparture}
                        onChange={(e) => handleVesselInfoChange('portOfArrivalDeparture', e.target.value)}
                        disabled={isLocked}
                        className="premium-input pl-10"
                        placeholder="Port Name"
                      />
                    </div>
                  </div>
                  <div className="info-input-group">
                    <label>3. Date of arrival/departure</label>
                    <input
                      type="date"
                      value={vesselInfo.dateOfArrivalDeparture || selectedDate}
                      onChange={(e) => handleVesselInfoChange('dateOfArrivalDeparture', e.target.value)}
                      disabled={isLocked}
                      className="premium-input"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>4. Flag State of ship</label>
                    <input
                      type="text"
                      value={vesselInfo.flagState}
                      onChange={(e) => handleVesselInfoChange('flagState', e.target.value)}
                      disabled={isLocked}
                      className="premium-input"
                      placeholder="Flag State"
                    />
                  </div>
                  <div className="info-input-group">
                    <label>5. Last port of call</label>
                    <input
                      type="text"
                      value={vesselInfo.lastPortOfCall}
                      onChange={(e) => handleVesselInfoChange('lastPortOfCall', e.target.value)}
                      disabled={isLocked}
                      className="premium-input"
                      placeholder="Last Port"
                    />
                  </div>
                </div>
              </div>

              {/* Crew Member Details Table */}
              <div className="premium-table-container">
                <div className="flex items-center justify-between p-6 bg-slate-50 border-b border-slate-100">
                  <div className="flex items-center gap-3">
                    <Users className="h-5 w-5 text-blue-600" />
                    <h3 className="text-lg font-bold text-slate-900">Crew Member List</h3>
                  </div>
                  <div className="flex items-center gap-3">
                    {!isLocked && (
                      <button
                        onClick={() => {
                          setNewCrewMember({
                            // Vessel and Voyage Information - pre-populate from vesselInfo
                            vesselName: vesselInfo.name || '',
                            imoNumber: vesselInfo.imoNumber || '',
                            callSign: vesselInfo.callSign || '',
                            voyageNumber: vesselInfo.voyageNumber || '',
                            portOfArrivalDeparture: vesselInfo.portOfArrivalDeparture || '',
                            dateOfArrivalDeparture: vesselInfo.dateOfArrivalDeparture || selectedDate,
                            flagState: vesselInfo.flagState || '',
                            lastPortOfCall: vesselInfo.lastPortOfCall || '',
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
                          setShowAddCrewModal(true);
                        }}
                        className="btn-premium-add px-6 py-2.5 rounded-xl font-bold text-sm flex items-center gap-2 transition-all"
                      >
                        <Plus className="h-4 w-4" />
                        ADD PASSENGER
                      </button>
                    )}
                  </div>
                </div>
                <div className="overflow-x-auto overflow-y-auto crew-list-table-wrap" style={{ maxHeight: '600px' }}>
                  <table className="min-w-full divide-y divide-slate-100 crew-list-table" style={{ minWidth: '2400px' }}>
                    <thead className="premium-table-header sticky top-0 z-10">
                      <tr>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '80px' }}>6. No.</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '150px' }}>7. Family name</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '150px' }}>8. Given names</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '150px' }}>9. Rank or rating</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '150px' }}>10. Nationality</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '160px' }}>11. Date of birth</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '160px' }}>12. Place of birth</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '120px' }}>13. Gender</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '200px' }}>14. Identity Document</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '200px' }}>15. Document Number</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '150px' }}>16. Issuing State</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '160px' }}>17. Expiry date</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '160px' }}>Onboard Status</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '160px' }}>Signing On Date</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '160px' }}>Signing Off Date</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '140px' }}>Working Hours</th>
                        <th className="px-6 py-4 text-left border-r border-slate-100" style={{ minWidth: '200px' }}>Remarks</th>
                        {!isLocked && (
                          <th className="px-6 py-4 text-center" style={{ minWidth: '80px' }}>Action</th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100 bg-white">
                      {crewList.map((item, index) => (
                        <tr key={index} className="premium-table-row group">
                          <td className="px-6 py-4 border-r border-slate-50 text-center font-bold text-slate-500 text-sm">
                            {item.sequenceNumber || index + 1}
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="text"
                              value={item.familyName || ''}
                              onChange={(e) => handleUpdateCrew(index, 'familyName', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                              placeholder="Family Name"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="text"
                              value={item.givenNames || ''}
                              onChange={(e) => handleUpdateCrew(index, 'givenNames', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                              placeholder="Given Names"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="text"
                              value={item.rankOrRating || ''}
                              onChange={(e) => handleUpdateCrew(index, 'rankOrRating', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                              placeholder="Rank/Rating"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="text"
                              value={item.nationality || ''}
                              onChange={(e) => handleUpdateCrew(index, 'nationality', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                              placeholder="Nationality"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="date"
                              value={formatDate(item.dateOfBirth)}
                              onChange={(e) => handleUpdateCrew(index, 'dateOfBirth', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="text"
                              value={item.placeOfBirth || ''}
                              onChange={(e) => handleUpdateCrew(index, 'placeOfBirth', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                              placeholder="Place of Birth"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <select
                              value={item.gender || ''}
                              onChange={(e) => handleUpdateCrew(index, 'gender', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                            >
                              <option value="">Select</option>
                              <option value="Male">Male</option>
                              <option value="Female">Female</option>
                              <option value="Other">Other</option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="text"
                              value={item.identityDocument?.nature || ''}
                              onChange={(e) => handleUpdateCrew(index, 'identityDocument.nature', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                              placeholder="Passport/Seaman Book"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="text"
                              value={item.identityDocument?.number || ''}
                              onChange={(e) => handleUpdateCrew(index, 'identityDocument.number', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                              placeholder="Doc Number"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="text"
                              value={item.identityDocument?.issuingState || ''}
                              onChange={(e) => handleUpdateCrew(index, 'identityDocument.issuingState', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                              placeholder="Issuing State"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="date"
                              value={formatDate(item.identityDocument?.expiryDate)}
                              onChange={(e) => handleUpdateCrew(index, 'identityDocument.expiryDate', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <select
                              value={item.onboardStatus || 'Onboard'}
                              onChange={(e) => handleUpdateCrew(index, 'onboardStatus', e.target.value)}
                              disabled={isLocked}
                              className={`premium-input font-bold ${
                                item.onboardStatus === 'Signing Off' ? 'text-rose-600 bg-rose-50' : 
                                item.onboardStatus === 'Signing On' ? 'text-emerald-600 bg-emerald-50' : 'text-blue-600 bg-blue-50'
                              }`}
                            >
                              <option value="Onboard">Onboard</option>
                              <option value="On Leave">On Leave</option>
                              <option value="Signing Off">Signing Off</option>
                              <option value="Signing On">Signing On</option>
                            </select>
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            {(item.onboardStatus === 'Signing On' || item.signingOnDate) ? (
                              <input
                                type="date"
                                value={formatDate(item.signingOnDate) || ''}
                                onChange={(e) => handleUpdateCrew(index, 'signingOnDate', e.target.value)}
                                disabled={isLocked}
                                className="premium-input"
                              />
                            ) : (
                              <div className="text-center py-2"><span className="tz-badge bg-slate-100 text-slate-400">N/A</span></div>
                            )}
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            {(item.onboardStatus === 'Signing Off' || item.signingOffDate) ? (
                              <input
                                type="date"
                                value={formatDate(item.signingOffDate) || ''}
                                onChange={(e) => handleUpdateCrew(index, 'signingOffDate', e.target.value)}
                                disabled={isLocked}
                                className="premium-input"
                              />
                            ) : (
                              <div className="text-center py-2"><span className="tz-badge bg-slate-100 text-slate-400">N/A</span></div>
                            )}
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="number"
                              min="0"
                              max="24"
                              value={item.workingHours || 0}
                              onChange={(e) => handleUpdateCrew(index, 'workingHours', parseInt(e.target.value) || 0)}
                              disabled={isLocked}
                              className="premium-input"
                            />
                          </td>
                          <td className="px-4 py-2 border-r border-slate-50">
                            <input
                              type="text"
                              value={item.remarks || ''}
                              onChange={(e) => handleUpdateCrew(index, 'remarks', e.target.value)}
                              disabled={isLocked}
                              className="premium-input"
                              placeholder="Remarks"
                            />
                          </td>
                          {!isLocked && (
                            <td className="px-4 py-2 text-center">
                              <button
                                onClick={() => handleRemoveCrewMember(index)}
                                className="p-2 text-slate-400 hover:text-rose-600 hover:bg-rose-50 rounded-lg transition-all"
                                title="Remove crew member"
                              >
                                <X className="h-5 w-5" />
                              </button>
                            </td>
                          )}
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>

              {crewList.length === 0 && (
                <div className="text-center py-12 text-gray-500">
                  <Users className="h-12 w-12 mx-auto mb-4 text-gray-400" />
                  <p>No crew members found for this date</p>
                </div>
              )}

              {/* Premium Signature Section */}
              <div className="vessel-info-section mb-12 border-l-4 border-blue-600">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-6">
                  <div>
                    <label className="block text-[10px] font-bold text-slate-400 uppercase tracking-widest mb-2">
                      18. Master / Authorized Officer Signature
                    </label>
                    <div className="flex items-center gap-3">
                      {masterSignOff.signed ? (
                        <div className="flex items-center gap-3 bg-emerald-50 text-emerald-700 px-4 py-2 rounded-xl border border-emerald-100">
                          <CheckCircle className="h-5 w-5" />
                          <div>
                            <p className="text-sm font-bold leading-none">Signed off by {masterSignOff.signedBy?.fullName || 'Master'}</p>
                            <p className="text-[10px] opacity-75 mt-1">{new Date(masterSignOff.signedAt).toLocaleString()}</p>
                          </div>
                        </div>
                      ) : (
                        <div className="flex items-center gap-3 bg-slate-50 text-slate-400 px-4 py-3 rounded-xl border border-slate-100 italic text-sm">
                          <Clock className="h-4 w-4" />
                          <span>Awaiting official signature and lock...</span>
                        </div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-4">
                    {!isLocked && (
                      <>
                        <button
                          onClick={handleSubmit}
                          disabled={loading}
                          className="btn-premium-save px-8 py-3 rounded-xl flex items-center gap-2 font-bold transition-all disabled:opacity-50"
                        >
                          <Save className="h-5 w-5" />
                          SAVE CHANGES
                        </button>
                        {!masterSignOff.signed && (
                          <button
                            onClick={handleSignOff}
                            disabled={loading}
                            className="bg-slate-900 hover:bg-black text-white px-8 py-3 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg hover:shadow-xl hover:-translate-y-0.5"
                          >
                            <Lock className="h-5 w-5" />
                            LOCK & SIGN
                          </button>
                        )}
                      </>
                    )}
                    {isLocked && (
                      <button
                        onClick={() => setShowUnlockModal(true)}
                        className="bg-amber-500 hover:bg-amber-600 text-white px-8 py-3 rounded-xl flex items-center gap-2 font-bold transition-all shadow-lg shadow-amber-500/20"
                      >
                        <Unlock className="h-5 w-5" />
                        REQUEST UNLOCK
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </>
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
      </div>
    </div>
  );
};

export default DailyCrewList;
