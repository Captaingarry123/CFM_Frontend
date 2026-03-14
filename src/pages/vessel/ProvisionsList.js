import React, { useState, useEffect } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import { Package, Save, Lock, Calendar, Download, Plus, Trash2, Unlock } from 'lucide-react';
import './DailyCrewList.css';

const ProvisionsList = () => {
  const { user } = useAuth();
  const [selectedMonth, setSelectedMonth] = useState(new Date().getMonth() + 1);
  const [selectedYear, setSelectedYear] = useState(new Date().getFullYear());
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [isLocked, setIsLocked] = useState(false);
  const [newItem, setNewItem] = useState({
    item: '',
    openingQuantity: 0,
    usedQuantity: 0,
    orderedQuantity: 0,
    remarks: ''
  });
  const [showUnlockModal, setShowUnlockModal] = useState(false);
  const [unlockReason, setUnlockReason] = useState('');
  const [provisionsListId, setProvisionsListId] = useState(null);
  const [submissionPeriod, setSubmissionPeriod] = useState(null);

  useEffect(() => {
    loadProvisionsList();
  }, [selectedMonth, selectedYear]);

  const loadProvisionsList = async () => {
    try {
      setLoading(true);
      const response = await api.get('/vessel/provisions', {
        params: { month: selectedMonth, year: selectedYear }
      });
      
      if (response.data) {
        setItems(response.data.items || []);
        setIsLocked(response.data.isLocked || false);
        setProvisionsListId(response.data._id);
        setSubmissionPeriod(response.data.submissionPeriod || null);
      } else {
        setItems([]);
        setIsLocked(false);
        setProvisionsListId(null);
        setSubmissionPeriod(null);
      }
    } catch (error) {
      console.error('Load provisions list error:', error);
      if (error.response?.status !== 404) {
        toast.error('Failed to load provisions list');
      }
    } finally {
      setLoading(false);
    }
  };

  const handleAddItem = () => {
    if (!newItem.item.trim()) {
      toast.error('Item name is required');
      return;
    }
    const balance = newItem.openingQuantity - newItem.usedQuantity;
    setItems([...items, { ...newItem, balance }]);
    setNewItem({
      item: '',
      openingQuantity: 0,
      usedQuantity: 0,
      orderedQuantity: 0,
      remarks: ''
    });
  };

  const handleUpdateItem = (index, field, value) => {
    if (isLocked) {
      toast.error('This record is locked and cannot be edited');
      return;
    }
    const updated = [...items];
    updated[index][field] = value;
    if (field === 'openingQuantity' || field === 'usedQuantity') {
      updated[index].balance = updated[index].openingQuantity - updated[index].usedQuantity;
    }
    setItems(updated);
  };

  const handleDeleteItem = (index) => {
    if (isLocked) {
      toast.error('This record is locked and cannot be edited');
      return;
    }
    setItems(items.filter((_, i) => i !== index));
  };

  const handleSubmit = async () => {
    try {
      setLoading(true);
      await api.post('/vessel/provisions', {
        month: selectedMonth,
        year: selectedYear,
        items
      });
      toast.success('Provisions list updated successfully');
    } catch (error) {
      console.error('Submit error:', error);
      toast.error('Failed to update provisions list');
    } finally {
      setLoading(false);
    }
  };

  const handleLock = async () => {
    try {
      setLoading(true);
      const response = await api.get('/vessel/provisions', {
        params: { month: selectedMonth, year: selectedYear }
      });
      if (response.data?._id) {
        await api.post(`/vessel/provisions/${response.data._id}/lock`);
        setIsLocked(true);
        toast.success('Provisions list locked successfully');
      }
    } catch (error) {
      console.error('Lock error:', error);
      toast.error('Failed to lock provisions list');
    } finally {
      setLoading(false);
    }
  };

  const handleExport = async () => {
    try {
      const response = await api.get('/vessel/provisions', {
        params: { month: selectedMonth, year: selectedYear }
      });
      if (response.data?._id) {
        const exportData = await api.get(`/vessel/provisions/${response.data._id}/export`);
        // Create downloadable JSON file
        const dataStr = JSON.stringify(exportData.data, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `provisions-${selectedMonth}-${selectedYear}.json`;
        link.click();
        toast.success('Provisions list exported successfully');
      }
    } catch (error) {
      console.error('Export error:', error);
      toast.error('Failed to export provisions list');
    }
  };

  const handleUnlockRequest = async () => {
    if (!unlockReason.trim()) {
      toast.error('Please provide a reason for unlock request');
      return;
    }
    if (!provisionsListId) {
      toast.error('Provisions list not found');
      return;
    }
    try {
      setLoading(true);
      await api.post('/vessel/unlock-request', {
        documentType: 'ProvisionsList',
        documentId: provisionsListId,
        reason: unlockReason
      });
      
      toast.success('Unlock request submitted successfully');
      setShowUnlockModal(false);
      setUnlockReason('');
    } catch (error) {
      console.error('Unlock request error:', error);
      toast.error('Failed to submit unlock request');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="daily-crew-list-container w-full max-w-[100%] mx-auto px-2 sm:px-3 md:px-4 py-4 sm:py-6 min-h-screen bg-slate-50/50">
      <div className="max-w-[1600px] mx-auto">
        {/* Premium Header */}
        <div className="premium-vessel-header mb-8">
          <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
            <div className="header-title-section">
              <div className="flex items-center gap-3 mb-2">
                <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                  <Package className="h-7 w-7 text-sky-400" />
                </div>
                <h1 className="text-white">PROVISIONS LIST</h1>
              </div>
              <p className="text-slate-400 font-medium">Update vessel provisions log</p>
              {submissionPeriod?.endDate && (
                <div className="mt-2 text-xs">
                  {new Date(submissionPeriod.endDate) < new Date() ? (
                    <p className="text-rose-300">
                      Submission period ended on{' '}
                      {new Date(submissionPeriod.endDate).toLocaleDateString()}
                    </p>
                  ) : new Date(submissionPeriod.endDate) - new Date() <
                    7 * 24 * 60 * 60 * 1000 ? (
                    <p className="text-amber-200">
                      Submission period ends on{' '}
                      {new Date(submissionPeriod.endDate).toLocaleDateString()}
                    </p>
                  ) : (
                    <p className="text-slate-300">
                      Submission period ends on{' '}
                      {new Date(submissionPeriod.endDate).toLocaleDateString()}
                    </p>
                  )}
                </div>
              )}
            </div>
            <div className="flex flex-col items-end gap-3">
              <div className="flex items-center gap-2 bg-slate-900/40 px-3 py-2 rounded-xl border border-slate-700/60">
                <Calendar className="h-4 w-4 text-sky-400" />
                <div className="premium-select-wrapper">
                  <select
                    value={selectedMonth}
                    onChange={(e) => setSelectedMonth(parseInt(e.target.value))}
                    className="premium-select"
                    disabled={isLocked}
                  >
                    {Array.from({ length: 12 }, (_, i) => i + 1).map((month) => (
                      <option key={month} value={month}>
                        {new Date(2000, month - 1).toLocaleString('default', { month: 'long' })}
                      </option>
                    ))}
                  </select>
                </div>
                <input
                  type="number"
                  value={selectedYear}
                  onChange={(e) => setSelectedYear(parseInt(e.target.value))}
                  className="bg-transparent text-white text-sm w-20 border-none focus:ring-0"
                  disabled={isLocked}
                />
              </div>
              {isLocked && (
                <button
                  onClick={() => setShowUnlockModal(true)}
                  className="inline-flex items-center px-4 py-2 rounded-xl bg-amber-500 text-white text-xs font-semibold shadow-sm hover:bg-amber-600"
                >
                  <Unlock className="h-3 w-3 mr-1" />
                  REQUEST UNLOCK
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Card */}
        <div className="bg-white rounded-3xl shadow-[0_18px_45px_rgba(15,23,42,0.08)] border border-slate-100 overflow-hidden">
          {/* Add New Item */}
          {!isLocked && (
            <div className="p-5 border-b border-slate-100 bg-slate-50/80">
              <h3 className="text-sm font-semibold text-slate-900 mb-3">Add New Item</h3>
              <div className="grid grid-cols-5 gap-4">
                <input
                  type="text"
                  placeholder="Item name"
                  value={newItem.item}
                  onChange={(e) => setNewItem({ ...newItem, item: e.target.value })}
                  className="premium-input"
                />
                <input
                  type="number"
                  placeholder="Opening Qty"
                  value={newItem.openingQuantity}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      openingQuantity: parseFloat(e.target.value) || 0
                    })
                  }
                  className="premium-input"
                />
                <input
                  type="number"
                  placeholder="Used Qty"
                  value={newItem.usedQuantity}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      usedQuantity: parseFloat(e.target.value) || 0
                    })
                  }
                  className="premium-input"
                />
                <input
                  type="number"
                  placeholder="Ordered Qty"
                  value={newItem.orderedQuantity}
                  onChange={(e) =>
                    setNewItem({
                      ...newItem,
                      orderedQuantity: parseFloat(e.target.value) || 0
                    })
                  }
                  className="premium-input"
                />
                <button
                  onClick={handleAddItem}
                  className="btn-premium-add flex items-center justify-center gap-2"
                >
                  <Plus className="h-4 w-4" />
                  ADD
                </button>
              </div>
            </div>
          )}

          {/* Items Table */}
          {loading && items.length === 0 ? (
            <div className="text-center py-16">
              <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-sky-500 mx-auto"></div>
              <p className="mt-4 text-gray-600 font-medium">Loading provisions list...</p>
            </div>
          ) : (
            <div className="p-5">
              <div className="overflow-x-auto">
                <table className="min-w-full divide-y divide-slate-100">
                  <thead className="bg-slate-50">
                    <tr>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Item
                      </th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Opening Qty
                      </th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Used Qty
                      </th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Balance
                      </th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Ordered Qty
                      </th>
                      <th className="px-4 py-3 text-left text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                        Remarks
                      </th>
                      {!isLocked && (
                        <th className="px-4 py-3 text-center text-[11px] font-semibold text-slate-500 uppercase tracking-wider">
                          Actions
                        </th>
                      )}
                    </tr>
                  </thead>
                  <tbody className="bg-white divide-y divide-slate-100">
                    {items.map((item, index) => (
                      <tr key={index} className="hover:bg-slate-50/80">
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.item}
                            onChange={(e) => handleUpdateItem(index, 'item', e.target.value)}
                            disabled={isLocked}
                            className="premium-input text-sm"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            value={item.openingQuantity}
                            onChange={(e) =>
                              handleUpdateItem(
                                index,
                                'openingQuantity',
                                parseFloat(e.target.value) || 0
                              )
                            }
                            disabled={isLocked}
                            className="premium-input w-24 text-sm"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            value={item.usedQuantity}
                            onChange={(e) =>
                              handleUpdateItem(
                                index,
                                'usedQuantity',
                                parseFloat(e.target.value) || 0
                              )
                            }
                            disabled={isLocked}
                            className="premium-input w-24 text-sm"
                          />
                        </td>
                        <td className="px-4 py-3 text-sm font-semibold text-slate-800">
                          {item.balance || item.openingQuantity - item.usedQuantity}
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="number"
                            value={item.orderedQuantity}
                            onChange={(e) =>
                              handleUpdateItem(
                                index,
                                'orderedQuantity',
                                parseFloat(e.target.value) || 0
                              )
                            }
                            disabled={isLocked}
                            className="premium-input w-24 text-sm"
                          />
                        </td>
                        <td className="px-4 py-3">
                          <input
                            type="text"
                            value={item.remarks || ''}
                            onChange={(e) => handleUpdateItem(index, 'remarks', e.target.value)}
                            disabled={isLocked}
                            className="premium-input text-sm"
                            placeholder="Add remarks..."
                          />
                        </td>
                        {!isLocked && (
                          <td className="px-4 py-3 text-center">
                            <button
                              onClick={() => handleDeleteItem(index)}
                              className="p-2 rounded-lg text-rose-500 hover:bg-rose-50"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </td>
                        )}
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>

              {items.length === 0 && (
                <div className="text-center py-16 text-gray-500">
                  <Package className="h-12 w-12 mx-auto mb-4 text-gray-300" />
                  <p className="font-medium">
                    No items added yet. Add items using the form above.
                  </p>
                </div>
              )}

              <div className="mt-6 flex items-center justify-between">
                <button
                  onClick={handleExport}
                  className="inline-flex items-center px-4 py-2 rounded-xl border border-slate-200 text-sm font-semibold text-slate-700 hover:bg-slate-50"
                >
                  <Download className="h-4 w-4 mr-2" />
                  Export Monthly
                </button>
                {!isLocked && (
                  <div className="flex gap-3">
                    <button
                      onClick={handleSubmit}
                      disabled={loading}
                      className="btn-premium-save inline-flex items-center gap-2 px-6 py-2.5 rounded-xl text-sm font-semibold disabled:opacity-50"
                    >
                      <Save className="h-4 w-4" />
                      Save
                    </button>
                    <button
                      onClick={handleLock}
                      disabled={loading}
                      className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-black disabled:opacity-50"
                    >
                      <Lock className="h-4 w-4" />
                      Lock
                    </button>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>

      {/* Unlock Request Modal */}
      {showUnlockModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full">
            <h2 className="text-xl font-bold mb-4">Request Unlock</h2>
            <p className="text-sm text-gray-600 mb-4">
              Please provide a reason for unlocking this provisions list. The request will be sent to the office for review.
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
    </div>
  );
};

export default ProvisionsList;
