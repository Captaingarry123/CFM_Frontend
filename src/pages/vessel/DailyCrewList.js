import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Save, Lock, Calendar, Users, ClipboardList, Unlock } from 'lucide-react';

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

  useEffect(() => {
    loadDailyCrewList();
  }, [selectedDate]);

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
      toast.success('Daily crew list updated successfully');
      loadDailyCrewList();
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
                <div className="overflow-x-auto" style={{ maxHeight: '600px' }}>
                  <table className="min-w-full divide-y divide-gray-200" style={{ minWidth: '1800px' }}>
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
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap border-r border-gray-300" style={{ minWidth: '120px' }}>
                          Working Hours
                        </th>
                        <th className="px-4 py-3 text-left text-xs font-medium text-gray-700 uppercase whitespace-nowrap" style={{ minWidth: '180px' }}>
                          Remarks
                        </th>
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
                        Sign-Off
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
