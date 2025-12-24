import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import { Table, Card, Dropdown } from '../components/common';
import { 
  Plus, 
  Check, 
  X, 
  Calendar, 
  AlertTriangle, 
  Clock,
  LogOut
} from 'lucide-react';

const PRIORITY_COLORS = {
  low: 'bg-gray-100 text-gray-800',
  medium: 'bg-blue-100 text-blue-800',
  high: 'bg-orange-100 text-orange-800',
  urgent: 'bg-red-100 text-red-800'
};

const STATUS_COLORS = {
  pending: 'bg-yellow-100 text-yellow-800',
  completed: 'bg-green-100 text-green-800',
  cancelled: 'bg-gray-100 text-gray-800'
};

const RemindersManagementContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const [reminders, setReminders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [reminderForm, setReminderForm] = useState({
    title: '',
    description: '',
    dueDate: '',
    priority: 'medium'
  });

  useEffect(() => {
    fetchReminders();
  }, []);

  const fetchReminders = async () => {
    try {
      setLoading(true);
      const response = await api.get('/admin/reminders');
      setReminders(response.data);
    } catch (error) {
      console.error('Error fetching reminders:', error);
    } finally {
      setLoading(false);
    }
  };

  const handleCreateReminder = async () => {
    try {
      await api.post('/admin/reminders', reminderForm);
      setShowCreateModal(false);
      setReminderForm({ title: '', description: '', dueDate: '', priority: 'medium' });
      fetchReminders();
    } catch (error) {
      console.error('Error creating reminder:', error);
    }
  };

  const handleUpdateStatus = async (reminderId, status) => {
    try {
      await api.patch(`/admin/reminders/${reminderId}/status`, { status });
      fetchReminders();
    } catch (error) {
      console.error('Error updating reminder status:', error);
    }
  };

  const handleDeleteReminder = async (reminderId) => {
    if (window.confirm('Are you sure you want to delete this reminder?')) {
      try {
        await api.delete(`/admin/reminders/${reminderId}`);
        fetchReminders();
      } catch (error) {
        console.error('Error deleting reminder:', error);
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading reminders...</p>
        </div>
      </div>
    );
  }

  return (
    <PageLayout
      sidebarComponent={FixedSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        reminders
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img 
            src="/Crewdex.png?v=1" 
            alt="Crewdex Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Reminders Management</h1>
        </div>
      }
    >
            {/* Header Actions */}
            <div className="mb-3 flex flex-col sm:flex-row sm:justify-between sm:items-center gap-3">
              <div>
                <h2 className="text-base font-bold text-gray-900">All Reminders</h2>
                <p className="text-xs text-gray-600">Manage your internal reminders and tasks</p>
              </div>
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center justify-center px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-sm sm:text-base w-full sm:w-auto"
              >
                <Plus className="h-4 w-4 mr-2" />
                Add Reminder
              </button>
            </div>

            {/* Reminders Table */}
            <Card>
              <Table
                columns={[
                  {
                    key: 'title',
                    label: 'Title',
                    sortable: true,
                    render: (value, row) => (
                      <div className="font-medium text-gray-900">{value}</div>
                    )
                  },
                  {
                    key: 'description',
                    label: 'Description',
                    sortable: true,
                    render: (value, row) => (
                      <div className="text-sm text-gray-600 max-w-xs truncate" title={value}>
                        {value || '-'}
                      </div>
                    )
                  },
                  {
                    key: 'priority',
                    label: 'Priority',
                    sortable: true,
                    render: (value, row) => (
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${PRIORITY_COLORS[value] || PRIORITY_COLORS.medium}`}>
                        {value || 'medium'}
                      </span>
                    )
                  },
                  {
                    key: 'status',
                    label: 'Status',
                    sortable: true,
                    render: (value, row) => (
                      <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[value] || STATUS_COLORS.pending}`}>
                        {value || 'pending'}
                      </span>
                    )
                  },
                  {
                    key: 'dueDate',
                    label: 'Due Date',
                    sortable: true,
                    render: (value, row) => (
                      <div className="flex items-center text-sm text-gray-600">
                        <Calendar className="h-4 w-4 mr-1" />
                        {value ? new Date(value).toLocaleDateString() : '-'}
                      </div>
                    )
                  },
                  {
                    key: 'crewId',
                    label: 'Crew/Client',
                    sortable: false,
                    render: (value, row) => {
                      if (value && value.fullName) {
                        return <span className="text-sm text-gray-600">Crew: {value.fullName}</span>;
                      }
                      if (row.clientId && row.clientId.companyName) {
                        return <span className="text-sm text-gray-600">Client: {row.clientId.companyName}</span>;
                      }
                      return <span className="text-sm text-gray-400">-</span>;
                    }
                  },
                  {
                    key: 'actions',
                    label: 'Actions',
                    sortable: false,
                    align: 'right',
                    render: (value, row) => (
                      <div className="flex items-center justify-end space-x-2">
                        {row.status === 'pending' && (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleUpdateStatus(row._id, 'completed');
                              }}
                              className="p-2 text-green-600 hover:text-green-800 hover:bg-green-50 rounded transition-colors"
                              title="Mark as completed"
                            >
                              <Check className="h-4 w-4" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleUpdateStatus(row._id, 'cancelled');
                              }}
                              className="p-2 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded transition-colors"
                              title="Cancel"
                            >
                              <X className="h-4 w-4" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteReminder(row._id);
                          }}
                          className="p-2 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                          title="Delete"
                        >
                          <X className="h-4 w-4" />
                        </button>
                      </div>
                    )
                  }
                ]}
                data={reminders}
                emptyMessage={
                  <div className="text-center py-12">
                    <Calendar className="mx-auto h-12 w-12 text-gray-400" />
                    <h3 className="mt-2 text-sm font-medium text-gray-900">No reminders</h3>
                    <p className="mt-1 text-sm text-gray-500">Get started by creating a new reminder.</p>
                  </div>
                }
                headerBgColor="#00AADB"
              />
            </Card>

      {/* Create Reminder Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-gray-600 bg-opacity-50 overflow-y-auto h-full w-full z-50">
          <div className="relative top-20 mx-auto p-5 border w-96 shadow-lg rounded-md bg-white">
            <div className="mt-3">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-base font-medium text-gray-900">Add New Reminder</h3>
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>
              
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Title</label>
                  <input
                    type="text"
                    value={reminderForm.title}
                    onChange={(e) => setReminderForm(prev => ({ ...prev, title: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    placeholder="Enter reminder title"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Description</label>
                  <textarea
                    value={reminderForm.description}
                    onChange={(e) => setReminderForm(prev => ({ ...prev, description: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                    rows="3"
                    placeholder="Enter reminder description"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Due Date</label>
                  <input
                    type="datetime-local"
                    value={reminderForm.dueDate}
                    onChange={(e) => setReminderForm(prev => ({ ...prev, dueDate: e.target.value }))}
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">Priority</label>
                  <Dropdown
                    value={reminderForm.priority}
                    onChange={(value) => setReminderForm(prev => ({ ...prev, priority: value }))}
                    placeholder="Select priority"
                    options={[
                      { label: 'Low', value: 'low' },
                      { label: 'Medium', value: 'medium' },
                      { label: 'High', value: 'high' },
                      { label: 'Urgent', value: 'urgent' }
                    ]}
                    className="w-full"
                  />
                </div>
              </div>

              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={() => setShowCreateModal(false)}
                  className="px-4 py-2 bg-gray-300 text-gray-700 rounded-lg hover:bg-gray-400"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCreateReminder}
                  className="px-4 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700"
                >
                  Create Reminder
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </PageLayout>
  );
};

const RemindersManagement = () => {
  return <RemindersManagementContent />;
};

export default RemindersManagement;
