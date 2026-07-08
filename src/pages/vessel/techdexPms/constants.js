import { TYPES } from '../data';

export const TYPE_META = Object.fromEntries(TYPES.map((t) => [t.id, t]));

export const PRESETS = [
  { id: 'all', label: 'All dates' },
  { id: 'today', label: 'Today' },
  { id: '7d', label: '7 days' },
  { id: '30d', label: '30 days' },
  { id: '90d', label: '90 days' }
];

export const GANTT_LANES = ['Dock floor', 'Tanks', 'Engine room', 'Workshop', 'Deck', 'Accommodation'];

export const VESSEL_OPTIONS = [
  'MV Nordic Aurora — IMO 9234567',
  'MV Pacific Voyager — IMO 9876543'
];
