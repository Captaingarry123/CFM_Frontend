import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { Modal } from '../common';
import { Button, Input } from '../common';
import { api } from '../../utils/api';
import { X, Save, Trash2, AlertTriangle, UserPlus, FileText, History, Calendar } from 'lucide-react';
import toast from 'react-hot-toast';
import AuditTrailModal from './AuditTrailModal';
import { appConfirm } from '../../utils/appDialog';

const RotationModal = ({
  rotation,
  vessels,
  ranks,
  crewPool,
  compliance,
  onClose,
  onSave,
  onDelete,
  canEdit
}) => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    crewId: '',
    vesselId: '',
    rank: '',
    startDate: '',
    endDate: '',
    reliefCrewId: '',
    doubleUpDays: 0,
    notes: '',
    status: 'planned'
  });

  const [conflicts, setConflicts] = useState(null);
  const [checkingConflicts, setCheckingConflicts] = useState(false);
  const [showAuditTrail, setShowAuditTrail] = useState(false);

  useEffect(() => {
    if (rotation) {
      setFormData({
        crewId: rotation.crew?._id || '',
        vesselId: rotation.vessel?._id || '',
        rank: rotation.rank || '',
        startDate: rotation.startDate ? new Date(rotation.startDate).toISOString().split('T')[0] : '',
        endDate: rotation.endDate ? new Date(rotation.endDate).toISOString().split('T')[0] : '',
        reliefCrewId: rotation.reliefCrew?._id || '',
        doubleUpDays: rotation.doubleUpDays || 0,
        notes: rotation.notes || '',
        status: rotation.status || 'planned'
      });
    } else {
      // New rotation - set defaults
      if (vessels.length > 0) {
        setFormData(prev => ({ ...prev, vesselId: vessels[0]._id }));
      }
      if (ranks.length > 0) {
        setFormData(prev => ({ ...prev, rank: ranks[0] }));
      }
    }
  }, [rotation, vessels, ranks]);

  // Calculate duration
  const calculateDuration = () => {
    if (formData.startDate && formData.endDate) {
      const start = new Date(formData.startDate);
      const end = new Date(formData.endDate);
      const diffTime = Math.abs(end - start);
      const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));
      return diffDays;
    }
    return 0;
  };

  // Check conflicts
  const checkConflicts = async () => {
    if (!formData.crewId || !formData.vesselId || !formData.rank || !formData.startDate || !formData.endDate) {
      return;
    }

    try {
      setCheckingConflicts(true);
      const response = await api.get('/client/planner/conflicts', {
        params: {
          crewId: formData.crewId,
          vesselId: formData.vesselId,
          rank: formData.rank,
          startDate: formData.startDate,
          endDate: formData.endDate,
          excludeRotationId: rotation?._id
        }
      });
      setConflicts(response.data);
    } catch (error) {
      console.error('Error checking conflicts:', error);
    } finally {
      setCheckingConflicts(false);
    }
  };

  useEffect(() => {
    const timer = setTimeout(() => {
      checkConflicts();
    }, 500);
    return () => clearTimeout(timer);
  }, [formData.crewId, formData.vesselId, formData.rank, formData.startDate, formData.endDate]);

  const handleSave = () => {
    if (!formData.crewId || !formData.vesselId || !formData.rank || !formData.startDate || !formData.endDate) {
      toast.error('Please fill in all required fields');
      return;
    }

    if (conflicts?.hasConflict) {
      toast.error('Please resolve conflicts before saving');
      return;
    }

    onSave({
      ...formData,
      _id: rotation?._id
    });
  };

  const handleDelete = async () => {
    if (await appConfirm('Are you sure you want to delete this rotation?')) {
      onDelete(rotation._id);
    }
  };

  const selectedCrew = crewPool.find(c => c._id === formData.crewId);
  const selectedVessel = vessels.find(v => v._id === formData.vesselId);

  return (
    <Modal isOpen={true} onClose={onClose} size="xl">
      <div className="p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-gray-900">
            {rotation && !rotation.isVirtual ? 'Edit Rotation' : 'Create Rotation'}
          </h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="space-y-4">
          {/* Crew Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Crew Member *
            </label>
            <select
              value={formData.crewId}
              onChange={(e) => setFormData({ ...formData, crewId: e.target.value })}
              disabled={!canEdit}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
            >
              <option value="">Select crew member</option>
              {crewPool.map(crew => (
                <option key={crew._id} value={crew._id}>
                  {crew.fullName} - {crew.rank}
                </option>
              ))}
            </select>
          </div>

          {/* Vessel Selection */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Vessel *
            </label>
            <select
              value={formData.vesselId}
              onChange={(e) => setFormData({ ...formData, vesselId: e.target.value })}
              disabled={!canEdit}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
            >
              <option value="">Select vessel</option>
              {vessels.map(vessel => (
                <option key={vessel._id} value={vessel._id}>
                  {vessel.name}
                </option>
              ))}
            </select>
          </div>

          {/* Rank */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Rank *
            </label>
            <select
              value={formData.rank}
              onChange={(e) => setFormData({ ...formData, rank: e.target.value })}
              disabled={!canEdit}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
            >
              <option value="">Select rank</option>
              {ranks.map(rank => (
                <option key={rank} value={rank}>
                  {rank}
                </option>
              ))}
            </select>
          </div>

          {/* Dates */}
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                Start Date *
              </label>
              <input
                type="date"
                value={formData.startDate}
                onChange={(e) => setFormData({ ...formData, startDate: e.target.value })}
                disabled={!canEdit}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1">
                End Date *
              </label>
              <input
                type="date"
                value={formData.endDate}
                onChange={(e) => setFormData({ ...formData, endDate: e.target.value })}
                disabled={!canEdit}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
              />
            </div>
          </div>

          {/* Duration */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Duration
            </label>
            <input
              type="text"
              value={`${calculateDuration()} days`}
              disabled
              className="w-full px-3 py-2 border border-gray-300 rounded-lg bg-gray-100 text-gray-600"
            />
          </div>

          {/* Relief Crew */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Relief Crew
            </label>
            <select
              value={formData.reliefCrewId}
              onChange={(e) => setFormData({ ...formData, reliefCrewId: e.target.value })}
              disabled={!canEdit}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
            >
              <option value="">Select relief crew (optional)</option>
              {crewPool.map(crew => (
                <option key={crew._id} value={crew._id}>
                  {crew.fullName} - {crew.rank}
                </option>
              ))}
            </select>
          </div>

          {/* Double-up Days */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Double-up Days
            </label>
            <input
              type="number"
              value={formData.doubleUpDays}
              onChange={(e) => setFormData({ ...formData, doubleUpDays: parseInt(e.target.value) || 0 })}
              disabled={!canEdit}
              min="0"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
            />
          </div>

          {/* Status */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Status
            </label>
            <select
              value={formData.status}
              onChange={(e) => setFormData({ ...formData, status: e.target.value })}
              disabled={!canEdit}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
            >
              <option value="planned">Planned</option>
              <option value="active">Active</option>
              <option value="on_leave">On Leave</option>
              <option value="completed">Completed</option>
              <option value="cancelled">Cancelled</option>
            </select>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Notes
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              disabled={!canEdit}
              rows={3}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 disabled:bg-gray-100"
            />
          </div>

          {/* Compliance Status */}
          {compliance && (
            <div className="p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className={`h-4 w-4 ${compliance.status === 'error' ? 'text-red-600' :
                    compliance.status === 'warning' ? 'text-yellow-600' : 'text-green-600'
                  }`} />
                <span className="font-medium text-sm">Compliance Status: {compliance.status}</span>
              </div>
              {compliance.alerts && compliance.alerts.length > 0 && (
                <ul className="list-disc list-inside text-sm text-gray-600 space-y-1">
                  {compliance.alerts.map((alert, idx) => (
                    <li key={idx}>{alert.message}</li>
                  ))}
                </ul>
              )}
            </div>
          )}

          {/* Conflicts */}
          {conflicts?.hasConflict && (
            <div className="p-3 bg-red-50 border border-red-200 rounded-lg">
              <div className="flex items-center gap-2 mb-2">
                <AlertTriangle className="h-4 w-4 text-red-600" />
                <span className="font-medium text-sm text-red-900">Conflicts Detected</span>
              </div>
              <ul className="list-disc list-inside text-sm text-red-700 space-y-1">
                {conflicts.conflicts.map((conflict, idx) => (
                  <li key={idx}>{conflict.message}</li>
                ))}
              </ul>
            </div>
          )}

          {/* Action Buttons */}
          <div className="space-y-3 pt-4 border-t">
            {/* Additional Actions - Only for real rotations */}
            {rotation && rotation._id && !rotation.isVirtual && (
              <div className="flex gap-2">
                {canEdit && (
                  <>
                    <Button
                      variant="outline"
                      onClick={async () => {
                        try {
                          await api.post(`/client/planner/rotation/${rotation._id}/request-relief`);
                          toast.success('Relief crew request submitted successfully');
                          onClose();
                          // Refresh data if parent provides refresh callback
                          if (window.location.reload) {
                            setTimeout(() => window.location.reload(), 1000);
                          }
                        } catch (error) {
                          toast.error(error.response?.data?.message || 'Failed to request relief crew');
                        }
                      }}
                      className="flex items-center gap-2 flex-1"
                      disabled={rotation?.reliefRequested}
                    >
                      <UserPlus className="h-4 w-4" />
                      {rotation?.reliefRequested ? 'Relief Requested' : 'Request Relief Crew'}
                    </Button>
                    <Button
                      variant="outline"
                      onClick={async () => {
                        try {
                          await api.post(`/client/planner/rotation/${rotation._id}/start-visa-process`);
                          toast.success('Visa process started successfully');
                          onClose();
                          // Refresh data if parent provides refresh callback
                          if (window.location.reload) {
                            setTimeout(() => window.location.reload(), 1000);
                          }
                        } catch (error) {
                          toast.error(error.response?.data?.message || 'Failed to start visa process');
                        }
                      }}
                      className="flex items-center gap-2 flex-1"
                      disabled={rotation?.visaProcessStarted}
                    >
                      <FileText className="h-4 w-4" />
                      {rotation?.visaProcessStarted ? 'Visa Process Started' : 'Start Visa Process'}
                    </Button>
                  </>
                )}
                <Button
                  variant="outline"
                  onClick={() => setShowAuditTrail(true)}
                  className="flex items-center gap-2"
                >
                  <History className="h-4 w-4" />
                  View Audit Trail
                </Button>
                {rotation?.crew?._id && (
                  <Button
                    variant="outline"
                    onClick={() => {
                      navigate(`/client/crew/schedule?crewId=${rotation.crew._id}`);
                      onClose();
                    }}
                    className="flex items-center gap-2"
                  >
                    <Calendar className="h-4 w-4" />
                    View Crew Schedule
                  </Button>
                )}
              </div>
            )}

            {/* Main Action Buttons */}
            <div className="flex items-center justify-end gap-2">
              {rotation && rotation._id && !rotation.isVirtual && canEdit && (
                <Button
                  variant="danger"
                  onClick={handleDelete}
                  className="flex items-center gap-2"
                >
                  <Trash2 className="h-4 w-4" />
                  Delete
                </Button>
              )}
              <Button
                variant="outline"
                onClick={onClose}
              >
                Cancel
              </Button>
              {canEdit && (
                <Button
                  onClick={handleSave}
                  disabled={checkingConflicts || conflicts?.hasConflict}
                  className="flex items-center gap-2"
                >
                  <Save className="h-4 w-4" />
                  {rotation?._id && !rotation.isVirtual ? 'Update' : 'Create'}
                </Button>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Audit Trail Modal */}
      {rotation && rotation._id && (
        <AuditTrailModal
          rotationId={rotation._id}
          isOpen={showAuditTrail}
          onClose={() => setShowAuditTrail(false)}
        />
      )}
    </Modal>
  );
};

export default RotationModal;
