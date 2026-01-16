import React, { useState } from 'react';
import { X, AlertTriangle } from 'lucide-react';
import { Modal, Button, Input } from './common';
import toast from 'react-hot-toast';

const EscalationModal = ({
  isOpen,
  onClose,
  taskId,
  onEscalate
}) => {
  const [reason, setReason] = useState('');
  const [escalatedTo, setEscalatedTo] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!reason.trim()) {
      toast.error('Please provide a reason for escalation');
      return;
    }

    try {
      setSubmitting(true);
      await onEscalate(taskId, {
        reason: reason.trim(),
        escalated_to: escalatedTo.trim() || null
      });
      toast.success('Task escalated successfully');
      setReason('');
      setEscalatedTo('');
      onClose();
    } catch (error) {
      console.error('Escalation error:', error);
      toast.error('Failed to escalate task');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Escalate Task"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-3 flex items-start gap-2">
          <AlertTriangle className="h-5 w-5 text-yellow-600 flex-shrink-0 mt-0.5" />
          <div>
            <p className="text-sm font-medium text-yellow-800">Escalation Notice</p>
            <p className="text-xs text-yellow-700 mt-1">
              Escalating this task will mark it as urgent and notify relevant stakeholders.
            </p>
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reason for Escalation <span className="text-red-500">*</span>
          </label>
          <textarea
            value={reason}
            onChange={(e) => setReason(e.target.value)}
            rows={4}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Explain why this task needs to be escalated..."
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Escalate To (Optional)
          </label>
          <Input
            type="text"
            value={escalatedTo}
            onChange={(e) => setEscalatedTo(e.target.value)}
            placeholder="Email or name of person to escalate to"
          />
        </div>

        <div className="flex gap-2 justify-end pt-4 border-t border-gray-200">
          <Button
            type="button"
            variant="outline"
            onClick={onClose}
            disabled={submitting}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            disabled={submitting}
            variant="danger"
          >
            {submitting ? 'Escalating...' : 'Escalate Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default EscalationModal;
