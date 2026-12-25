import React, { useState, useEffect } from 'react';
import { Toaster } from 'react-hot-toast';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '../../../contexts/AuthContext';
import { isSectionPermitted, getLivePortalConfig } from '../../../utils/portalConfigHelper';
import { TechDexPmsProvider } from './context/TechDexPmsContext';
import { usePmsSessionTracker } from '../crewPortals/shared/usePmsSessionTracker';
import TechDexTopbar from './components/TechDexTopbar';
import TechDexRailNav from './components/TechDexRailNav';
import TechDexRailLogout from './components/TechDexRailLogout';
import EquipmentTree from './components/EquipmentTree';
import TechDexMainArea from './components/TechDexMainArea';
import JobCloseoutModal from './components/JobCloseoutModal';
import RaiseJobModal from './components/RaiseJobModal';
import AddEquipmentModal from './components/AddEquipmentModal';
import LiveTechDexPms from './live/LiveTechDexPms';
import './TechDexPms.css';

/** Enable clicks in sidebar (equipment tree/search + dry-dock panel). */
const RAIL_BODY_INTERACTIONS_ENABLED = true;

/** Only the demo login sees the example data below: made-up jobs are a danger on a real ship. */
function isDemoLogin() {
  try {
    return Boolean(JSON.parse(sessionStorage.getItem('crewPortalSession') || 'null')?.demoLogin);
  } catch {
    return false;
  }
}

export default function TechDexPms() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [, setTick] = useState(0);

  useEffect(() => {
    getLivePortalConfig();
    const handleUpdate = () => setTick((t) => t + 1);
    window.addEventListener('portal_config_updated', handleUpdate);
    return () => window.removeEventListener('portal_config_updated', handleUpdate);
  }, []);

  usePmsSessionTracker();
  const railBodyLocked = !RAIL_BODY_INTERACTIONS_ENABLED;
  const railBodyLockShell = railBodyLocked ? { inert: true } : {};

  if (!isSectionPermitted('vessel', 'techdex-pms', user)) {
    return (
      <div className="min-h-screen bg-slate-900 flex items-center justify-center p-6 text-center font-sans">
        <div className="bg-slate-800 border border-slate-700/80 rounded-2xl p-8 max-w-md shadow-2xl">
          <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-red-500/10 flex items-center justify-center text-red-400">
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
          </div>
          <h2 className="text-xl font-bold text-white mb-2">Module Deactivated</h2>
          <p className="text-slate-400 text-sm mb-6 leading-relaxed">
            The TechDex PMS module has been disabled or removed by the Super Administrator.
          </p>
          <button
            onClick={() => navigate('/vessel/dashboard/daily-crew-list')}
            className="px-6 py-2.5 bg-blue-600 hover:bg-blue-500 text-white font-medium rounded-xl transition-all shadow-lg text-sm"
          >
            Return to Vessel Dashboard
          </button>
        </div>
      </div>
    );
  }

  if (!isDemoLogin()) return <LiveTechDexPms />;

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
            <TechDexRailLogout />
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
