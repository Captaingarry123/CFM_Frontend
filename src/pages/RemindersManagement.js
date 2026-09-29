import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import { api } from '../utils/api';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import PageLayout from '../components/PageLayout';
import '../components/PageLayout.css';
import { Loading, Card, Badge, Table, Button, Dropdown, EditModal, Input } from '../components/common';
import toast from 'react-hot-toast';
import { appConfirm } from '../utils/appDialog';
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
      if (!reminderForm.title.trim()) {
        toast.error('Title is required');
        return;
      }
      await api.post('/admin/reminders', reminderForm);
      toast.success('Reminder created successfully');
      setShowCreateModal(false);
      setReminderForm({ title: '', description: '', dueDate: '', priority: 'medium' });
      fetchReminders();
    } catch (error) {
      console.error('Error creating reminder:', error);
      toast.error(error.response?.data?.message || 'Error creating reminder');
    }
  };

  const handleUpdateStatus = async (reminderId, status) => {
    try {
      await api.patch(`/admin/reminders/${reminderId}/status`, { status });
      toast.success(`Reminder marked as ${status}`);
      fetchReminders();
    } catch (error) {
      console.error('Error updating reminder status:', error);
      toast.error(error.response?.data?.message || 'Error updating reminder status');
    }
  };

  const handleDeleteReminder = async (reminderId) => {
    if (await appConfirm('Are you sure you want to delete this reminder?')) {
      try {
        await api.delete(`/admin/reminders/${reminderId}`);
        toast.success('Reminder deleted successfully');
        fetchReminders();
      } catch (error) {
        console.error('Error deleting reminder:', error);
        toast.error(error.response?.data?.message || 'Error deleting reminder');
      }
    }
  };

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  if (loading) {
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
              src="/logo_dex.png?v=2" 
              alt="DexCentral Logo" 
              className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
            />
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Reminders Management</h1>
          </div>
        }
      >
        <Loading message="Loading reminders..." />
      </PageLayout>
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
            src="/logo_dex.png?v=2" 
            alt="DexCentral Logo" 
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">Reminders Management</h1>
        </div>
      }
      className="reminders-management-container page-layout-stable"
    >
            {/* Header Actions */}
            <div className="mb-3 flex flex-col sm:flex-row sm:justify-end sm:items-center gap-2">
              <button
                onClick={() => setShowCreateModal(true)}
                className="flex items-center justify-center px-3 py-2 bg-primary-600 text-white rounded-lg hover:bg-primary-700 text-xs sm:text-sm w-full sm:w-auto ml-auto sm:ml-0 transition-colors"
              >
                <Plus className="h-3 w-3 mr-1.5" />
                Add Reminder
              </button>
            </div>

            {/* Reminders Table */}
            <Card>
              <div className="px-4 py-2 border-b border-gray-200">
                <h3 className="text-sm font-medium text-gray-900">Reminders</h3>
              </div>
              <div
                className="overflow-y-auto"
                style={{ maxHeight: 'calc(100vh - 260px)' }}
              >
                <Table
                columns={[
                  {
                    key: 'title',
                    label: 'Title',
                    sortable: true,
                    render: (value, row) => (
                      <div className="font-medium text-gray-900 text-xs">{value}</div>
                    )
                  },
                  {
                    key: 'description',
                    label: 'Description',
                    sortable: true,
                    render: (value, row) => (
                      <div className="text-xs text-gray-600 max-w-xs truncate" title={value}>
                        {value || '-'}
                      </div>
                    )
                  },
                  {
                    key: 'priority',
                    label: 'Priority',
                    sortable: true,
                    render: (value, row) => (
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium ${PRIORITY_COLORS[value] || PRIORITY_COLORS.medium}`}>
                        {value || 'medium'}
                      </span>
                    )
                  },
                  {
                    key: 'status',
                    label: 'Status',
                    sortable: true,
                    render: (value, row) => (
                      <span className={`inline-flex items-center px-1.5 py-0.5 rounded-full text-xs font-medium ${STATUS_COLORS[value] || STATUS_COLORS.pending}`}>
                        {value || 'pending'}
                      </span>
                    )
                  },
                  {
                    key: 'dueDate',
                    label: 'Due Date',
                    sortable: true,
                    render: (value, row) => (
                      <div className="flex items-center text-xs text-gray-600">
                        <Calendar className="h-3 w-3 mr-1" />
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
                        return <span className="text-xs text-gray-600">Crew: {value.fullName}</span>;
                      }
                      if (row.clientId && row.clientId.companyName) {
                        return <span className="text-xs text-gray-600">Client: {row.clientId.companyName}</span>;
                      }
                      return <span className="text-xs text-gray-400">-</span>;
                    }
                  },
                  {
                    key: 'actions',
                    label: 'Actions',
                    sortable: false,
                    align: 'right',
                    render: (value, row) => (
                      <div className="flex items-center justify-end space-x-1">
                        {row.status === 'pending' && (
                          <>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleUpdateStatus(row._id, 'completed');
                              }}
                              className="p-1 text-green-600 hover:text-green-800 hover:bg-green-50 rounded transition-colors"
                              title="Mark as completed"
                            >
                              <Check className="h-3 w-3" />
                            </button>
                            <button
                              onClick={(e) => {
                                e.stopPropagation();
                                handleUpdateStatus(row._id, 'cancelled');
                              }}
                              className="p-1 text-gray-600 hover:text-gray-800 hover:bg-gray-50 rounded transition-colors"
                              title="Cancel"
                            >
                              <X className="h-3 w-3" />
                            </button>
                          </>
                        )}
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDeleteReminder(row._id);
                          }}
                          className="p-1 text-red-600 hover:text-red-800 hover:bg-red-50 rounded transition-colors"
                          title="Delete"
                        >
                          <X className="h-3 w-3" />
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
              </div>
            </Card>

      {/* Create Reminder Modal - Using EditModal */}
      <EditModal
        isOpen={showCreateModal}
        onClose={() => {
          setShowCreateModal(false);
          setReminderForm({ title: '', description: '', dueDate: '', priority: 'medium' });
        }}
        onSave={handleCreateReminder}
        title="Add New Reminder"
        size="md"
        saveLabel="Create Reminder"
        saveIcon={<Plus className="h-3 w-3 inline mr-1" />}
      >
        <div className="space-y-3">
          <div>
            <Input
              label="Title"
              type="text"
              value={reminderForm.title}
              onChange={(e) => setReminderForm(prev => ({ ...prev, title: e.target.value }))}
              placeholder="Enter reminder title"
              required
            />
          </div>
          <div>
            <label className="block text-xs font-medium text-gray-700 mb-1.5">Description</label>
            <textarea
              value={reminderForm.description}
              onChange={(e) => setReminderForm(prev => ({ ...prev, description: e.target.value }))}
              className="w-full px-3 py-2 text-sm border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary-500"
              rows="3"
              placeholder="Enter reminder description"
            />
          </div>
          <div>
            <Input
              label="Due Date"
              type="datetime-local"
              value={reminderForm.dueDate}
              onChange={(e) => setReminderForm(prev => ({ ...prev, dueDate: e.target.value }))}
            />
          </div>
          <div>
            <Dropdown
              label="Priority"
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
      </EditModal>
    </PageLayout>
  );
};

const RemindersManagement = () => {
  return <RemindersManagementContent />;
};

export default RemindersManagement;
