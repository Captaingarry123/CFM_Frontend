import React from 'react';
import { Toaster } from 'react-hot-toast';
import { TechDexPmsProvider } from './context/TechDexPmsContext';
import TechDexTopbar from './components/TechDexTopbar';
import TechDexRailNav from './components/TechDexRailNav';
import EquipmentTree from './components/EquipmentTree';
import TechDexMainArea from './components/TechDexMainArea';
import JobCloseoutModal from './components/JobCloseoutModal';
import RaiseJobModal from './components/RaiseJobModal';
import './TechDexPms.css';

export default function TechDexPms() {
  return (
    <TechDexPmsProvider>
      <div className="tdp-shell">
        <TechDexTopbar />
        <div className="shell">
          <aside className="rail">
            <TechDexRailNav />
            <div className="rail-sect">
              <EquipmentTree />
            </div>
            <div className="dd-rail" />
          </aside>
          <TechDexMainArea />
        </div>
        <JobCloseoutModal />
        <RaiseJobModal />
        <Toaster position="bottom-center" toastOptions={{ duration: 2800 }} />
      </div>
    </TechDexPmsProvider>
  );
}
