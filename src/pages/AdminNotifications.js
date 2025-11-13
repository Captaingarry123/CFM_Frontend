import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import { useNavigate } from 'react-router-dom';
import FixedSidebar from '../components/FixedSidebar';
import { useSidebar } from '../contexts/SidebarContext';
import '../components/PageLayout.css';
import toast from 'react-hot-toast';
import { 
  Bell, 
  Check, 
  CheckCheck, 
  Trash2, 
  X,
  AlertCircle,
  Info,
  CheckCircle,
  AlertTriangle,
  Clock,
  Filter,
  Eye,
  ExternalLink
} from 'lucide-react';

const AdminNotificationsContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const {
    notifications,
    unreadCount,
    loading,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllRead
  } = useNotifications();

  const [filter, setFilter] = useState('all'); // all, unread, read
  const [selectedNotifications, setSelectedNotifications] = useState([]);
  const [selectedNotification, setSelectedNotification] = useState(null);
  const [showDetailModal, setShowDetailModal] = useState(false);

  useEffect(() => {
    fetchNotifications(filter === 'unread');
  }, [fetchNotifications, filter]);

  const filteredNotifications = notifications.filter(notif => {
    if (filter === 'unread') return !notif.isRead;
    if (filter === 'read') return notif.isRead;
    return true;
  });

  const handleMarkAsRead = async (notificationId) => {
    await markAsRead(notificationId);
    toast.success('Notification marked as read');
  };

  const handleMarkAllAsRead = async () => {
    await markAllAsRead();
    toast.success('All notifications marked as read');
  };

  const handleDelete = async (notificationId) => {
    if (window.confirm('Are you sure you want to delete this notification?')) {
      await deleteNotification(notificationId);
      toast.success('Notification deleted');
    }
  };

  const handleDeleteAllRead = async () => {
    if (window.confirm('Are you sure you want to delete all read notifications?')) {
      await deleteAllRead();
      toast.success('All read notifications deleted');
    }
  };

  const handleNotificationClick = (notification, e) => {
    // Prevent navigation if clicking on action buttons
    if (e && (e.target.closest('button') || e.target.closest('svg') || e.target.closest('[role="button"]'))) {
      return;
    }
    
    // Mark as read on click
    if (!notification.isRead) {
      markAsRead(notification._id);
    }
    
    // Show notification details in modal instead of navigating
    setSelectedNotification(notification);
    setShowDetailModal(true);
  };

  const handleViewDetails = (notification, e) => {
    e.stopPropagation();
    
    // Mark as read if not already read
    if (!notification.isRead) {
      markAsRead(notification._id);
    }
    
    // Show notification details in modal
    setSelectedNotification(notification);
    setShowDetailModal(true);
  };

  const handleNavigateToAction = () => {
    if (selectedNotification && selectedNotification.actionUrl) {
      navigate(selectedNotification.actionUrl);
      setShowDetailModal(false);
    }
  };

  const getNotificationIcon = (type, priority) => {
    if (priority === 'urgent') return <AlertTriangle className="h-5 w-5 text-red-500" />;
    if (type === 'crew_assigned' || type === 'crew_swapped') return <CheckCircle className="h-5 w-5 text-green-500" />;
    if (type === 'crew_registration') return <Info className="h-5 w-5 text-blue-500" />;
    return <Bell className="h-5 w-5 text-gray-500" />;
  };

  const formatDate = (date) => {
    if (!date) return '';
    const d = new Date(date);
    const now = new Date();
    const diff = now - d;
    const minutes = Math.floor(diff / 60000);
    const hours = Math.floor(minutes / 60);
    const days = Math.floor(hours / 24);

    if (minutes < 1) return 'Just now';
    if (minutes < 60) return `${minutes}m ago`;
    if (hours < 24) return `${hours}h ago`;
    if (days < 7) return `${days}d ago`;
    return d.toLocaleDateString();
  };

  return (
    <div className="flex h-screen bg-gray-50 overflow-hidden">
      <FixedSidebar 
        sidebarOpen={sidebarOpen} 
        setSidebarOpen={setSidebarOpen} 
        user={user} 
        logout={logout} 
      />
      
      <div className={`flex-1 flex flex-col transition-all duration-300 ${
        sidebarOpen ? 'lg:ml-64 ml-0' : 'lg:ml-16 ml-0'
      }`}>
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 lg:p-6">
          {/* Header */}
          <div className="mb-4 sm:mb-6">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 sm:gap-4">
              <div>
                <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 flex items-center">
                  <Bell className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-blue-600" />
                  Notifications
                </h1>
                <p className="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2">
                  {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-2 w-full sm:w-auto">
                {unreadCount > 0 && (
                  <button
                    onClick={handleMarkAllAsRead}
                    className="px-3 sm:px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 flex items-center justify-center gap-2 text-sm sm:text-base transition-colors"
                  >
                    <CheckCheck className="h-4 w-4" />
                    <span className="hidden sm:inline">Mark All Read</span>
                    <span className="sm:hidden">Mark All</span>
                  </button>
                )}
                <button
                  onClick={handleDeleteAllRead}
                  className="px-3 sm:px-4 py-2 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 flex items-center justify-center gap-2 text-sm sm:text-base transition-colors"
                >
                  <Trash2 className="h-4 w-4" />
                  <span className="hidden sm:inline">Delete Read</span>
                  <span className="sm:hidden">Delete</span>
                </button>
              </div>
            </div>
          </div>

          {/* Filters */}
          <div className="mb-4 sm:mb-6 flex flex-wrap gap-2">
            <button
              onClick={() => setFilter('all')}
              className={`px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm sm:text-base transition-colors ${
                filter === 'all' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              <Filter className="h-4 w-4" />
              <span>All</span>
              <span>({notifications.length})</span>
            </button>
            <button
              onClick={() => setFilter('unread')}
              className={`px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm sm:text-base transition-colors ${
                filter === 'unread' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              <span>Unread</span>
              <span>({unreadCount})</span>
            </button>
            <button
              onClick={() => setFilter('read')}
              className={`px-3 sm:px-4 py-2 rounded-lg flex items-center gap-2 text-sm sm:text-base transition-colors ${
                filter === 'read' 
                  ? 'bg-blue-600 text-white' 
                  : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
              }`}
            >
              <span>Read</span>
              <span>({notifications.length - unreadCount})</span>
            </button>
          </div>

          {/* Notifications List */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className="bg-white rounded-lg shadow p-6 sm:p-12 text-center">
              <Bell className="h-12 w-12 sm:h-16 sm:w-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">No notifications</h3>
              <p className="text-sm sm:text-base text-gray-600">
                {filter === 'unread' 
                  ? "You're all caught up! No unread notifications." 
                  : "You don't have any notifications yet."}
              </p>
            </div>
          ) : (
            <div className="space-y-3">
              {filteredNotifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`bg-white rounded-lg shadow p-3 sm:p-4 cursor-pointer transition-all hover:shadow-md ${
                    !notification.isRead ? 'border-l-4 border-blue-600' : ''
                  }`}
                  onClick={(e) => handleNotificationClick(notification, e)}
                >
                  <div className="flex items-start justify-between gap-2 sm:gap-3">
                    <div className="flex items-start gap-2 sm:gap-3 flex-1 min-w-0">
                      <div className="flex-shrink-0 mt-0.5">
                        {getNotificationIcon(notification.type, notification.priority)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className={`font-semibold text-sm sm:text-base break-words ${!notification.isRead ? 'text-gray-900' : 'text-gray-600'}`}>
                            {notification.title}
                          </h3>
                          {!notification.isRead && (
                            <span className="h-2 w-2 bg-blue-600 rounded-full flex-shrink-0"></span>
                          )}
                        </div>
                        <p className="text-gray-600 text-xs sm:text-sm mb-2 break-words">{notification.message}</p>
                        <div className="flex flex-wrap items-center gap-2 sm:gap-4 text-xs text-gray-500">
                          <span className="flex items-center gap-1">
                            <Clock className="h-3 w-3" />
                            {formatDate(notification.createdAt)}
                          </span>
                          {notification.priority && (
                            <span className={`px-2 py-0.5 rounded text-xs ${
                              notification.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                              notification.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                              notification.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                              'bg-gray-100 text-gray-700'
                            }`}>
                              {notification.priority}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-1 sm:gap-2 flex-shrink-0">
                      {notification.actionUrl && (
                        <button
                          onClick={(e) => handleViewDetails(notification, e)}
                          className="p-1.5 sm:p-2 hover:bg-blue-50 rounded-lg transition-colors"
                          title="View Details"
                        >
                          <Eye className="h-4 w-4 text-blue-600" />
                        </button>
                      )}
                      {!notification.isRead && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarkAsRead(notification._id);
                          }}
                          className="p-1.5 sm:p-2 hover:bg-gray-100 rounded-lg transition-colors"
                          title="Mark as read"
                        >
                          <Check className="h-4 w-4 text-gray-500" />
                        </button>
                      )}
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleDelete(notification._id);
                        }}
                        className="p-1.5 sm:p-2 hover:bg-red-50 rounded-lg transition-colors"
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4 text-gray-500 hover:text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Notification Detail Modal */}
      {showDetailModal && selectedNotification && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="sticky top-0 bg-gradient-to-r from-blue-600 to-blue-700 text-white px-6 py-4 rounded-t-lg flex justify-between items-center">
              <div className="flex items-center space-x-3">
                {getNotificationIcon(selectedNotification.type, selectedNotification.priority)}
                <h3 className="text-lg font-semibold">Notification Details</h3>
              </div>
              <button
                onClick={() => {
                  setShowDetailModal(false);
                  setSelectedNotification(null);
                }}
                className="text-white hover:text-gray-200 transition-colors"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            
            <div className="p-6 space-y-4">
              <div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {selectedNotification.title}
                </h4>
                <p className="text-gray-700 text-sm mb-4">
                  {selectedNotification.message}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="text-gray-500">Type:</span>
                  <span className="ml-2 text-gray-900 capitalize">
                    {selectedNotification.type?.replace('_', ' ') || 'N/A'}
                  </span>
                </div>
                {selectedNotification.priority && (
                  <div>
                    <span className="text-gray-500">Priority:</span>
                    <span className={`ml-2 px-2 py-1 rounded text-xs ${
                      selectedNotification.priority === 'urgent' ? 'bg-red-100 text-red-700' :
                      selectedNotification.priority === 'high' ? 'bg-orange-100 text-orange-700' :
                      selectedNotification.priority === 'medium' ? 'bg-yellow-100 text-yellow-700' :
                      'bg-gray-100 text-gray-700'
                    }`}>
                      {selectedNotification.priority}
                    </span>
                  </div>
                )}
                <div>
                  <span className="text-gray-500">Status:</span>
                  <span className={`ml-2 ${selectedNotification.isRead ? 'text-green-600' : 'text-blue-600'}`}>
                    {selectedNotification.isRead ? 'Read' : 'Unread'}
                  </span>
                </div>
                <div>
                  <span className="text-gray-500">Date:</span>
                  <span className="ml-2 text-gray-900">
                    {formatDate(selectedNotification.createdAt)}
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

const AdminNotifications = () => {
  return <AdminNotificationsContent />;
};

export default AdminNotifications;

