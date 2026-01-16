import React, { useState } from 'react';
import { X } from 'lucide-react';
import { Modal, Button, Input, Dropdown } from './common';
import toast from 'react-hot-toast';

const TaskAssignmentModal = ({
  isOpen,
  onClose,
  staff = null,
  clientId,
  onTaskCreated,
  isBulk = false
}) => {
  const [formData, setFormData] = useState({
    type: 'shortlist',
    target_entity: '',
    priority: 'normal',
    due_date: '',
    meta: {
      notes: ''
    }
  });
  const [submitting, setSubmitting] = useState(false);

  const taskTypes = [
    { value: 'shortlist', label: 'Shortlist' },
    { value: 'book', label: 'Book' },
    { value: 'request_doc', label: 'Request Document' },
    { value: 'interview', label: 'Interview' },
    { value: 'other', label: 'Other' }
  ];

  const priorities = [
    { value: 'low', label: 'Low' },
    { value: 'normal', label: 'Normal' },
    { value: 'high', label: 'High' },
    { value: 'urgent', label: 'Urgent' }
  ];

  const handleChange = (field, value) => {
    if (field === 'notes') {
      setFormData(prev => ({
        ...prev,
        meta: { ...prev.meta, notes: value }
      }));
    } else {
      setFormData(prev => ({ ...prev, [field]: value }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (!formData.type) {
      toast.error('Please select a task type');
      return;
    }

    try {
      setSubmitting(true);
      await onTaskCreated({
        ...formData,
        staff_id: staff?.staff_id || null
      });
      // Reset form
      setFormData({
        type: 'shortlist',
        target_entity: '',
        priority: 'normal',
        due_date: '',
        meta: {
          notes: ''
        }
      });
    } catch (error) {
      console.error('Task creation error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Assign Task"
      size="md"
    >
      <form onSubmit={handleSubmit} className="space-y-4">
        {isBulk ? (
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-gray-600">Bulk Assignment</p>
            <p className="font-medium text-gray-900">Assigning to multiple staff members</p>
          </div>
        ) : staff ? (
          <div className="bg-blue-50 p-3 rounded-lg">
            <p className="text-sm text-gray-600">Assigning to:</p>
            <p className="font-medium text-gray-900">{staff.name}</p>
          </div>
        ) : null}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Task Type <span className="text-red-500">*</span>
          </label>
          <select
            value={formData.type}
            onChange={(e) => handleChange('type', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            required
          >
            {taskTypes.map(type => (
              <option key={type.value} value={type.value}>
                {type.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Target Entity (Crew ID or Job ID)
          </label>
          <Input
            type="text"
            value={formData.target_entity}
            onChange={(e) => handleChange('target_entity', e.target.value)}
            placeholder="Optional"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Priority
          </label>
          <select
            value={formData.priority}
            onChange={(e) => handleChange('priority', e.target.value)}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          >
            {priorities.map(priority => (
              <option key={priority.value} value={priority.value}>
                {priority.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Due Date
          </label>
          <Input
            type="datetime-local"
            value={formData.due_date}
            onChange={(e) => handleChange('due_date', e.target.value)}
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Notes
          </label>
          <textarea
            value={formData.meta.notes}
            onChange={(e) => handleChange('notes', e.target.value)}
            rows={3}
            className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
            placeholder="Additional notes or instructions..."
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
            {submitting ? 'Creating...' : 'Create Task'}
          </Button>
        </div>
      </form>
    </Modal>
  );
};

export default TaskAssignmentModal;
