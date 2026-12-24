import React from 'react';
import {
  Activity,
  AlertOctagon,
  AlertTriangle,
  Anchor,
  BarChart3,
  BookOpen,
  ClipboardList,
  Compass,
  DollarSign,
  Droplets,
  Eye,
  Fuel,
  HardHat,
  Inbox,
  Banknote,
  Timer,
  Landmark,
  Search,
  Shield,
  Ship,
} from 'lucide-react';

const ICON_SIZE = 14;

export const MODULE_ICONS = {
  'ms-portal': Shield,
  inbox: Inbox,
  'dept-reports': ClipboardList,
  'spend-requests': Banknote,
  'off-hire': Timer,
  inspections: Search,
  audits: ClipboardList,
  ncr: AlertOctagon,
  'env-rec': Droplets,
  'tech-docs': BookOpen,
  'vsl-part': Ship,
  class: Landmark,
  voyage: Compass,
  'port-ops': HardHat,
  pms: Activity,
  defects: AlertTriangle,
  bunker: Fuel,
  opex: DollarSign,
  'tech-reports': BarChart3,
};

export const getModuleIcon = (moduleId) => {
  const Icon = MODULE_ICONS[moduleId] || Anchor;
  return <Icon size={ICON_SIZE} strokeWidth={2} aria-hidden="true" />;
};

export const CardIcon = ({ icon: Icon, className = 'ms-card-icon' }) =>
  Icon ? <Icon size={13} strokeWidth={2} className={className} aria-hidden="true" /> : null;

export { Anchor, ClipboardList, Eye };