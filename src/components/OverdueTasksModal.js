import React, { useState, useEffect } from 'react';
import { X, AlertTriangle, Clock, CheckCircle, XCircle } from 'lucide-react';
import { Modal, Button, Badge } from './common';
import { api } from '../utils/api';
import toast from 'react-hot-toast';

const OverdueTasksModal = ({ isOpen, onClose, clientId }) => {
  const [overdueTasks, setOverdueTasks] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedTasks, setSelectedTasks] = useState([]);
  const [bulkAction, setBulkAction] = useState('');

  useEffect(() => {
    if (isOpen && clientId) {
      fetchOverdueTasks();
    }
  }, [isOpen, clientId]);

  const fetchOverdueTasks = async () => {
    try {
      setLoading(true);
      const response = await api.get(`/v1/clients/${clientId}/tasks`, {
        params: {
          status: 'new,assigned,in_progress',
          overdue: true
        }
      });
      setOverdueTasks(response.data?.data || []);
    } catch (error) {
      console.error('Error fetching overdue tasks:', error);
      toast.error('Failed to load overdue tasks');
    } finally {
      setLoading(false);
    }
  };

  const handleBulkAction = async () => {
    if (selectedTasks.length === 0) {
      toast.error('Please select at least one task');
      return;
    }

    if (!bulkAction) {
      toast.error('Please select an action');
      return;
    }

    try {
      // Update selected tasks
      const updatePromises = selectedTasks.map(taskId =>
        api.patch(`/v1/tasks/${taskId}`, { status: bulkAction })
      );
      await Promise.all(updatePromises);
      
      toast.success(`Updated ${selectedTasks.length} task(s)`);
      setSelectedTasks([]);
      setBulkAction('');
      fetchOverdueTasks();
    } catch (error) {
      console.error('Bulk update error:', error);
      toast.error('Failed to update tasks');
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString();
  };

  const getPriorityBadge = (priority) => {
    const variantMap = {
      urgent: 'danger',
      high: 'warning',
      normal: 'default',
      low: 'success'
    };
    return <Badge variant={variantMap[priority] || 'default'}>{priority}</Badge>;
  };

  if (!isOpen) return null;

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Overdue Tasks Alert">
      <div className="space-y-4">
        {/* Bulk Actions */}
        {selectedTasks.length > 0 && (
          <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
            <div className="flex items-center justify-between">
              <span className="text-sm font-medium text-yellow-800">
                {selectedTasks.length} task(s) selected
              </span>
              <div className="flex gap-2">
                <select
                  value={bulkAction}
                  onChange={(e) => setBulkAction(e.target.value)}
                  className="text-sm border border-gray-300 rounded px-2 py-1"
                >
                  <option value="">Select Action</option>
                  <option value="in_progress">Mark as In Progress</option>
                  <option value="done">Mark as Done</option>
                </select>
                <Button size="sm" onClick={handleBulkAction}>
                  Apply
                </Button>
                <Button size="sm" variant="outline" onClick={() => setSelectedTasks([])}>
                  Clear
                </Button>
              </div>
            </div>
          </div>
        )}

        {/* Tasks List */}
        {loading ? (
          <div className="text-center py-8">Loading...</div>
        ) : overdueTasks.length === 0 ? (
          <div className="text-center py-8 text-gray-500">
            <CheckCircle className="h-12 w-12 mx-auto mb-2 text-green-500" />
            <p>No overdue tasks</p>
          </div>
        ) : (
          <div className="space-y-3 max-h-96 overflow-y-auto">
            {overdueTasks.map((task) => (
              <div
                key={task._id}
                className={`border rounded-lg p-4 ${
                  selectedTasks.includes(task._id)
                    ? 'border-blue-500 bg-blue-50'
                    : 'border-gray-200'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex items-start gap-3 flex-1">
                    <input
                      type="checkbox"
                      checked={selectedTasks.includes(task._id)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedTasks([...selectedTasks, task._id]);
                        } else {
                          setSelectedTasks(selectedTasks.filter(id => id !== task._id));
                        }
                      }}
                      className="mt-1"
                    />
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <AlertTriangle className="h-4 w-4 text-red-500" />
                        <span className="font-medium">{task.type || 'Task'}</span>
                        {getPriorityBadge(task.priority)}
                      </div>
                      {task.staff_id && (
                        <p className="text-sm text-gray-600 mb-1">
                          Staff: {task.staff_id?.fullName || task.staff_id?.email || 'N/A'}
                        </p>
                      )}
                      <div className="flex items-center gap-4 text-xs text-gray-500">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          Due: {formatDate(task.due_date)}
                        </span>
                        <span>Status: {task.status}</span>
                      </div>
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

export default OverdueTasksModal;
