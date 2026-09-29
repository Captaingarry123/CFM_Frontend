import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useNotifications } from '../contexts/NotificationContext';
import { useNavigate, useLocation } from 'react-router-dom';
import ClientSidebar from '../components/ClientSidebar';
import PageLayout from '../components/PageLayout';
import { useSidebar } from '../contexts/SidebarContext';
import ReplyModal from '../components/ReplyModal';
import '../components/PageLayout.css';
import toast from 'react-hot-toast';
import styles from './ClientNotifications.module.css';
// Common Components
import { Loading, Card, Badge, Button, Dropdown } from '../components/common';
import { 
  Bell, 
  Check, 
  CheckCheck, 
  Trash2, 
  AlertCircle,
  Info,
  CheckCircle,
  AlertTriangle,
  Clock,
  Filter,
  FileText,
  MessageSquare,
  Send
} from 'lucide-react';
import { api } from '../utils/api';
import { appConfirm } from '../utils/appDialog';

const ClientNotificationsContent = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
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

  const [filter, setFilter] = useState('all');
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyingToMessage, setReplyingToMessage] = useState(null);

  // Check if we're on the fleet notifications page (Activity & Updates)
  const isFleetNotifications = location.pathname === '/client/my-fleet/notifications';

  useEffect(() => {
    fetchNotifications(filter === 'unread');
  }, [fetchNotifications, filter]);

  const handleReplyClick = (e, notification) => {
    e.stopPropagation();
    setReplyingToMessage(notification);
    setShowReplyModal(true);
  };

  const handleReplySent = () => {
    // Refresh notifications after reply is sent
    fetchNotifications(filter === 'unread');
  };

  const filteredNotifications = notifications.filter(notif => {
    // If on fleet notifications page, only show Crew Visual Planner related notifications
    if (isFleetNotifications) {
      // Filter for planner-related notifications:
      // - relatedType === 'assignment' (rotation notifications)
      // - actionUrl contains '/planner' or '/my-fleet/planner'
      // - title contains 'Relief' or 'Visa'
      const isPlannerRelated = 
        notif.relatedType === 'assignment' ||
        (notif.actionUrl && (
          notif.actionUrl.includes('/planner') || 
          notif.actionUrl.includes('/my-fleet/planner')
        )) ||
        (notif.title && (
          notif.title.includes('Relief') ||
          notif.title.includes('Visa') ||
          notif.title.includes('Relief Crew') ||
          notif.title.includes('Visa Process')
        ));
      
      if (!isPlannerRelated) return false;
    }
    
    // Apply read/unread filter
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
    if (await appConfirm('Are you sure you want to delete this notification?')) {
      await deleteNotification(notificationId);
      toast.success('Notification deleted');
    }
  };

  const handleDeleteAllRead = async () => {
    if (await appConfirm('Are you sure you want to delete all read notifications?')) {
      await deleteAllRead();
      toast.success('All read notifications deleted');
    }
  };

  const handleApprove = async (notificationId, e) => {
    e.preventDefault();
    e.stopPropagation();
    console.log('[APPROVE] Button clicked for notification:', notificationId);
    
    if (!await appConfirm('Are you sure you want to approve and send this notification to admin?')) {
      return;
    }

    try {
      console.log('[APPROVE] Sending approval request...');
      await api.post(`/client/planner/notification/${notificationId}/approve`);
      toast.success('Notification approved and sent to admin successfully');
      fetchNotifications(filter === 'unread');
    } catch (error) {
      console.error('Error approving notification:', error);
      toast.error(error.response?.data?.message || 'Failed to approve notification');
    }
  };

  const handleNotificationClick = (notification) => {
    console.log('[NOTIFICATION CLICK] Notification clicked:', notification);
    console.log('[NOTIFICATION CLICK] Action URL:', notification.actionUrl);
    console.log('[NOTIFICATION CLICK] Metadata:', notification.metadata);
    
    // If notification is pending and we're on Activity & Updates page, don't navigate
    // User should approve first
    if (isFleetNotifications && notification.metadata?.status === 'pending') {
      // Just mark as read if unread, but don't navigate
      if (!notification.isRead) {
        markAsRead(notification._id);
      }
      return;
    }
    
    if (!notification.isRead) {
      markAsRead(notification._id);
    }
    
    if (notification.actionUrl) {
      // If metadata has crewId, ensure it's in the URL
      let finalUrl = notification.actionUrl;
      if (notification.metadata?.crewId && !finalUrl.includes('crewId=')) {
        const separator = finalUrl.includes('?') ? '&' : '?';
        finalUrl = `${finalUrl}${separator}crewId=${notification.metadata.crewId}`;
      }
      console.log('[NOTIFICATION CLICK] Navigating to:', finalUrl);
      navigate(finalUrl);
    }
  };

  const getNotificationIcon = (type, priority) => {
    if (priority === 'urgent' || priority === 'high') return <AlertTriangle className="h-5 w-5 text-red-500" />;
    if (type === 'crew_assigned' || type === 'crew_swapped') return <CheckCircle className="h-5 w-5 text-green-500" />;
    if (type === 'contract_upload_request') return <FileText className="h-5 w-5 text-blue-500" />;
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
      sidebarComponent={ClientSidebar}
      sidebarProps={{
        sidebarOpen,
        setSidebarOpen,
        user,
        logout,
        notifications: []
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
            <h1 className="text-lg sm:text-xl lg:text-2xl font-bold text-gray-900">
              {isFleetNotifications ? 'Activity & Updates' : 'Notifications'}
            </h1>
            {/* <p className="text-sm sm:text-base text-gray-600 mt-1 sm:mt-2">
              {unreadCount > 0 ? `${unreadCount} unread notification${unreadCount > 1 ? 's' : ''}` : 'All caught up!'}
            </p> */}
          </div>
          <div className={styles.headerActions}>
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
          <div className={styles.filterContainer}>
            <button
              className={`${styles.filterButton} ${filter === 'all' ? styles.active : ''}`}
              onClick={() => setFilter('all')}
            >
              <Filter className="h-4 w-4" />
              <span>All</span>
              <span>({notifications.length})</span>
            </button>
            <button
              className={`${styles.filterButton} ${filter === 'unread' ? styles.active : ''}`}
              onClick={() => setFilter('unread')}
            >
              <span>Unread</span>
              <span>({unreadCount})</span>
            </button>
            <button
              className={`${styles.filterButton} ${filter === 'read' ? styles.active : ''}`}
              onClick={() => setFilter('read')}
            >
              <span>Read</span>
              <span>({notifications.length - unreadCount})</span>
            </button>
          </div>

          {/* Notifications List */}
          {loading ? (
            <Loading message="Loading notifications..." />
          ) : filteredNotifications.length === 0 ? (
            <div className={styles.emptyState}>
              <Bell className={`${styles.emptyStateIcon} h-12 w-12 sm:h-16 sm:w-16`} />
              <h3 className={styles.emptyStateTitle}>No {isFleetNotifications ? 'activity' : 'notifications'}</h3>
              <p className={styles.emptyStateMessage}>
                {isFleetNotifications 
                  ? (filter === 'unread' 
                      ? "You're all caught up! No unread activity updates." 
                      : "You don't have any fleet activity updates yet.")
                  : (filter === 'unread' 
                      ? "You're all caught up! No unread notifications." 
                      : "You don't have any notifications yet.")}
              </p>
            </div>
          ) : (
            <div className={`${styles.notificationsList} space-y-3`}>
              {filteredNotifications.map((notification) => {
                // Debug: Check if reply button should show
                const shouldShowReply = user?.isStaff && notification.type === 'message';
                
                // Debug logging
                if (notification.type === 'message') {
                  console.log('[NOTIFICATIONS] Message notification:', {
                    id: notification._id,
                    type: notification.type,
                    recipientType: notification.recipientType,
                    parentMessageId: notification.parentMessageId,
                    userIsStaff: user?.isStaff,
                    shouldShowReply
                  });
                }
                
                return (
                <div
                  key={notification._id}
                  className={`${styles.notificationCard} ${!notification.isRead ? styles.unread : ''}`}
                  onClick={(e) => {
                    console.log('[CARD CLICK] Target:', e.target);
                    console.log('[CARD CLICK] TagName:', e.target.tagName);
                    console.log('[CARD CLICK] Closest button:', e.target.closest('button'));
                    console.log('[CARD CLICK] Closest [data-action-area]:', e.target.closest('[data-action-area]'));
                    console.log('[CARD CLICK] Has bg-yellow-100:', e.target.closest('.bg-yellow-100'));
                    
                    // Don't navigate if clicking on:
                    // 1. Action buttons area
                    // 2. Approve button
                    // 3. Pending Approval badge (for pending notifications in Activity & Updates)
                    // 4. Any button element
                    if (e.target.closest('[data-action-area]') ||
                        e.target.closest('[data-approve-button]') ||
                        e.target.closest('button') ||
                        e.target.closest('[role="button"]') ||
                        e.target.tagName === 'BUTTON' ||
                        e.target.closest('.bg-green-600') ||
                        e.target.closest('svg')?.closest('button') ||
                        (isFleetNotifications && notification.metadata?.status === 'pending' && 
                         (e.target.closest('.bg-yellow-100') || e.target.classList.contains('bg-yellow-100')))) {
                      console.log('[CARD CLICK] Prevented navigation - clicked on button/actions/badge');
                      return;
                    }
                    console.log('[CARD CLICK] Proceeding with navigation');
                    handleNotificationClick(notification);
                  }}
                >
                  <div className={styles.notificationContent}>
                    <div className={styles.notificationMain}>
                      <div className="flex items-center gap-2 mb-1 flex-wrap">
                        <h3 className={`${styles.notificationTitle} ${!notification.isRead ? styles.unread : styles.read}`}>
                          {notification.title}
                        </h3>
                        {!notification.isRead && (
                          <span className={styles.unreadDot}></span>
                        )}
                        {notification.metadata?.status === 'approved' && (
                          <Badge className="bg-green-100 text-green-800 text-xs px-2 py-0.5">
                            <CheckCircle className="h-3 w-3 mr-1" />
                            Approved
                          </Badge>
                        )}
                        {notification.metadata?.status === 'pending' && isFleetNotifications && (
                          <Badge 
                            className="bg-yellow-100 text-yellow-800 text-xs px-2 py-0.5"
                            onClick={(e) => {
                              e.stopPropagation();
                              e.preventDefault();
                            }}
                            style={{ pointerEvents: 'none', cursor: 'default' }}
                          >
                            <Clock className="h-3 w-3 mr-1" />
                            Pending Approval
                          </Badge>
                        )}
                      </div>
                      <p className={styles.notificationMessage}>{notification.message}</p>
                      <div className={styles.notificationMeta}>
                        <span className={styles.notificationMetaItem}>
                          <Clock className="h-3 w-3" />
                          {formatDate(notification.createdAt)}
                        </span>
                      </div>
                    </div>
                    <div 
                      className={styles.notificationActions}
                      data-action-area="true"
                      onClick={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                      }}
                      onMouseDown={(e) => {
                        e.stopPropagation();
                        e.preventDefault();
                      }}
                    >
                      {/* Show approve button for pending notifications in Activity & Updates */}
                      {(() => {
                        const shouldShowApprove = isFleetNotifications && notification.metadata?.status === 'pending';
                        console.log('[BUTTON RENDER CHECK]', {
                          isFleetNotifications,
                          status: notification.metadata?.status,
                          shouldShowApprove,
                          notificationId: notification._id
                        });
                        return shouldShowApprove ? (
                          <button
                            type="button"
                            data-approve-button="true"
                            onClick={(e) => {
                              console.log('[APPROVE BUTTON] Click event triggered for:', notification._id);
                              e.preventDefault();
                              e.stopPropagation();
                              handleApprove(notification._id, e);
                            }}
                            onMouseDown={(e) => {
                              console.log('[APPROVE BUTTON] MouseDown event');
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            onMouseUp={(e) => {
                              e.preventDefault();
                              e.stopPropagation();
                            }}
                            className="bg-green-600 hover:bg-green-700 active:bg-green-800 text-white rounded-md px-4 py-2 flex items-center gap-2 shadow-sm hover:shadow-md transition-all duration-200 font-medium text-sm"
                            style={{ 
                              pointerEvents: 'auto', 
                              position: 'relative', 
                              zIndex: 100,
                              cursor: 'pointer',
                              border: 'none',
                              outline: 'none'
                            }}
                            title="Approve and send to admin"
                          >
                            <Send className="h-4 w-4" />
                            <span>Approve</span>
                          </button>
                        ) : null;
                      })()}
                      {/* Show reply button for staff users on messages sent TO them */}
                      {shouldShowReply && (
                        <button
                          onClick={(e) => handleReplyClick(e, notification)}
                          className={`${styles.actionButton} text-blue-600 hover:text-blue-800 border border-blue-300 rounded px-2 py-1`}
                          title="Reply to message"
                        >
                          <MessageSquare className="h-4 w-4 mr-1" />
                          <span className="text-xs">Reply</span>
                        </button>
                      )}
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
                        <Trash2 className="h-4 w-4 text-red-600" />
                      </button>
                    </div>
                  </div>
                </div>
              )})}
            </div>
          )}

      {/* Reply Modal */}
      {showReplyModal && replyingToMessage && (
        <ReplyModal
          isOpen={showReplyModal}
          onClose={() => {
            setShowReplyModal(false);
            setReplyingToMessage(null);
          }}
          messageId={replyingToMessage._id}
          originalMessage={replyingToMessage}
          onReplySent={handleReplySent}
        />
      )}
    </PageLayout>
  );
};

const ClientNotifications = () => {
  return <ClientNotificationsContent />;
};

export default ClientNotifications;

