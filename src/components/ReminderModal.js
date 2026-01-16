import React, { useState } from 'react';
import { Modal, Button, Input } from './common';
import toast from 'react-hot-toast';

const ReminderModal = ({
  isOpen,
  onClose,
  staffId,
  onSetReminder
}) => {
  const [reminderDate, setReminderDate] = useState('');
  const [reminderTime, setReminderTime] = useState('');
  const [notes, setNotes] = useState('');
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!reminderDate) {
      toast.error('Please select a reminder date');
      return;
    }

    try {
      setSubmitting(true);
      const reminderDateTime = reminderTime 
        ? `${reminderDate}T${reminderTime}`
        : `${reminderDate}T09:00`;

      await onSetReminder(staffId, {
        reminder_date: reminderDateTime,
        notes: notes.trim()
      });
      
      toast.success('Reminder set successfully');
      setReminderDate('');
      setReminderTime('');
      setNotes('');
      onClose();
    } catch (error) {
      console.error('Set reminder error:', error);
      toast.error('Failed to set reminder');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Set Reminder"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reminder Date <span className="text-red-500">*</span>
          </label>
          <Input
            type="date"
            value={reminderDate}
            onChange={(e) => setReminderDate(e.target.value)}
            min={new Date().toISOString().split('T')[0]}
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Reminder Time
          </label>
          <Input
            type="time"
            value={reminderTime}
            onChange={(e) => setReminderTime(e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <textarea
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Additional notes for this reminder..."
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
          >
            {submitting ? 'Setting...' : 'Set Reminder'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default ReminderModal;
