/**
 * TechDex PMS with the ship's real records, for every real login. The demo login gets
 * the version with example data (../TechDexPms.js).
 *
 * The same pages, tree and look; the server decides what a person sees and may do.
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { clearSession, resumeSession, SIGNED_OUT_EVENT } from '../../../../services/v2/apiV2Client';
import { getMyVessels } from '../../../../services/v2/formsApi';
import { getMaintenanceSummary, listAllEquipment } from '../../../../services/v2/maintenanceApi';
import SignInScreen from '../../../../features/client-admin/SignInScreen';
import EquipmentTree from '../components/EquipmentTree';
import TechDexRailLogout from '../components/TechDexRailLogout';
import TechDexRailNav from '../components/TechDexRailNav';
import { useTechDexPms } from '../context/TechDexPmsContext';
import { SFI_DATA } from '../data';
import { EquipmentWindow, HoursWindow, PlanWindow, RaiseWindow } from './EquipmentWindows';
import JobWindow from './JobWindow';
import { LivePmsProvider, useLoaded } from './livePms';
import { equipmentOf, placeEquipment } from './liveRules';
import { VIEWS } from './LiveViews';
import { DockItemWindow, DockProjectWindow, ParticularsWindow, PurchaseWindow } from './ShipViews';
import { Problem } from './parts';

const WINDOWS = { job: JobWindow, raise: RaiseWindow, plan: PlanWindow, hours: HoursWindow, equipment: EquipmentWindow,
  dockProject: DockProjectWindow, dockItem: DockItemWindow, purchase: PurchaseWindow, particulars: ParticularsWindow };

function Workspace({ user, vessels }) {
  const { filters, setView, showEquipment, addEquipModalOpen, closeAddEquip } = useTechDexPms();
  const [vesselId, setVesselId] = useState(vessels[0].id);
  const [version, setVersion] = useState(0);
  const [win, open] = useState(null);
  const [mine, setMine] = useState(false);
  const vessel = vessels.find((v) => v.id === vesselId);
  const { data, error } = useLoaded(
    () => Promise.all([getMaintenanceSummary(vesselId), listAllEquipment(vesselId)]).then(([summary, equipment]) => ({ vesselId, summary, equipment })), [vesselId, version]);
  // Until the figures of another ship are there, do not show those of the last one.
  const ready = data?.vesselId === vesselId;
  const equipment = useMemo(() => (ready ? data.equipment : []), [ready, data]);
  useEffect(() => showEquipment(placeEquipment(SFI_DATA, equipment)), [equipment, showEquipment]);

  const changed = useCallback(() => setVersion((n) => n + 1), []);
  const selected = useMemo(() => equipmentOf(filters.equipFilter, equipment), [filters.equipFilter, equipment]);
  const shared = useMemo(() => ({ user, vessel, version, changed, open, equipment, selected, mine, setMine, summary: data?.summary }), [user, vessel, version, changed, equipment, selected, mine, data]);

  const Window = win ? WINDOWS[win.kind] : null;
  const View = VIEWS[filters.view];
  const rights = data?.summary.rights;
  const attention = ready ? data.summary.mine.overdue + data.summary.mine.due : 0;
  const showMine = () => {
    setView('v-jobs');
    setMine(true);
  };
  return (
    <LivePmsProvider value={shared}>
      <div className="tdp-shell">
        <div className="topbar">
          <div className="tb-left">
            <i className="fa-solid fa-anchor logo" aria-hidden />
            <div className="name">DexCentral PMS<small>Maintenance Workspace · {user.fullName}</small></div>
          </div>
          <div className="tb-right">
            {[['Equipment register', 'SFI / CDX UID'], ['Scheduling engine', 'Every plan keeps one open job'], ['Failure reporting', 'ISM']].map(([label, title]) => (
              <span key={label} className="bg-chip" title={title}><i className="fa-solid fa-circle" aria-hidden /> {label}</span>
            ))}
            <button type="button" className="notif-bell" aria-label={`Notifications: ${attention} jobs of my rank are overdue or due`} onClick={showMine}>
              <i className="fa-solid fa-bell" aria-hidden />
              {attention ? <span className="notif-badge">{attention}</span> : null}
            </button>
            {vessels.length > 1 ? (
              <select className="vessel-sel" aria-label="Vessel" value={vesselId} onChange={(e) => { open(null); setVesselId(e.target.value); }}>
                {vessels.map((v) => <option key={v.id} value={v.id}>{v.name}</option>)}
              </select>
            ) : <b>{vessel.name}</b>}
            {rights?.aboard || rights?.technicalAshore ? (
              <button type="button" className="nsj-btn" onClick={() => open({ kind: 'raise' })}>
                <i className="fa-solid fa-triangle-exclamation" aria-hidden /> Create Non-Scheduled Job
              </button>
            ) : null}
          </div>
        </div>
        <div className="shell">
          <aside className="rail">
            <TechDexRailNav />
            <div className="rail-sect"><EquipmentTree canAdd={Boolean(rights?.planDepartments.length)} /></div>
            <TechDexRailLogout onLogout={clearSession} />
          </aside>
          <main className="main">
            <Problem text={error} />
            {!ready && !error ? <p style={{ padding: 20 }}>Loading…</p> : null}
            {ready ? <div key={`${vesselId} ${filters.view}`} className={`view on${filters.view === 'v-jobs' ? '' : ' scroll'}`}><View /></div> : null}
          </main>
        </div>
        {ready && Window ? <Window {...win} /> : null}
        {ready && addEquipModalOpen ? (
          <LivePmsProvider value={{ ...shared, open: closeAddEquip }}><EquipmentWindow /></LivePmsProvider>
        ) : null}
      </div>
    </LivePmsProvider>
  );
}

const Page = ({ children }) => <div className="flex min-h-screen items-center justify-center bg-dx-bg !p-6 text-dx-text">{children}</div>;

function SignedIn({ user }) {
  const { data, error } = useLoaded(getMyVessels, []);
  if (error) return <Page><p role="alert">{error}</p></Page>;
  if (!data) return <Page>Loading…</Page>;
  if (!data.items.length) return <Page><p>{user.fullName} is not signed on to a ship in the system. The crewing department does that at sign-on.</p></Page>;
  return <Workspace user={user} vessels={data.items} />;
}

export default function LiveTechDexPms() {
  const [user, setUser] = useState(resumeSession);
  const [notice, setNotice] = useState('');
  useEffect(() => {
    const ended = () => {
      setUser(null);
      setNotice('Your session has ended. Please sign in again.');
    };
    window.addEventListener(SIGNED_OUT_EVENT, ended);
    return () => window.removeEventListener(SIGNED_OUT_EVENT, ended);
  }, []);
  if (!user) {
    return <Page><SignInScreen embedded title="TechDex PMS" intro="Sign in with your new DexCentral login to see the maintenance of your ship." notice={notice} onSignedIn={setUser} /></Page>;
  }
  return <SignedIn key={user.id} user={user} />;
}
