import {
  listMeetings,
  getMeeting,
  createMeeting,
  patchMeeting,
  publishMeetingMinutes,
  patchMeetingActionItem,
  completeMeeting,
  closeMeeting,
} from './meetingsApi';
import { listVessels, unwrapVesselsList } from './vesselsApi';

export const REVIEW_PERIODS = [
  { value: 'Q2 2026', label: 'Q2 2026' },
  { value: 'Q3 2026', label: 'Q3 2026' },
  { value: 'Q4 2026', label: 'Q4 2026' },
  { value: 'Annual 2026', label: 'Annual 2026' },
];

export const DPA_LOCATIONS = [
  { value: 'Head Office', label: 'Head Office' },
  { value: 'Virtual / Teams', label: 'Virtual / Teams' },
  { value: 'External Venue', label: 'External Venue' },
];

export const CM_LOCATIONS = [
  { value: 'Microsoft Teams', label: 'Microsoft Teams' },
  { value: 'Zoom', label: 'Zoom' },
  { value: 'Conference Room A', label: 'Conference Room A' },
  { value: 'Conference Room B', label: 'Conference Room B' },
  { value: 'Board Room', label: 'Board Room' },
  { value: 'Head Office', label: 'Head Office' },
  { value: 'Phone', label: 'Phone' },
];

export const CHAIRED_BY_OPTIONS = [
  { value: 'MD Director', label: 'MD Director' },
  { value: 'DPA', label: 'DPA' },
  { value: 'Safety Manager', label: 'Safety Manager' },
];

export const DPA_ATTENDEES = [
  'DPA', 'MD Director', 'Safety Manager', 'QHSE Manager',
  'Fleet Director', 'HR Director', 'Technical Manager', 'External Auditor',
];

export const CM_ATTENDEES = [
  ...DPA_ATTENDEES,
  'Crewing Manager',
  'Crewing Superintendent',
];

export const REVIEW_PERIOD_FILTERS = [
  { value: '', label: 'No review period' },
  ...REVIEW_PERIODS,
];

export const MEETING_TYPES = [
  { value: 'Regular Review', label: 'Regular Review' },
  { value: 'Operations', label: 'Operations' },
  { value: 'Safety', label: 'Safety' },
  { value: 'HR/Contracts', label: 'HR/Contracts' },
  { value: 'Management', label: 'Management' },
  { value: 'Executive', label: 'Executive' },
  { value: 'Emergency', label: 'Emergency' },
  { value: 'Training', label: 'Training' },
  { value: 'Audit', label: 'Audit' },
];

export const PRIORITIES = [
  { value: 'Normal', label: 'Normal' },
  { value: 'High', label: 'High' },
  { value: 'Urgent', label: 'Urgent' },
];

export const DURATIONS = [
  { value: '30 min', label: '30 min' },
  { value: '1 hour', label: '1 hour' },
  { value: '1.5 hours', label: '1.5 hours' },
  { value: '2 hours', label: '2 hours' },
  { value: 'Half day', label: 'Half day' },
  { value: 'Full day', label: 'Full day' },
];

export const RECURRING = [
  { value: 'No', label: 'No' },
  { value: 'Daily', label: 'Daily' },
  { value: 'Weekly', label: 'Weekly' },
  { value: 'Bi-weekly', label: 'Bi-weekly' },
  { value: 'Monthly', label: 'Monthly' },
  { value: 'Quarterly', label: 'Quarterly' },
];

export const ACTION_STATUSES = [
  { value: 'In Progress', label: 'In Progress' },
  { value: 'Started', label: 'Started' },
  { value: 'Completed', label: 'Completed' },
];

export const STATUS_FILTERS = [
  { value: 'all', label: 'All statuses' },
  { value: 'scheduled', label: 'Scheduled' },
  { value: 'pending', label: 'My pending' },
  { value: 'completed', label: 'Completed' },
  { value: 'closed', label: 'Closed' },
];

export function statusLabel(status) {
  return String(status || '').replace(/_/g, ' ').replace(/\b\w/g, (c) => c.toUpperCase());
}

export function statusTone(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'closed') return 'gy';
  if (s === 'completed') return 'gn';
  if (s === 'scheduled') return 'bl';
  return 'yl';
}

export async function loadMeetings(params = {}) {
  const res = await listMeetings(params);
  return res.data?.data || [];
}

export async function loadMeetingDetail(id) {
  const res = await getMeeting(id);
  return res.data?.data || null;
}

export async function loadMeetingVessels() {
  const res = await listVessels();
  return unwrapVesselsList(res) || [];
}

export function tabsForPreset(preset) {
  switch (preset) {
    case 'dpa':
      return [
        { id: 'scheduled', label: 'Scheduled', listStatus: 'scheduled' },
        { id: 'completed', label: 'Completed / History', listStatus: 'completed', includeHistory: true },
        { id: 'actions', label: 'Action Items', mode: 'actions' },
      ];
    case 'cm':
      return [
        { id: 'calendar', label: 'Calendar', listStatus: 'scheduled' },
        { id: 'all', label: 'All Meetings', listStatus: 'all' },
        { id: 'minutes', label: 'Minutes', mode: 'minutes' },
        { id: 'actions', label: 'Action Items', mode: 'actions' },
        { id: 'history', label: 'History', listStatus: 'closed' },
      ];
    case 'supt':
      return [
        { id: 'calendar', label: 'Calendar', listStatus: 'all' },
        { id: 'minutes', label: 'Minutes', mode: 'minutes' },
        { id: 'actions', label: 'Action Items', mode: 'actions' },
        { id: 'history', label: 'History', listStatus: 'completed', includeHistory: true },
      ];
    default:
      return [{ id: 'list', label: 'Meetings', listStatus: 'all' }];
  }
}

export function applyTabToListParams(activeTab, filters) {
  const params = {};
  if (activeTab?.listStatus && activeTab.listStatus !== 'all') {
    params.status = activeTab.listStatus;
  } else if (filters.status !== 'all') {
    params.status = filters.status;
  }
  if (activeTab?.includeHistory) params.includeHistory = 'true';
  if (filters.meetingType !== 'all') params.meetingType = filters.meetingType;
  if (filters.priority && filters.priority !== 'all') params.priority = filters.priority;
  if (filters.vesselId) params.vesselId = filters.vesselId;
  if (filters.dateFrom) params.dateFrom = filters.dateFrom;
  if (filters.dateTo) params.dateTo = filters.dateTo;
  if (filters.search?.trim()) params.search = filters.search.trim();
  return params;
}

export function flattenActionItems(meetings = []) {
  const rows = [];
  meetings.forEach((m) => {
    (m.actionItems || []).forEach((ai) => {
      rows.push({
        ...ai,
        meetingId: m.meetingId,
        referenceCode: m.referenceCode,
        meetingTitle: m.title,
        meetingDate: m.date,
        meetingStatus: m.status,
        canManage: m.canManage,
      });
    });
  });
  return rows;
}

export function meetingsWithMinutes(meetings = []) {
  return meetings.filter((m) => m.hasMinutes || m.minutesPublished);
}

export function formatMeetingStamp(value) {
  if (!value) return '';
  const d = new Date(value);
  if (Number.isNaN(d.getTime())) return String(value);
  return d.toLocaleString();
}

export {
  createMeeting,
  patchMeeting,
  publishMeetingMinutes,
  patchMeetingActionItem,
  completeMeeting,
  closeMeeting,
};
