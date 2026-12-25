/**
 * Purchasing portal on the new backend. URL: /purchasing
 *
 * WHY only two screens: the supplier list needs a place where Purchasing keeps it,
 * and these positions had no portal at all. The portal designed for Purchasing takes
 * over this address and only has to put `SuppliersScreen` on its menu.
 */
import React from 'react';
import { definePortal } from '../../layout/PortalShell';
import LiveInboxScreen from '../../features/inbox/LiveInboxScreen';
import SuppliersScreen from '../../features/suppliers/SuppliersScreen';
import DepartmentGate from '../shared/DepartmentGate';

const nav = [
  {
    category: 'Work',
    items: [
      { id: 'suppliers', label: 'Suppliers', icon: 'fa-solid fa-handshake' },
      { id: 'live-inbox', label: 'Live Inbox', icon: 'fa-solid fa-inbox' },
    ],
  },
];

// The portal already uses the new login, so the inbox needs no Sign out of its own.
const screens = { suppliers: SuppliersScreen, 'live-inbox': () => <LiveInboxScreen showSignOut={false} /> };

/** Position on the server, and its title. */
const POSITIONS = {
  'purchasing-manager': 'Purchasing Manager',
  'vendor-manager': 'Vendor Manager',
  'approval-authority': 'Approval Authority',
  'senior-buyer': 'Senior Buyer',
  buyer: 'Buyer',
};
const DEFINITIONS = Object.entries(POSITIONS).map(([portalId, role]) => ({ portalId, role }));

const createPurchasingPortal = ({ portalId, basePath, account }) =>
  definePortal({
    portalId,
    title: 'Purchasing',
    basePath,
    account,
    nav,
    screens,
    defaultScreen: 'suppliers',
    showNotifications: false, // the bell reads the old backend, where these people have no account
  });

export default function PurchasingPortal() {
  return <DepartmentGate title="Purchasing" basePath="/purchasing" definitions={DEFINITIONS} createPortal={createPurchasingPortal} />;
}
