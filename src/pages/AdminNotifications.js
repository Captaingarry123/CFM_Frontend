import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import { useNavigate } from 'react-router-dom';
import FixedSidebar from '../components/FixedSidebar';
import PageLayout from '../components/PageLayout';
import { useSidebar } from '../contexts/SidebarContext';
import '../components/PageLayout.css';
import toast from 'react-hot-toast';
import styles from './AdminNotifications.module.css';
// Common Components
import { Loading, Card, Badge, Table, TableHeader, TableFooter, Button, Dropdown, Modal, ViewModal, EditModal, DeleteModal, AddModal, Input } from '../components/common';
import { appConfirm } from '../utils/appDialog';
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
  ExternalLink
} from 'lucide-react';

const AdminNotificationsContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const { sidebarOpen, setSidebarOpen } = useSidebar();
  const {
    notifications,
    unreadCount,
    totalCount,
    loading,
    fetchNotifications,
    markAsRead,
    markAllAsRead,
    deleteNotification,
    deleteAllRead,
    deleteAll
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

  const handleDelete = async (notificationId) => {
    if (await appConfirm('Are you sure you want to delete this notification?')) {
      await deleteNotification(notificationId);
      toast.success('Notification deleted');
    }
  };

  const handleDeleteAllRead = async () => {
    if (await appConfirm('Delete all read notifications? This cannot be undone.')) {
      try {
        await deleteAllRead();
        toast.success('All read notifications deleted');
      } catch (e) {
        toast.error(e.response?.data?.message || 'Failed to delete');
      }
    }
  };

  const handleClearAll = async () => {
    if (await appConfirm('Mark all notifications as read?')) {
      try {
        await markAllAsRead();
        toast.success('All notifications marked as read');
      } catch (e) {
        toast.error(e.response?.data?.message || 'Failed to mark all as read');
      }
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
    <PageLayout
      sidebarComponent={FixedSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        reminders: []
      }}
      sidebarOpen={sidebarOpen}
      header={
        <div className="flex items-center py-3">
          <img
            src="/logo_dex.png?v=2"
            alt="DexCentral Logo"
            className="h-8 w-8 sm:h-10 sm:w-10 bg-white mr-2 sm:mr-3"
          />
          <div className="flex-1">
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900 flex items-center">
              <Bell className="h-5 w-5 sm:h-6 sm:w-6 mr-2 text-blue-600" />
              Notifications
            </h1>
            {/* <p className="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
            </p> */}
          </div>
          <div className={styles.headerActions}>
            <button
              onClick={handleClearAll}
              className={styles.markAllButton}
            >
              <CheckCheck className="h-4 w-4" />
              <span className="hidden sm:inline">Clear All</span>
              <span className="sm:hidden">Clear</span>
            </button>
            <button
              onClick={handleDeleteAllRead}
              className={styles.deleteButton}
            >
              <Trash2 className="h-4 w-4" />
              <span className="hidden sm:inline">Delete Read</span>
              <span className="sm:hidden">Delete</span>
            </button>
          </div>
        </div>
      }
    >
          {/* Filters */}

          {/* Filters */}
          <div className={styles.filterContainer}>
            <button
              className={`${styles.filterButton} ${filter === 'all' ? styles.active : ''}`}
              onClick={() => setFilter('all')}
            >
              <Filter className="h-4 w-4" />
              <span>All</span>
              <span>({Math.max(0, totalCount ?? 0)})</span>
            </button>
            <button
              className={`${styles.filterButton} ${filter === 'unread' ? styles.active : ''}`}
              onClick={() => setFilter('unread')}
            >
              <span>Unread</span>
              <span>({Math.max(0, unreadCount ?? 0)})</span>
            </button>
            <button
              className={`${styles.filterButton} ${filter === 'read' ? styles.active : ''}`}
              onClick={() => setFilter('read')}
            >
              <span>Read</span>
              <span>({Math.max(0, (totalCount ?? 0) - (unreadCount ?? 0))})</span>
            </button>
          </div>

          {/* Notifications List */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
            </div>
          ) : filteredNotifications.length === 0 ? (
            <div className={styles.emptyState}>
              <Bell className={`${styles.emptyStateIcon} h-12 w-12 sm:h-16 sm:w-16`} />
              <h3 className={styles.emptyStateTitle}>No notifications</h3>
              <p className={styles.emptyStateMessage}>
                {filter === 'unread' 
                  ? "You're all caught up! No unread notifications." 
                  : "You don't have any notifications yet."}
              </p>
            </div>
          ) : (
            <div className={`${styles.notificationsList} space-y-3`}>
              {filteredNotifications.map((notification) => (
                <div
                  key={notification._id}
                  className={`${styles.notificationCard} ${!notification.isRead ? styles.unread : ''}`}
                  onClick={(e) => handleNotificationClick(notification, e)}
                >
                  <div className={styles.notificationContent}>
                    <div className="flex items-start gap-2 sm:gap-3 flex-1 min-w-0">
                      <div className={styles.notificationIcon}>
                        {getNotificationIcon(notification.type, notification.priority)}
                      </div>
                      <div className={styles.notificationMain}>
                        <div className="flex items-center gap-2 mb-1 flex-wrap">
                          <h3 className={`${styles.notificationTitle} ${!notification.isRead ? styles.unread : styles.read}`}>
                            {notification.title}
                          </h3>
                          {!notification.isRead && (
                            <span className={styles.unreadDot}></span>
                          )}
                        </div>
                        <p className={styles.notificationMessage}>{notification.message}</p>
                        <div className={styles.notificationMeta}>
                          <span className={styles.notificationMetaItem}>
                            <Clock className="h-3 w-3" />
                            {formatDate(notification.createdAt)}
                          </span>
                          {notification.priority && (
                            <span className={`${styles.priorityBadge} ${styles[notification.priority]}`}>
                              {notification.priority}
                            </span>
                          )}
                        </div>
                      </div>
                    </div>
                    <div className={styles.notificationActions}>
                      {!notification.isRead && (
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleMarkAsRead(notification._id);
                          }}
                          className={styles.actionButton}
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
                        className={`${styles.actionButton} ${styles.delete}`}
                        title="Delete"
                      >
                        <Trash2 className="h-4 w-4 text-gray-500" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}

      {/* Notification Detail Modal - Using ViewModal */}
      <ViewModal
        isOpen={showDetailModal && !!selectedNotification}
        onClose={() => {
          setShowDetailModal(false);
          setSelectedNotification(null);
        }}
        title={
          selectedNotification ? (
            <div className="flex items-center space-x-3">
              {getNotificationIcon(selectedNotification.type, selectedNotification.priority)}
              <span>Notification Details</span>
            </div>
          ) : 'Notification Details'
        }
        size="lg"
        footer={
          selectedNotification && selectedNotification.actionUrl ? (
            <div className="flex justify-end space-x-2">
              <Button
                variant="primary"
                onClick={handleNavigateToAction}
              >
                <ExternalLink className="h-4 w-4 mr-2" />
                Go to Action
              </Button>
            </div>
          ) : null
        }
      >
        {selectedNotification && (
          <div className="space-y-4">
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
        )}
      </ViewModal>
    </PageLayout>
  );
};

const AdminNotifications = () => {
  return <AdminNotificationsContent />;
};

export default AdminNotifications;

