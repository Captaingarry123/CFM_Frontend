import React from 'react';
import { Toaster } from 'react-hot-toast';
import { TechDexPmsProvider } from './context/TechDexPmsContext';
import TechDexTopbar from './components/TechDexTopbar';
import TechDexRailNav from './components/TechDexRailNav';
import EquipmentTree from './components/EquipmentTree';
import TechDexMainArea from './components/TechDexMainArea';
import JobCloseoutModal from './components/JobCloseoutModal';
import RaiseJobModal from './components/RaiseJobModal';
import AddEquipmentModal from './components/AddEquipmentModal';
import './TechDexPms.css';

/** Enable clicks in sidebar (equipment tree/search + dry-dock panel). */
const RAIL_BODY_INTERACTIONS_ENABLED = true;

export default function TechDexPms() {
  const railBodyLocked = !RAIL_BODY_INTERACTIONS_ENABLED;
  const railBodyLockShell = railBodyLocked ? { inert: true } : {};

  return (
    <TechDexPmsProvider>
      <div className="tdp-shell">
        <TechDexTopbar />
        <div className="shell">
          <aside className="rail">
            <TechDexRailNav />
            <div className={`rail-sect${railBodyLocked ? ' tdp-rail-locked' : ''}`} {...railBodyLockShell}>
              <EquipmentTree />
            </div>
            <div className={`dd-rail${railBodyLocked ? ' tdp-rail-locked' : ''}`} {...railBodyLockShell} />
          </aside>
          <TechDexMainArea />
        </div>
        <JobCloseoutModal />
        <RaiseJobModal />
        <AddEquipmentModal />
        <Toaster position="bottom-center" toastOptions={{ duration: 2800 }} />
      </div>
    </TechDexPmsProvider>
  );
}
