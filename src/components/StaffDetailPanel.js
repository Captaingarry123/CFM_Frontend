import React, { useState, useEffect, useCallback } from 'react';
import {
  X,
  Users,
  CheckCircle,
  Clock,
  Calendar,
  FileText,
  MessageSquare,
  Plus,
  AlertCircle,
  Bell,
  ArrowUp,
  PlayCircle,
  PauseCircle,
  Plane,
  RotateCcw,
  UserCheck,
  Briefcase,
  FileCheck,
  AlertTriangle
} from 'lucide-react';
import { getStaffDetail, updateTask, escalateTask } from '../services/staffMonitorApi';
import { Loading, Badge, Button } from './common';
import EscalationModal from './EscalationModal';
import ReminderModal from './ReminderModal';
import MessageModal from './MessageModal';
import ReplyModal from './ReplyModal';
import { api } from '../utils/api';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';

const StaffDetailPanel = ({
  staffId,
  isOpen,
  onClose,
  onAssignTask,
  isCrewingManager = false,
  isSidePanel = false, // New prop to determine if it's side-by-side or overlay
  onRefresh, // Callback to refresh panel data
  onTaskStatusChange // Callback when task status changes (to refresh parent table)
}) => {
  const [staffDetail, setStaffDetail] = useState(null);
  const [loading, setLoading] = useState(true);
  const [showEscalationModal, setShowEscalationModal] = useState(false);
  const [showReminderModal, setShowReminderModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showReplyModal, setShowReplyModal] = useState(false);
  const [replyingToMessage, setReplyingToMessage] = useState(null);
  const [messageThreads, setMessageThreads] = useState({}); // Store message threads
  const [expandedThreads, setExpandedThreads] = useState(new Set()); // Track expanded threads
  const [escalatingTaskId, setEscalatingTaskId] = useState(null);
  const [filteredActivities, setFilteredActivities] = useState(null);
  const [selectedActivityType, setSelectedActivityType] = useState('');
  const [activityDateFrom, setActivityDateFrom] = useState('');
  const [activityDateTo, setActivityDateTo] = useState('');
  const [activitySearch, setActivitySearch] = useState('');
  const { user } = useAuth();

  const applyActivityFilters = (filterType, dateFrom, dateTo, search) => {
    const type = filterType !== null && filterType !== undefined ? filterType : selectedActivityType;
    if (filterType !== null && filterType !== undefined) {
      setSelectedActivityType(filterType);
    }
    const from = dateFrom !== null && dateFrom !== undefined ? dateFrom : activityDateFrom;
    const to = dateTo !== null && dateTo !== undefined ? dateTo : activityDateTo;
    const q = search !== null && search !== undefined ? search : activitySearch;

    if (!staffDetail?.recent_activity) {
      setFilteredActivities(null);
      return;
    }

    let activities = [...staffDetail.recent_activity];
    if (type) {
      activities = activities.filter(a => (a.type === type || a.action_type === type || (a.action && a.action.includes(type))));
    }
    if (from) {
      activities = activities.filter(a => new Date(a.created_at || a.timestamp || a.date) >= new Date(from));
    }
    if (to) {
      const toDate = new Date(to);
      toDate.setHours(23, 59, 59, 999);
      activities = activities.filter(a => new Date(a.created_at || a.timestamp || a.date) <= toDate);
    }
    if (q) {
      const lower = q.toLowerCase();
      activities = activities.filter(a =>
        (a.description && a.description.toLowerCase().includes(lower)) ||
        (a.title && a.title.toLowerCase().includes(lower)) ||
        (a.action && a.action.toLowerCase().includes(lower))
      );
    }
    setFilteredActivities(activities);
  };

  const fetchStaffDetail = useCallback(async () => {
    if (!staffId) {
      console.error('[StaffDetailPanel] No staffId provided');
      return;
    }

    try {
      setLoading(true);
      const data = await getStaffDetail(staffId);
      if (data && data.profile) {
        setStaffDetail(data);
      } else {
        console.error('[StaffDetailPanel] Invalid response data:', data);
        toast.error('Invalid staff details received');
      }
    } catch (error) {
      console.error('Error fetching staff detail:', error);
      console.error('Error response:', error.response?.data);
      const errorMessage = error.response?.data?.message || error.message || 'Failed to load staff details';
      toast.error(errorMessage);
      setStaffDetail(null);
    } finally {
      setLoading(false);
    }
  }, [staffId]);

  // Lazy loading - only fetch when panel is opened and staffId is available
  useEffect(() => {
    if (isOpen && staffId) {
      fetchStaffDetail();
    } else {
      // Reset state when closed
      setStaffDetail(null);
      setLoading(true);
      setFilteredActivities(null);
      setSelectedActivityType('');
      setActivityDateFrom('');
      setActivityDateTo('');
      setActivitySearch('');
    }
  }, [isOpen, staffId, fetchStaffDetail]);

  // Expose refresh function to parent via callback
  useEffect(() => {
    if (onRefresh && typeof onRefresh === 'function') {
      // Store refresh function in parent's ref
      onRefresh(() => fetchStaffDetail());
    }
    // Cleanup: clear refresh function when component unmounts
    return () => {
      if (onRefresh && typeof onRefresh === 'function') {
        onRefresh(null);
      }
    };
  }, [onRefresh, fetchStaffDetail]);

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now - date;
    const diffMins = Math.floor(diffMs / 60000);
    const diffHours = Math.floor(diffMins / 60);
    const diffDays = Math.floor(diffHours / 24);

    if (diffMins < 1) return 'Just now';
    if (diffMins < 60) return `${diffMins} minute${diffMins > 1 ? 's' : ''} ago`;
    if (diffHours < 24) return `${diffHours} hour${diffHours > 1 ? 's' : ''} ago`;
    if (diffDays < 7) return `${diffDays} day${diffDays > 1 ? 's' : ''} ago`;
    return date.toLocaleDateString() + ' ' + date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  };

  // Format activity type to be more readable
  const formatActivityType = (activity) => {
    const actionType = activity.action_type || '';
    const type = activity.type || '';

    // If it's a notification (message or task_assigned)
    if (type === 'notification') {
      if (actionType.includes('Message:')) {
        return {
          title: 'Message Received',
          icon: MessageSquare,
          color: 'text-blue-600',
          bgColor: 'bg-blue-100'
        };
      } else if (actionType.includes('Task Assigned:')) {
        return {
          title: 'Task Assigned',
          icon: Plus,
          color: 'text-green-600',
          bgColor: 'bg-green-100'
        };
      }
    }

    // Format activity log action types
    const actionTypeLower = actionType.toLowerCase();
    if (actionTypeLower.includes('task_created') || actionTypeLower.includes('task created')) {
      return {
        title: 'Task Created',
        icon: Plus,
        color: 'text-green-600',
        bgColor: 'bg-green-100'
      };
    } else if (actionTypeLower.includes('task_completed') || actionTypeLower.includes('task completed')) {
      return {
        title: 'Task Completed',
        icon: CheckCircle,
        color: 'text-green-600',
        bgColor: 'bg-green-100'
      };
    } else if (actionTypeLower.includes('task_updated') || actionTypeLower.includes('task updated')) {
      return {
        title: 'Task Updated',
        icon: FileCheck,
        color: 'text-blue-600',
        bgColor: 'bg-blue-100'
      };
    } else if (actionTypeLower.includes('task_escalated') || actionTypeLower.includes('task escalated') || actionTypeLower.includes('escalated')) {
      return {
        title: 'Task Escalated',
        icon: AlertTriangle,
        color: 'text-red-600',
        bgColor: 'bg-red-100'
      };
    } else if (actionTypeLower.includes('shortlist')) {
      return {
        title: 'Shortlist Created',
        icon: UserCheck,
        color: 'text-purple-600',
        bgColor: 'bg-purple-100'
      };
    } else if (actionTypeLower.includes('booking') || actionTypeLower.includes('book')) {
      return {
        title: 'Booking Created',
        icon: Briefcase,
        color: 'text-teal-600',
        bgColor: 'bg-teal-100'
      };
    } else if (actionTypeLower.includes('interview')) {
      return {
        title: 'Interview Scheduled',
        icon: Calendar,
        color: 'text-purple-600',
        bgColor: 'bg-purple-100'
      };
    } else if (actionTypeLower.includes('doc') || actionTypeLower.includes('document')) {
      return {
        title: 'Document Requested',
        icon: FileText,
        color: 'text-indigo-600',
        bgColor: 'bg-indigo-100'
      };
    } else if (actionTypeLower.includes('flight')) {
      return {
        title: 'Flight Request',
        icon: Plane,
        color: 'text-sky-600',
        bgColor: 'bg-sky-100'
      };
    }

    // Default fallback
    return {
      title: actionType || 'Activity',
      icon: Clock,
      color: 'text-gray-600',
      bgColor: 'bg-gray-100'
    };
  };

  // Calculate average response time
  const calculateAvgResponseTime = () => {
    if (staffDetail?.avg_response_time) {
      return staffDetail.avg_response_time;
    }
    if (!staffDetail?.tasks_assigned || staffDetail.tasks_assigned.length === 0) {
      return 'N/A';
    }
    // Fallback calculation if backend doesn't provide it
    const completedTasks = staffDetail.tasks_assigned.filter(t => t.status === 'done' && t.createdAt && t.updatedAt);
    if (completedTasks.length === 0) {
      return 'N/A';
    }
    const totalResponseTime = completedTasks.reduce((sum, task) => {
      const responseTime = new Date(task.updatedAt) - new Date(task.createdAt);
      return sum + responseTime;
    }, 0);
    const avgMs = totalResponseTime / completedTasks.length;
    const avgHours = avgMs / (1000 * 60 * 60);
    if (avgHours < 1) {
      return `${Math.round(avgMs / (1000 * 60))} minutes`;
    }
    return `${avgHours.toFixed(1)} hours`;
  };

  // Handle task status change with optimistic UI
  const handleTaskStatusChange = async (taskId, newStatus) => {
    // Optimistic update - update UI immediately
    const previousTasks = [...(staffDetail?.tasks_assigned || [])];
    const updatedTasks = previousTasks.map(task =>
      task._id === taskId ? { ...task, status: newStatus } : task
    );

    setStaffDetail(prev => ({
      ...prev,
      tasks_assigned: updatedTasks
    }));

    try {
      await updateTask(taskId, { status: newStatus });
      toast.success('Task status updated');
      // Refresh to get latest data
      fetchStaffDetail();
      // Notify parent component to refresh staff list and KPIs
      if (onTaskStatusChange) {
        onTaskStatusChange(taskId, newStatus, staffId);
      }
    } catch (error) {
      console.error('Task status update error:', error);
      // Rollback on error
      setStaffDetail(prev => ({
        ...prev,
        tasks_assigned: previousTasks
      }));
      toast.error('Failed to update task status');
    }
  };

  // Handle escalate
  const handleEscalate = async (taskId, escalationData) => {
    try {
      await escalateTask(taskId, escalationData);
      toast.success('Task escalated successfully');
      setShowEscalationModal(false);
      setEscalatingTaskId(null);
      fetchStaffDetail(); // Refresh
    } catch (error) {
      console.error('Escalation error:', error);
      toast.error('Failed to escalate task');
    }
  };

  // Fetch message thread
  const fetchMessageThread = async (messageId) => {
    try {
      const response = await api.get(`/notifications/${messageId}/thread`);
      setMessageThreads(prev => ({
        ...prev,
        [messageId]: response.data.thread
      }));
    } catch (error) {
      console.error('Error fetching message thread:', error);
      toast.error('Failed to load message thread');
    }
  };

  // Handle reply button click
  const handleReplyClick = (message) => {
    setReplyingToMessage(message);
    setShowReplyModal(true);
  };

  // Handle reply sent
  const handleReplySent = () => {
    if (replyingToMessage) {
      // Refresh the thread
      fetchMessageThread(replyingToMessage._id);
      // Refresh staff detail to show new reply in activity
      fetchStaffDetail();
    }
  };

  // Toggle thread expansion
  const toggleThread = async (messageId) => {
    const newExpanded = new Set(expandedThreads);
    if (newExpanded.has(messageId)) {
      newExpanded.delete(messageId);
    } else {
      newExpanded.add(messageId);
      // Fetch thread if not already loaded
      if (!messageThreads[messageId]) {
        await fetchMessageThread(messageId);
      }
    }
    setExpandedThreads(newExpanded);
  };

  // Render activity item with reply functionality
  const renderActivityItem = (activity, index) => {
    const activityInfo = formatActivityType(activity);
    const Icon = activityInfo.icon;
    // Check if it's a message notification (type is 'notification' and action_type includes 'Message')
    const isMessage = activity.type === 'notification' &&
      (activity.action_type?.includes('Message') || activity.action_type?.includes('message'));
    const isRootMessage = isMessage && !activity.parentMessageId;
    // Check if message was sent TO staff (staff can reply) vs FROM staff (just display)
    const isMessageToStaff = isMessage && activity.recipientType === 'staff';
    const thread = isRootMessage && messageThreads[activity._id] ? messageThreads[activity._id] : null;
    const isThreadExpanded = expandedThreads.has(activity._id);
    const isStaffUser = user?.isStaff; // Staff can reply to client messages

    return (
      <div key={activity._id || index}>
        <div className="flex gap-3 pb-3 border-b border-gray-100 last:border-0 hover:bg-gray-50 transition-colors">
          <div className="flex-shrink-0 mt-1">
            <div className={`h-8 w-8 rounded-full ${activityInfo.bgColor} flex items-center justify-center`}>
              <Icon className={`h-4 w-4 ${activityInfo.color}`} />
            </div>
          </div>
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <p className="text-sm font-medium text-gray-900">
                  {isMessage && activity.metadata?.isReply ? `Re: ${activity.title}` : activityInfo.title}
                </p>
                {activity.message && (
                  <p className="text-xs text-gray-600 mt-1">
                    {activity.message}
                  </p>
                )}
                {activity.title && activity.type === 'notification' && !activity.message && (
                  <p className="text-xs text-gray-600 mt-1">
                    {activity.title}
                  </p>
                )}
                <div className="flex items-center gap-2 mt-1">
                  <p className="text-xs text-gray-500">
                    {formatDate(activity.createdAt)}
                  </p>
                  {isMessage && activity.metadata?.senderName && (
                    <span className="text-xs text-gray-400">
                      • From: {activity.metadata.senderName}
                    </span>
                  )}
                </div>
              </div>
              {/* Show reply button only for messages sent TO staff (not replies FROM staff) */}
              {isRootMessage && isStaffUser && isMessageToStaff && (
                <div className="flex gap-2">
                  {thread && thread.length > 1 && (
                    <button
                      onClick={() => toggleThread(activity._id)}
                      className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                      title={isThreadExpanded ? 'Collapse thread' : 'View replies'}
                    >
                      <MessageSquare className="h-3 w-3" />
                      {thread.length - 1} {thread.length === 2 ? 'reply' : 'replies'}
                    </button>
                  )}
                  <button
                    onClick={() => handleReplyClick(activity)}
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1 px-2 py-1 border border-blue-300 rounded hover:bg-blue-50"
                    title="Reply to message"
                  >
                    <MessageSquare className="h-3 w-3" />
                    Reply
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Show thread replies if expanded */}
        {isRootMessage && isThreadExpanded && thread && thread.length > 1 && (
          <div className="ml-11 mt-2 space-y-2 border-l-2 border-gray-200 pl-4">
            {thread.slice(1).map((reply, replyIndex) => (
              <div key={reply._id || replyIndex} className="bg-gray-50 rounded-lg p-2">
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <p className="text-xs font-medium text-gray-700">
                      {reply.metadata?.senderName || 'Staff'}
                    </p>
                    <p className="text-xs text-gray-600 mt-1">
                      {reply.message}
                    </p>
                    <p className="text-xs text-gray-400 mt-1">
                      {formatDate(reply.createdAt)}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  };

  // Handle set reminder (mock for now)
  const handleSetReminder = async (staffId, reminderData) => {
    try {
      // This would call an API endpoint to create a reminder
      toast.success('Reminder set successfully');
      setShowReminderModal(false);
      // Refresh panel after reminder is set
      fetchStaffDetail();
    } catch (error) {
      console.error('Set reminder error:', error);
      toast.error('Failed to set reminder');
    }
  };

  // Handle message
  const handleMessage = () => {
    setShowMessageModal(true);
  };

  // Handle message sent successfully - refresh panel
  const handleMessageSent = () => {
    // Message is sent as notification, refresh to show updated activity
    fetchStaffDetail();
  };

  if (!isOpen) return null;

  // If it's a side panel (two-column layout), render without overlay
  if (isSidePanel) {
    return (
      <div className="h-full flex flex-col" style={{ overflowY: 'auto' }}>
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-gray-900">Staff Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {loading ? (
            <Loading />
          ) : staffDetail ? (
            <>
              {/* Profile Header */}
              <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                  {staffDetail.profile?.photoUrl ? (
                    <img
                      src={staffDetail.profile.photoUrl}
                      alt={staffDetail.profile?.name}
                      className="h-16 w-16 rounded-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <Users className={`h-8 w-8 text-blue-600 ${staffDetail.profile?.photoUrl ? 'hidden' : ''}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">
                    {staffDetail.profile?.name || 'N/A'}
                  </h3>
                  <p className="text-sm text-gray-600">{staffDetail.profile?.role || 'N/A'}</p>
                  <p className="text-sm text-gray-500">{staffDetail.profile?.email || 'N/A'}</p>
                  {staffDetail.profile?.created_by && (
                    <p className="text-xs text-gray-500 mt-1">
                      Created by: {staffDetail.profile.created_by === 'CFM Admin'
                        ? 'CFM Admin'
                        : staffDetail.profile.created_by_name || 'CFM Admin'}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-2">
                    <Badge
                      variant={staffDetail.profile?.isActive ? 'success' : 'danger'}
                    >
                      {staffDetail.profile?.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                    <span className="text-xs text-gray-500">
                      (Read-only)
                    </span>
                  </div>
                </div>
              </div>

              {/* KPIs Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Shortlists</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.shortlists || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Bookings</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.bookings || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Interviews</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.interviews || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Docs Requested</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.docs_requested || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Flight Requests</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.flight_requests || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Average Response Time</p>
                  <p className="text-xl font-bold text-gray-900">
                    {calculateAvgResponseTime()}
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              {isCrewingManager && (
                <div className="flex gap-2 flex-wrap">
                  <Button
                    size="sm"
                    onClick={() => onAssignTask({ staff_id: staffId })}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Assign Task
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleMessage}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Message
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      // Escalate the most urgent pending task, or first pending task
                      const pendingTasks = staffDetail.tasks_assigned?.filter(t => t.status !== 'done') || [];
                      const urgentTask = pendingTasks.find(t => t.priority === 'urgent' || t.priority === 'high');
                      const taskToEscalate = urgentTask || pendingTasks[0];
                      if (taskToEscalate) {
                        setEscalatingTaskId(taskToEscalate._id);
                        setShowEscalationModal(true);
                      } else {
                        toast.info('No pending tasks to escalate');
                      }
                    }}
                  >
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Escalate
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowReminderModal(true)}
                  >
                    <Bell className="h-4 w-4 mr-2" />
                    Set Reminder
                  </Button>
                </div>
              )}

              {/* Assigned Tasks */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-md font-semibold text-gray-900">
                    Assigned Tasks ({staffDetail.tasks_assigned?.length || 0})
                  </h4>
                  <button
                    onClick={() => fetchStaffDetail()}
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    title="Refresh tasks"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Refresh
                  </button>
                </div>
                <div className="space-y-2">
                  {staffDetail.tasks_assigned && staffDetail.tasks_assigned.length > 0 ? (
                    staffDetail.tasks_assigned.slice(0, 10).map((task) => (
                      <div
                        key={task._id}
                        className="bg-gray-50 rounded-lg p-3"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">
                              {task.type || 'Task'}
                            </p>
                            {task.description && (
                              <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                                {task.description}
                              </p>
                            )}
                            <p className="text-xs text-gray-500 mt-1">
                              Created: {formatDate(task.createdAt)}
                              {task.due_date && (
                                <span className="ml-2">
                                  | Due: {formatDate(task.due_date)}
                                </span>
                              )}
                            </p>
                            {task.priority && task.priority !== 'normal' && (
                              <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded ${task.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                                  task.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                                    'bg-gray-100 text-gray-800'
                                }`}>
                                {task.priority.toUpperCase()}
                              </span>
                            )}
                          </div>
                          <Badge
                            variant={
                              task.status === 'done'
                                ? 'success'
                                : task.status === 'in_progress'
                                  ? 'info'
                                  : 'warning'
                            }
                          >
                            {task.status}
                          </Badge>
                        </div>
                        {isCrewingManager && task.status !== 'done' && (
                          <div className="flex gap-2 mt-2 flex-wrap">
                            {task.status === 'new' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleTaskStatusChange(task._id, 'assigned')}
                              >
                                <PlayCircle className="h-3 w-3 mr-1" />
                                Assign
                              </Button>
                            )}
                            {task.status !== 'in_progress' && task.status !== 'done' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleTaskStatusChange(task._id, 'in_progress')}
                              >
                                <PlayCircle className="h-3 w-3 mr-1" />
                                Start
                              </Button>
                            )}
                            {task.status === 'in_progress' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleTaskStatusChange(task._id, 'done')}
                              >
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Complete
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setEscalatingTaskId(task._id);
                                setShowEscalationModal(true);
                              }}
                            >
                              <AlertCircle className="h-3 w-3 mr-1" />
                              Escalate
                            </Button>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No tasks assigned
                    </p>
                  )}
                </div>
              </div>

              {/* Activity Timeline */}
              <div>
                <div className="mb-2">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-md font-semibold text-gray-900">
                      Recent Activity ({filteredActivities !== null ? filteredActivities.length : (staffDetail.recent_activity?.length || 0)})
                    </h4>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => fetchStaffDetail()}
                        className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                        title="Refresh activity"
                      >
                        <RotateCcw className="h-3 w-3" />
                      </button>
                      <select
                        onChange={(e) => {
                          const filterValue = e.target.value;
                          applyActivityFilters(filterValue, activityDateFrom, activityDateTo, activitySearch);
                        }}
                        className="text-xs border border-gray-300 rounded px-2 py-1"
                        defaultValue=""
                      >
                        <option value="">All Activities</option>
                        <option value="shortlist">Shortlists</option>
                        <option value="book">Bookings</option>
                        <option value="interview">Interviews</option>
                        <option value="request_doc">Document Requests</option>
                        <option value="flight_request">Flight Requests</option>
                        <option value="task_created">Task Created</option>
                        <option value="task_completed">Task Completed</option>
                        <option value="task_updated">Task Updated</option>
                        <option value="escalated">Escalated</option>
                        <option value="message">Messages</option>
                      </select>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">
                    Shows tasks, messages, and activities related to this staff member
                  </p>
                </div>

                {/* Date Range Filter */}
                <div className="flex gap-2 mb-3">
                  <input
                    type="date"
                    value={activityDateFrom}
                    onChange={(e) => {
                      setActivityDateFrom(e.target.value);
                      applyActivityFilters(null, e.target.value, activityDateTo, activitySearch);
                    }}
                    className="text-xs border border-gray-300 rounded px-2 py-1"
                    placeholder="From"
                  />
                  <input
                    type="date"
                    value={activityDateTo}
                    onChange={(e) => {
                      setActivityDateTo(e.target.value);
                      applyActivityFilters(null, activityDateFrom, e.target.value, activitySearch);
                    }}
                    className="text-xs border border-gray-300 rounded px-2 py-1"
                    placeholder="To"
                  />
                  <input
                    type="text"
                    value={activitySearch}
                    onChange={(e) => {
                      setActivitySearch(e.target.value);
                      applyActivityFilters(null, activityDateFrom, activityDateTo, e.target.value);
                    }}
                    className="text-xs border border-gray-300 rounded px-2 py-1 flex-1"
                    placeholder="Search activities..."
                  />
                </div>
                <div className="space-y-3">
                  {(filteredActivities !== null ? filteredActivities : staffDetail.recent_activity) &&
                    (filteredActivities !== null ? filteredActivities : staffDetail.recent_activity).length > 0 ? (
                    (filteredActivities !== null ? filteredActivities : staffDetail.recent_activity).map((activity, index) => renderActivityItem(activity, index))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No recent activity{filteredActivities !== null ? ' matching filter' : ''}
                    </p>
                  )}
                </div>
              </div>
            </>
          ) : (
            <p className="text-center text-gray-500 py-8">
              Staff details not found
            </p>
          )}
        </div>

        {/* Escalation Modal */}
        {showEscalationModal && escalatingTaskId && (
          <EscalationModal
            isOpen={showEscalationModal}
            onClose={() => {
              setShowEscalationModal(false);
              setEscalatingTaskId(null);
            }}
            taskId={escalatingTaskId}
            onEscalate={handleEscalate}
          />
        )}

        {/* Reminder Modal */}
        {showReminderModal && (
          <ReminderModal
            isOpen={showReminderModal}
            onClose={() => setShowReminderModal(false)}
            staffId={staffId}
            onSetReminder={handleSetReminder}
          />
        )}

        {/* Message Modal */}
        {showMessageModal && (
          <MessageModal
            isOpen={showMessageModal}
            onClose={() => setShowMessageModal(false)}
            staffId={staffId}
            staffName={staffDetail?.profile?.name || 'Staff'}
          />
        )}
      </div>
    );
  }

  // Original overlay panel (for mobile/tablet)
  return (
    <>
      {/* Overlay */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 z-40"
        onClick={onClose}
      />

      {/* Panel */}
      <div
        className={`fixed top-0 right-0 h-full w-full sm:w-96 lg:w-[40%] bg-white shadow-2xl z-50 transform transition-transform duration-300 ease-in-out ${isOpen ? 'translate-x-0' : 'translate-x-full'
          }`}
        style={{ overflowY: 'auto' }}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 p-4 flex items-center justify-between z-10">
          <h2 className="text-xl font-bold text-gray-900">Staff Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
          >
            <X className="h-5 w-5 text-gray-500" />
          </button>
        </div>

        {/* Content */}
        <div className="p-4 space-y-6">
          {loading ? (
            <Loading />
          ) : staffDetail ? (
            <>
              {/* Profile Header */}
              <div className="flex items-start gap-4 pb-4 border-b border-gray-200">
                <div className="h-16 w-16 rounded-full bg-blue-100 flex items-center justify-center">
                  {staffDetail.profile?.photoUrl ? (
                    <img
                      src={staffDetail.profile.photoUrl}
                      alt={staffDetail.profile?.name}
                      className="h-16 w-16 rounded-full object-cover"
                      onError={(e) => {
                        e.target.style.display = 'none';
                        e.target.nextSibling.style.display = 'flex';
                      }}
                    />
                  ) : null}
                  <Users className={`h-8 w-8 text-blue-600 ${staffDetail.profile?.photoUrl ? 'hidden' : ''}`} />
                </div>
                <div className="flex-1">
                  <h3 className="text-lg font-bold text-gray-900">
                    {staffDetail.profile?.name || 'N/A'}
                  </h3>
                  <p className="text-sm text-gray-600">{staffDetail.profile?.role || 'N/A'}</p>
                  <p className="text-sm text-gray-500">{staffDetail.profile?.email || 'N/A'}</p>
                  {staffDetail.profile?.created_by && (
                    <p className="text-xs text-gray-500 mt-1">
                      Created by: {staffDetail.profile.created_by === 'CFM Admin'
                        ? 'CFM Admin'
                        : staffDetail.profile.created_by_name || 'CFM Admin'}
                    </p>
                  )}
                  <div className="mt-2 flex items-center gap-2">
                    <Badge
                      variant={staffDetail.profile?.isActive ? 'success' : 'danger'}
                    >
                      {staffDetail.profile?.isActive ? 'Active' : 'Inactive'}
                    </Badge>
                    <span className="text-xs text-gray-500">
                      (Read-only)
                    </span>
                  </div>
                </div>
              </div>

              {/* KPIs Row */}
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Shortlists</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.shortlists || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Bookings</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.bookings || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Interviews</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.interviews || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Docs Requested</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.docs_requested || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Flight Requests</p>
                  <p className="text-xl font-bold text-gray-900">
                    {staffDetail.last_7_days_agg?.flight_requests || 0}
                  </p>
                </div>
                <div className="bg-gray-50 rounded-lg p-3">
                  <p className="text-xs text-gray-600">Average Response Time</p>
                  <p className="text-xl font-bold text-gray-900">
                    {calculateAvgResponseTime()}
                  </p>
                </div>
              </div>

              {/* Quick Actions */}
              {isCrewingManager && (
                <div className="flex gap-2 flex-wrap">
                  <Button
                    size="sm"
                    onClick={() => onAssignTask({ staff_id: staffId })}
                  >
                    <Plus className="h-4 w-4 mr-2" />
                    Assign Task
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={handleMessage}
                  >
                    <MessageSquare className="h-4 w-4 mr-2" />
                    Message
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => {
                      // Escalate the most urgent pending task, or first pending task
                      const pendingTasks = staffDetail.tasks_assigned?.filter(t => t.status !== 'done') || [];
                      const urgentTask = pendingTasks.find(t => t.priority === 'urgent' || t.priority === 'high');
                      const taskToEscalate = urgentTask || pendingTasks[0];
                      if (taskToEscalate) {
                        setEscalatingTaskId(taskToEscalate._id);
                        setShowEscalationModal(true);
                      } else {
                        toast.info('No pending tasks to escalate');
                      }
                    }}
                  >
                    <AlertCircle className="h-4 w-4 mr-2" />
                    Escalate
                  </Button>
                  <Button
                    size="sm"
                    variant="outline"
                    onClick={() => setShowReminderModal(true)}
                  >
                    <Bell className="h-4 w-4 mr-2" />
                    Set Reminder
                  </Button>
                </div>
              )}

              {/* Assigned Tasks */}
              <div>
                <div className="flex items-center justify-between mb-3">
                  <h4 className="text-md font-semibold text-gray-900">
                    Assigned Tasks ({staffDetail.tasks_assigned?.length || 0})
                  </h4>
                  <button
                    onClick={() => fetchStaffDetail()}
                    className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                    title="Refresh tasks"
                  >
                    <RotateCcw className="h-3 w-3" />
                    Refresh
                  </button>
                </div>
                <div className="space-y-2">
                  {staffDetail.tasks_assigned && staffDetail.tasks_assigned.length > 0 ? (
                    staffDetail.tasks_assigned.slice(0, 10).map((task) => (
                      <div
                        key={task._id}
                        className="bg-gray-50 rounded-lg p-3"
                      >
                        <div className="flex items-center justify-between mb-2">
                          <div className="flex-1">
                            <p className="text-sm font-medium text-gray-900">
                              {task.type || 'Task'}
                            </p>
                            {task.description && (
                              <p className="text-xs text-gray-600 mt-1 line-clamp-2">
                                {task.description}
                              </p>
                            )}
                            <p className="text-xs text-gray-500 mt-1">
                              Created: {formatDate(task.createdAt)}
                              {task.due_date && (
                                <span className="ml-2">
                                  | Due: {formatDate(task.due_date)}
                                </span>
                              )}
                            </p>
                            {task.priority && task.priority !== 'normal' && (
                              <span className={`inline-block mt-1 text-xs px-2 py-0.5 rounded ${task.priority === 'urgent' ? 'bg-red-100 text-red-800' :
                                  task.priority === 'high' ? 'bg-orange-100 text-orange-800' :
                                    'bg-gray-100 text-gray-800'
                                }`}>
                                {task.priority.toUpperCase()}
                              </span>
                            )}
                          </div>
                          <Badge
                            variant={
                              task.status === 'done'
                                ? 'success'
                                : task.status === 'in_progress'
                                  ? 'info'
                                  : 'warning'
                            }
                          >
                            {task.status}
                          </Badge>
                        </div>
                        {isCrewingManager && task.status !== 'done' && (
                          <div className="flex gap-2 mt-2 flex-wrap">
                            {task.status === 'new' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleTaskStatusChange(task._id, 'assigned')}
                              >
                                <PlayCircle className="h-3 w-3 mr-1" />
                                Assign
                              </Button>
                            )}
                            {task.status !== 'in_progress' && task.status !== 'done' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleTaskStatusChange(task._id, 'in_progress')}
                              >
                                <PlayCircle className="h-3 w-3 mr-1" />
                                Start
                              </Button>
                            )}
                            {task.status === 'in_progress' && (
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => handleTaskStatusChange(task._id, 'done')}
                              >
                                <CheckCircle className="h-3 w-3 mr-1" />
                                Complete
                              </Button>
                            )}
                            <Button
                              size="sm"
                              variant="outline"
                              onClick={() => {
                                setEscalatingTaskId(task._id);
                                setShowEscalationModal(true);
                              }}
                            >
                              <AlertCircle className="h-3 w-3 mr-1" />
                              Escalate
                            </Button>
                          </div>
                        )}
                      </div>
                    ))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No tasks assigned
                    </p>
                  )}
                </div>
              </div>

              {/* Activity Timeline */}
              <div>
                <div className="mb-2">
                  <div className="flex items-center justify-between mb-1">
                    <h4 className="text-md font-semibold text-gray-900">
                      Recent Activity ({filteredActivities !== null ? filteredActivities.length : (staffDetail.recent_activity?.length || 0)})
                    </h4>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => fetchStaffDetail()}
                        className="text-xs text-blue-600 hover:text-blue-800 flex items-center gap-1"
                        title="Refresh activity"
                      >
                        <RotateCcw className="h-3 w-3" />
                      </button>
                      <select
                        onChange={(e) => {
                          const filterValue = e.target.value;
                          applyActivityFilters(filterValue, activityDateFrom, activityDateTo, activitySearch);
                        }}
                        className="text-xs border border-gray-300 rounded px-2 py-1"
                        defaultValue=""
                      >
                        <option value="">All Activities</option>
                        <option value="shortlist">Shortlists</option>
                        <option value="book">Bookings</option>
                        <option value="interview">Interviews</option>
                        <option value="request_doc">Document Requests</option>
                        <option value="flight_request">Flight Requests</option>
                        <option value="task_created">Task Created</option>
                        <option value="task_completed">Task Completed</option>
                        <option value="task_updated">Task Updated</option>
                        <option value="escalated">Escalated</option>
                        <option value="message">Messages</option>
                      </select>
                    </div>
                  </div>
                  <p className="text-xs text-gray-500 mb-3">
                    Shows tasks, messages, and activities related to this staff member
                  </p>
                </div>

                {/* Date Range Filter */}
                <div className="flex gap-2 mb-3">
                  <input
                    type="date"
                    value={activityDateFrom}
                    onChange={(e) => {
                      setActivityDateFrom(e.target.value);
                      applyActivityFilters(null, e.target.value, activityDateTo, activitySearch);
                    }}
                    className="text-xs border border-gray-300 rounded px-2 py-1"
                    placeholder="From"
                  />
                  <input
                    type="date"
                    value={activityDateTo}
                    onChange={(e) => {
                      setActivityDateTo(e.target.value);
                      applyActivityFilters(null, activityDateFrom, e.target.value, activitySearch);
                    }}
                    className="text-xs border border-gray-300 rounded px-2 py-1"
                    placeholder="To"
                  />
                  <input
                    type="text"
                    value={activitySearch}
                    onChange={(e) => {
                      setActivitySearch(e.target.value);
                      applyActivityFilters(null, activityDateFrom, activityDateTo, e.target.value);
                    }}
                    className="text-xs border border-gray-300 rounded px-2 py-1 flex-1"
                    placeholder="Search activities..."
                  />
                </div>
                <div className="space-y-3">
                  {(filteredActivities !== null ? filteredActivities : staffDetail.recent_activity) &&
                    (filteredActivities !== null ? filteredActivities : staffDetail.recent_activity).length > 0 ? (
                    (filteredActivities !== null ? filteredActivities : staffDetail.recent_activity).map((activity, index) => renderActivityItem(activity, index))
                  ) : (
                    <p className="text-sm text-gray-500 text-center py-4">
                      No recent activity{filteredActivities !== null ? ' matching filter' : ''}
                    </p>
                  )}
                </div>
              </div>
            </>
          ) : (
            <p className="text-center text-gray-500 py-8">
              Staff details not found
            </p>
          )}
        </div>
      </div>

      {/* Escalation Modal */}
      {showEscalationModal && escalatingTaskId && (
        <EscalationModal
          isOpen={showEscalationModal}
          onClose={() => {
            setShowEscalationModal(false);
            setEscalatingTaskId(null);
          }}
          taskId={escalatingTaskId}
          onEscalate={handleEscalate}
        />
      )}

      {/* Reminder Modal */}
      {showReminderModal && (
        <ReminderModal
          isOpen={showReminderModal}
          onClose={() => setShowReminderModal(false)}
          staffId={staffId}
          onSetReminder={handleSetReminder}
        />
      )}

      {/* Message Modal */}
      {showMessageModal && (
        <MessageModal
          isOpen={showMessageModal}
          onClose={() => {
            setShowMessageModal(false);
            // Refresh panel after message is sent
            fetchStaffDetail();
          }}
          staffId={staffId}
          staffName={staffDetail?.profile?.name || 'Staff'}
        />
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
    </>
  );
};

export default StaffDetailPanel;
