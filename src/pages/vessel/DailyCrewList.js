import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Save, Lock, Calendar, Users, ClipboardList, Unlock, Clock, List, CheckCircle, Plus, X } from 'lucide-react';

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
    <div className="p-8">
      <div className="max-w-7xl mx-auto">
        <div className="bg-white rounded-lg shadow-md p-6 mb-6">
          {/* Header */}
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-2xl font-bold text-gray-900 flex items-center">
                <ClipboardList className="h-6 w-6 mr-2" />
                DAILY CREW LIST 
              </h1>
              <p className="text-gray-600 mt-1">Daily crew list submission</p>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <Calendar className="h-5 w-5 text-gray-500" />
                <input
                  type="date"
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2"
                  disabled={isLocked}
                />
                <button
                  onClick={() => setShowSavedDates(!showSavedDates)}
                  className="flex items-center space-x-1 px-3 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 text-sm"
                  title="View saved dates"
                >
                  <List className="h-4 w-4" />
                  <span>Saved ({savedDates.length})</span>
                </button>
              </div>
              <div className="flex items-center space-x-2 bg-gray-50 px-4 py-2 rounded-lg border border-gray-200">
                <Clock className="h-5 w-5 text-gray-600" />
                <div className="flex flex-col">
                  <span className="text-sm font-semibold text-gray-900">
                    {formatDateTime(
                      currentTime, 
                      manualTimezone || vesselInfo.portOfArrivalDeparture || vesselInfo.flagState
                    )}
                  </span>
                  <span className="text-xs text-gray-500">
                    {manualTimezone
                      ? `Manual: ${manualTimezone} (${getTimezoneAbbr(manualTimezone)})`
                      : vesselInfo.portOfArrivalDeparture
                        ? `Port: ${vesselInfo.portOfArrivalDeparture} (${getTimezoneAbbr(vesselInfo.portOfArrivalDeparture)})`
                        : vesselInfo.flagState
                          ? `Flag: ${vesselInfo.flagState} (${getTimezoneAbbr(vesselInfo.flagState)})`
                          : `Local Time (${Intl.DateTimeFormat().resolvedOptions().timeZone})`
                    }
                  </span>
                  {!isLocked && (
                    <button
                      onClick={() => {
                        const tz = prompt('Enter country or port name for timezone (e.g., Dubai, Singapore, India):');
                        if (tz && tz.trim()) {
                          setManualTimezone(tz.trim());
                          toast.success(`Timezone set to ${tz.trim()}`);
                        }
                      }}
                      className="text-xs text-blue-600 hover:text-blue-800 mt-1 underline"
                      title="Click to manually set timezone"
                    >
                      Set Timezone
                    </button>
                  )}
                </div>
              </div>
              {isLocked && (
                <span className="flex items-center text-red-600">
                  <Lock className="h-5 w-5 mr-1" />
                  Locked
                </span>
              )}
            </div>
          </div>

          {loading && crewList.length === 0 ? (
            <div className="text-center py-12">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
              <p className="mt-4 text-gray-600">Loading crew list...</p>
            </div>
          ) : (
            <>
              {/* Form Type and Page Number */}
              <div className="mb-6 flex items-center space-x-6">
                <div className="flex items-center space-x-4">
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="formType"
                      value="Arrival"
                      checked={formType === 'Arrival'}
                      onChange={(e) => setFormType(e.target.value)}
                      disabled={isLocked}
                      className="w-4 h-4"
                    />
                    <span>Arrival</span>
                  </label>
                  <label className="flex items-center space-x-2">
                    <input
                      type="radio"
                      name="formType"
                      value="Departure"
                      checked={formType === 'Departure'}
                      onChange={(e) => setFormType(e.target.value)}
                      disabled={isLocked}
                      className="w-4 h-4"
                    />
                    <span>Departure</span>
                  </label>
                </div>
                {/* <div className="flex items-center space-x-2">
                  <label className="text-sm font-medium">Page Number:</label>
                  <input
                    type="number"
                    min="1"
                    value={pageNumber}
                    onChange={(e) => setPageNumber(parseInt(e.target.value))}
                    disabled={isLocked}
                    className="border border-gray-300 rounded-lg px-3 py-1 w-20"
                  />
                </div> */}
              </div>

              {/* Vessel Information Section */}
              <div className="mb-6 border border-gray-300 rounded-lg p-4">
                <h2 className="text-lg font-semibold mb-4">Vessel and Voyage Information</h2>
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      1.1 Name of ship
                    </label>
                    <input
                      type="text"
                      value={vesselInfo.name}
                      onChange={(e) => handleVesselInfoChange('name', e.target.value)}
                      disabled={isLocked}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      1.2 IMO number
                    </label>
                    <input
                      type="text"
                      value={vesselInfo.imoNumber}
                      onChange={(e) => handleVesselInfoChange('imoNumber', e.target.value)}
                      disabled={isLocked}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      1.3 Call sign
                    </label>
                    <input
                      type="text"
                      value={vesselInfo.callSign}
                      onChange={(e) => handleVesselInfoChange('callSign', e.target.value)}
                      disabled={isLocked}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      1.4 Voyage number
                    </label>
                    <input
                      type="text"
                      value={vesselInfo.voyageNumber}
                      onChange={(e) => handleVesselInfoChange('voyageNumber', e.target.value)}
                      disabled={isLocked}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      2. Port of arrival/departure
                    </label>
                    <input
                      type="text"
                      value={vesselInfo.portOfArrivalDeparture}
                      onChange={(e) => handleVesselInfoChange('portOfArrivalDeparture', e.target.value)}
                      disabled={isLocked}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      3. Date of arrival/departure
                    </label>
                    <input
                      type="date"
                      value={vesselInfo.dateOfArrivalDeparture || selectedDate}
                      onChange={(e) => handleVesselInfoChange('dateOfArrivalDeparture', e.target.value)}
                      disabled={isLocked}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      4. Flag State of ship
                    </label>
                    <input
                      type="text"
                      value={vesselInfo.flagState}
                      onChange={(e) => handleVesselInfoChange('flagState', e.target.value)}
                      disabled={isLocked}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      5. Last port of call
                    </label>
                    <input
                      type="text"
                      value={vesselInfo.lastPortOfCall}
                      onChange={(e) => handleVesselInfoChange('lastPortOfCall', e.target.value)}
                      disabled={isLocked}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                </div>
              </div>

              {/* Crew Member Details Table */}
              <div className="mb-6 border border-gray-300 rounded-lg overflow-hidden">
                <div className="flex items-center justify-between p-4 bg-gray-50 border-b">
                  <h3 className="text-lg font-semibold text-gray-900">Crew List</h3>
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
                      className="flex items-center space-x-2 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add Passenger</span>
                    </button>
                  )}
                </div>
                <div className="overflow-x-auto" style={{ maxHeight: '600px' }}>
                  <table className="min-w-full divide-y divide-gray-200" style={{ minWidth: '2160px' }}>
                    <thead className="bg-gray-50 sticky top-0 z-10">
                      <tr>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '60px' }}>
                          6. No.
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '120px' }}>
                          7. Family name
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '120px' }}>
                          8. Given names
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '120px' }}>
                          9. Rank or rating
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '120px' }}>
                          10. Nationality
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '140px' }}>
                          11. Date of birth
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '140px' }}>
                          12. Place of birth
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '100px' }}>
                          13. Gender
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '180px' }}>
                          14. Nature of identity document
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '180px' }}>
                          15. Number of identity document
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase border-r border-gray-300 whitespace-nowrap" style={{ minWidth: '130px' }}>
                          16. Issuing State
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap border-r border-gray-300" style={{ minWidth: '140px' }}>
                          17. Expiry date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap border-r border-gray-300" style={{ minWidth: '140px' }}>
                          Onboard Status
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap border-r border-gray-300" style={{ minWidth: '140px' }}>
                          Signing On Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap border-r border-gray-300" style={{ minWidth: '140px' }}>
                          Signing Off Date
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap border-r border-gray-300" style={{ minWidth: '120px' }}>
                          Working Hours
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap" style={{ minWidth: '180px' }}>
                          Remarks
                        </th>
                        {!isLocked && (
                          <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap" style={{ minWidth: '80px' }}>
                            Action
                          </th>
                        )}
                      </tr>
                    </thead>
                    <tbody className="bg-white divide-y divide-gray-200">
                      {crewList.map((item, index) => (
                        <tr key={index} className="hover:bg-gray-50">
                          <td className="px-4 py-3 whitespace-nowrap border-r border-gray-300 text-sm text-center font-medium">
                            {item.sequenceNumber || index + 1}
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="text"
                              value={item.familyName || ''}
                              onChange={(e) => handleUpdateCrew(index, 'familyName', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '100px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="text"
                              value={item.givenNames || ''}
                              onChange={(e) => handleUpdateCrew(index, 'givenNames', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '100px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="text"
                              value={item.rankOrRating || ''}
                              onChange={(e) => handleUpdateCrew(index, 'rankOrRating', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '100px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="text"
                              value={item.nationality || ''}
                              onChange={(e) => handleUpdateCrew(index, 'nationality', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '100px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="date"
                              value={formatDate(item.dateOfBirth)}
                              onChange={(e) => handleUpdateCrew(index, 'dateOfBirth', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '120px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="text"
                              value={item.placeOfBirth || ''}
                              onChange={(e) => handleUpdateCrew(index, 'placeOfBirth', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '120px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <select
                              value={item.gender || ''}
                              onChange={(e) => handleUpdateCrew(index, 'gender', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '80px' }}
                            >
                              <option value="">Select</option>
                              <option value="Male">Male</option>
                              <option value="Female">Female</option>
                              <option value="Other">Other</option>
                            </select>
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="text"
                              value={item.identityDocument?.nature || ''}
                              onChange={(e) => handleUpdateCrew(index, 'identityDocument.nature', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              placeholder="Passport/Seaman Book"
                              style={{ minWidth: '150px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="text"
                              value={item.identityDocument?.number || ''}
                              onChange={(e) => handleUpdateCrew(index, 'identityDocument.number', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '150px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="text"
                              value={item.identityDocument?.issuingState || ''}
                              onChange={(e) => handleUpdateCrew(index, 'identityDocument.issuingState', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '110px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="date"
                              value={formatDate(item.identityDocument?.expiryDate)}
                              onChange={(e) => handleUpdateCrew(index, 'identityDocument.expiryDate', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '120px' }}
                            />
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <select
                              value={item.onboardStatus || 'Onboard'}
                              onChange={(e) => handleUpdateCrew(index, 'onboardStatus', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '120px' }}
                            >
                              <option value="Onboard">Onboard</option>
                              <option value="On Leave">On Leave</option>
                              <option value="Signing Off">Signing Off</option>
                              <option value="Signing On">Signing On</option>
                            </select>
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            {(item.onboardStatus === 'Signing On' || item.signingOnDate) ? (
                              <input
                                type="date"
                                value={formatDate(item.signingOnDate) || ''}
                                onChange={(e) => handleUpdateCrew(index, 'signingOnDate', e.target.value)}
                                disabled={isLocked}
                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                style={{ minWidth: '120px' }}
                                placeholder="Select date"
                              />
                            ) : (
                              <span className="text-xs text-gray-400 italic">N/A</span>
                            )}
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            {(item.onboardStatus === 'Signing Off' || item.signingOffDate) ? (
                              <input
                                type="date"
                                value={formatDate(item.signingOffDate) || ''}
                                onChange={(e) => handleUpdateCrew(index, 'signingOffDate', e.target.value)}
                                disabled={isLocked}
                                className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                                style={{ minWidth: '120px' }}
                                placeholder="Select date"
                              />
                            ) : (
                              <span className="text-xs text-gray-400 italic">N/A</span>
                            )}
                          </td>
                          <td className="px-4 py-3 border-r border-gray-300">
                            <input
                              type="number"
                              min="0"
                              max="24"
                              value={item.workingHours || 0}
                              onChange={(e) => handleUpdateCrew(index, 'workingHours', parseInt(e.target.value) || 0)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              style={{ minWidth: '100px' }}
                            />
                          </td>
                          <td className="px-4 py-3">
                            <input
                              type="text"
                              value={item.remarks || ''}
                              onChange={(e) => handleUpdateCrew(index, 'remarks', e.target.value)}
                              disabled={isLocked}
                              className="w-full border border-gray-300 rounded px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
                              placeholder="Add remarks..."
                              style={{ minWidth: '150px' }}
                            />
                          </td>
                          {!isLocked && (
                            <td className="px-4 py-3 text-center">
                              <button
                                onClick={() => handleRemoveCrewMember(index)}
                                className="text-red-600 hover:text-red-800"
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

              {/* Signature Section */}
              <div className="mb-6 border border-gray-300 rounded-lg p-4">
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  18. Date and signature by master, authorized agent or officer
                </label>
                {masterSignOff.signed ? (
                  <p className="text-sm text-gray-600">
                    Signed off by: {masterSignOff.signedBy?.fullName || 'User'} on{' '}
                    {new Date(masterSignOff.signedAt).toLocaleString()}
                  </p>
                ) : (
                  <p className="text-sm text-gray-500 italic">Not signed yet</p>
                )}
              </div>

              {/* Action Buttons */}
              <div className="flex items-center justify-between">
                <div></div>
                <div className="flex space-x-3">
                  {!isLocked && (
                    <>
                      <button
                        onClick={handleSubmit}
                        disabled={loading}
                        className="flex items-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 disabled:opacity-50"
                      >
                        <Save className="h-5 w-5 mr-2" />
                        Save
                      </button>
                      <button
                        onClick={handleSignOff}
                        disabled={loading || masterSignOff.signed}
                        className="flex items-center px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 disabled:opacity-50"
                      >
                        <Lock className="h-5 w-5 mr-2" />
                        Lock
                      </button>
                    </>
                  )}
                  {isLocked && (
                    <button
                      onClick={() => setShowUnlockModal(true)}
                      className="flex items-center px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700"
                    >
                      <Unlock className="h-5 w-5 mr-2" />
                      Request Unlock
                    </button>
                  )}
                </div>
              </div>
            </>
          )}
        </div>
      </div>

      {/* Add Crew Member Modal */}
      {showAddCrewModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 overflow-y-auto py-8">
          <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 my-8 flex flex-col max-h-[90vh]">
            {/* Fixed Header */}
            <div className="flex items-center justify-between p-6 border-b sticky top-0 bg-white z-10">
              <h2 className="text-xl font-bold flex items-center">
                <Plus className="h-5 w-5 mr-2" />
                Add New Passenger
              </h2>
              <button
                onClick={() => setShowAddCrewModal(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            {/* Scrollable Content */}
            <div className="overflow-y-auto flex-1 p-6" style={{ maxHeight: 'calc(90vh - 180px)' }}>
              {/* Vessel and Voyage Information Section */}
              <div className="mb-6 border border-gray-300 rounded-lg p-4">
                <h3 className="text-lg font-semibold mb-4">Vessel and Voyage Information</h3>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      1.1 Name of ship
                    </label>
                    <input
                      type="text"
                      value={newCrewMember.vesselName}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, vesselName: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      1.2 IMO number
                    </label>
                    <input
                      type="text"
                      value={newCrewMember.imoNumber}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, imoNumber: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      1.3 Call sign
                    </label>
                    <input
                      type="text"
                      value={newCrewMember.callSign}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, callSign: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      1.4 Voyage number
                    </label>
                    <input
                      type="text"
                      value={newCrewMember.voyageNumber}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, voyageNumber: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      2. Port of arrival/departure
                    </label>
                    <input
                      type="text"
                      value={newCrewMember.portOfArrivalDeparture}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, portOfArrivalDeparture: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      3. Date of arrival/departure
                    </label>
                    <input
                      type="date"
                      value={newCrewMember.dateOfArrivalDeparture}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, dateOfArrivalDeparture: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      4. Flag State of ship
                    </label>
                    <input
                      type="text"
                      value={newCrewMember.flagState}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, flagState: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-1">
                      5. Last port of call
                    </label>
                    <input
                      type="text"
                      value={newCrewMember.lastPortOfCall}
                      onChange={(e) => setNewCrewMember({ ...newCrewMember, lastPortOfCall: e.target.value })}
                      className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    />
                  </div>
                </div>
              </div>

              {/* Crew Member Information Section */}
              <div className="mb-4">
                <h3 className="text-lg font-semibold mb-4">Crew Member Information</h3>
                <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Family Name *
                </label>
                <input
                  type="text"
                  value={newCrewMember.familyName}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, familyName: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Given Names *
                </label>
                <input
                  type="text"
                  value={newCrewMember.givenNames}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, givenNames: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Rank or Rating
                </label>
                <input
                  type="text"
                  value={newCrewMember.rankOrRating}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, rankOrRating: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Nationality
                </label>
                <input
                  type="text"
                  value={newCrewMember.nationality}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, nationality: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Date of Birth
                </label>
                <input
                  type="date"
                  value={newCrewMember.dateOfBirth}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, dateOfBirth: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Place of Birth
                </label>
                <input
                  type="text"
                  value={newCrewMember.placeOfBirth}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, placeOfBirth: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Gender
                </label>
                <select
                  value={newCrewMember.gender}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, gender: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="">Select</option>
                  <option value="Male">Male</option>
                  <option value="Female">Female</option>
                  <option value="Other">Other</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Onboard Status
                </label>
                <select
                  value={newCrewMember.onboardStatus}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, onboardStatus: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                >
                  <option value="Onboard">Onboard</option>
                  <option value="On Leave">On Leave</option>
                  <option value="Signing Off">Signing Off</option>
                  <option value="Signing On">Signing On</option>
                </select>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Signing On Date *
                </label>
                <input
                  type="date"
                  value={newCrewMember.signingOnDate}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, signingOnDate: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Signing Off Date
                </label>
                <input
                  type="date"
                  value={newCrewMember.signingOffDate}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, signingOffDate: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
              </div>

              <div className="mb-4">
                <h3 className="text-md font-semibold mb-2">Identity Document</h3>
                <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Nature (Passport/Seaman Book)
                  </label>
                  <input
                    type="text"
                    value={newCrewMember.identityDocument.nature}
                    onChange={(e) => setNewCrewMember({
                      ...newCrewMember,
                      identityDocument: { ...newCrewMember.identityDocument, nature: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                    placeholder="Passport/Seaman Book"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Document Number
                  </label>
                  <input
                    type="text"
                    value={newCrewMember.identityDocument.number}
                    onChange={(e) => setNewCrewMember({
                      ...newCrewMember,
                      identityDocument: { ...newCrewMember.identityDocument, number: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Issuing State
                  </label>
                  <input
                    type="text"
                    value={newCrewMember.identityDocument.issuingState}
                    onChange={(e) => setNewCrewMember({
                      ...newCrewMember,
                      identityDocument: { ...newCrewMember.identityDocument, issuingState: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">
                    Expiry Date
                  </label>
                  <input
                    type="date"
                    value={newCrewMember.identityDocument.expiryDate}
                    onChange={(e) => setNewCrewMember({
                      ...newCrewMember,
                      identityDocument: { ...newCrewMember.identityDocument, expiryDate: e.target.value }
                    })}
                    className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  />
                </div>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Working Hours
                </label>
                <input
                  type="number"
                  min="0"
                  max="24"
                  value={newCrewMember.workingHours}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, workingHours: parseInt(e.target.value) || 0 })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  Remarks
                </label>
                <textarea
                  value={newCrewMember.remarks}
                  onChange={(e) => setNewCrewMember({ ...newCrewMember, remarks: e.target.value })}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2"
                  placeholder="Add remarks..."
                  rows="3"
                />
              </div>
              </div>
              </div>
            </div>

            {/* Fixed Footer */}
            <div className="border-t p-6 bg-gray-50">
              <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowAddCrewModal(false);
                  setNewCrewMember({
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
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCrewMember}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
              >
                Add Passenger
              </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Saved Dates Modal */}
      {showSavedDates && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-2xl w-full max-h-[80vh] overflow-y-auto">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-bold flex items-center">
                <List className="h-5 w-5 mr-2" />
                Saved Daily Crew Lists
              </h2>
              <button
                onClick={() => setShowSavedDates(false)}
                className="text-gray-500 hover:text-gray-700"
              >
                ✕
              </button>
            </div>
            {savedDates.length === 0 ? (
              <p className="text-gray-500 text-center py-8">No saved records found</p>
            ) : (
              <div className="space-y-2">
                {savedDates.map((item, index) => {
                  const dateStr = new Date(item.date).toISOString().split('T')[0];
                  const formattedDate = new Date(item.date).toLocaleDateString('en-GB', {
                    day: '2-digit',
                    month: '2-digit',
                    year: 'numeric'
                  });
                  const isSelected = dateStr === selectedDate;
                  return (
                    <div
                      key={index}
                      onClick={() => {
                        if (!item.isLocked) {
                          setSelectedDate(dateStr);
                          setShowSavedDates(false);
                        }
                      }}
                      className={`p-3 border rounded-lg cursor-pointer transition-colors ${
                        isSelected
                          ? 'bg-blue-50 border-blue-500'
                          : item.isLocked
                          ? 'bg-gray-50 border-gray-300 cursor-not-allowed'
                          : 'bg-white border-gray-300 hover:bg-gray-50'
                      }`}
                    >
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-3">
                          <Calendar className="h-5 w-5 text-gray-500" />
                          <div>
                            <div className="font-semibold text-gray-900">{formattedDate}</div>
                            <div className="text-sm text-gray-500">
                              Type: {item.formType} | 
                              {item.isLocked ? (
                                <span className="text-red-600 ml-1">Locked</span>
                              ) : (
                                <span className="text-green-600 ml-1">Editable</span>
                              )}
                            </div>
                          </div>
                        </div>
                        <div className="flex items-center space-x-2">
                          {isSelected && (
                            <CheckCircle className="h-5 w-5 text-blue-600" />
                          )}
                          {item.isLocked && (
                            <Lock className="h-4 w-4 text-red-600" />
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
            <div className="mt-4 pt-4 border-t">
              <p className="text-xs text-gray-500">
                💡 Tip: Each date can only have one record. Selecting a date will load that record if it exists.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Unlock Request Modal */}
      {showUnlockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Request Unlock</h2>
            <p className="text-sm text-gray-600 mb-4">
              Please provide a reason for unlocking this daily crew list. The request will be sent to the office for review.
            </p>
            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Reason *
              </label>
              <textarea
                value={unlockReason}
                onChange={(e) => setUnlockReason(e.target.value)}
                className="w-full border border-gray-300 rounded-lg px-3 py-2"
                rows="4"
                placeholder="Enter reason for unlock request..."
                required
              />
            </div>
            <div className="flex space-x-3">
              <button
                type="button"
                onClick={() => {
                  setShowUnlockModal(false);
                  setUnlockReason('');
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50"
              >
                Cancel
              </button>
              <button
                onClick={handleUnlockRequest}
                disabled={loading || !unlockReason.trim()}
                className="flex-1 px-4 py-2 bg-orange-600 text-white rounded-lg hover:bg-orange-700 disabled:opacity-50"
              >
                {loading ? 'Submitting...' : 'Submit Request'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DailyCrewList;
