import React, { useState, useEffect } from 'react';
import { X, AlertTriangle, MessageSquare, User } from 'lucide-react';
import { Modal, Button, Badge } from './common';
import { getEscalations } from '../services/staffMonitorApi';
import toast from 'react-hot-toast';

const EscalationAlertsModal = ({ isOpen, onClose, clientId }) => {
  const [escalations, setEscalations] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (isOpen && clientId) {
      fetchEscalations();
    }
  }, [isOpen, clientId]);

  const fetchEscalations = async () => {
    try {
      setLoading(true);
      const data = await getEscalations(clientId, { limit: 50 });
      setEscalations(data?.data || []);
    } catch (error) {
      console.error('Error fetching escalations:', error);
      toast.error('Failed to load escalations');
    } finally {
      setLoading(false);
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleString();
  };

  const getEscalationReason = (task) => {
    return task.meta?.escalated_reason || 'No reason provided';
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Escalation Alerts">
      <div className="space-y-4">
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : escalations.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <MessageSquare className="h-12 w-12 mx-auto mb-2 text-gray-400" />
            <p>No escalations</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {escalations.map((task) => (
              <div
                key={task._id}
                className="border border-yellow-200 bg-yellow-50 rounded-lg p-4"
              >
                <div className="flex items-start gap-3">
                  <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="font-medium text-gray-900">
                        {task.type || 'Task'} Escalated
                      </span>
                      <Badge variant="warning">Urgent</Badge>
                    </div>
                    {task.staff_id && (
                      <div className="flex items-center gap-2 mb-2 text-sm">
                        <User className="h-4 w-4 text-gray-500" />
                        <span className="text-gray-700">
                          {task.staff_id?.fullName || task.staff_id?.email || 'N/A'}
                        </span>
                      </div>
                    )}
                    <p className="text-sm text-gray-600 mb-2">
                      <strong>Reason:</strong> {getEscalationReason(task)}
                    </p>
                    {task.meta?.escalated_to && (
                      <p className="text-xs text-gray-500 mb-2">
                        Escalated to: {task.meta.escalated_to}
                      </p>
                    )}
                    <div className="text-xs text-gray-500">
                      Escalated: {formatDate(task.meta?.escalated_at)}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Footer */}
        <div className="flex justify-end gap-2 pt-4 border-t">
          <Button variant="outline" onClick={onClose}>
            Close
          </Button>
        </div>
      </div>
    </Modal>
  );
};

export default EscalationAlertsModal;
