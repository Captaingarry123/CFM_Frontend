/**
 * The ship's real maintenance jobs inside a rank portal, for every real login.
 *
 * View opens the same job window as the PMS itself, so a job is closed in one way only.
 * That window is loaded when somebody opens it: the equipment catalogue is large.
 */
import React, { lazy, Suspense, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import NewLoginGate from '../../../../features/shared/NewLoginGate';
import useServerList from '../../../../features/client-admin/useServerList';
import { getMyVessels } from '../../../../services/v2/formsApi';
import { getMaintenanceSummary, listJobs } from '../../../../services/v2/maintenanceApi';
import { Pagination } from '../../../../ui';
import { ScreenIsOpen } from './PortalScreen';
import { LivePmsProvider, useLoaded } from '../../techdexPms/live/livePms';
import { dueLines, STATES } from '../../techdexPms/live/liveRules';

const JobWindow = lazy(() => import('./ShipPmsJobWindow'));
const NO_EQUIPMENT = [];
const PAGE = 10;

async function loadShip() {
  const vessel = (await getMyVessels()).items[0];
  return vessel ? { vessel, summary: await getMaintenanceSummary(vessel.id) } : {};
}

function Ship({ user, children }) {
  const [version, setVersion] = useState(0);
  const [win, open] = useState(null);
  const { data, error } = useLoaded(loadShip, [version]);
  const changed = useCallback(() => setVersion((n) => n + 1), []);
  const shared = useMemo(() => ({ ...data, user, version, changed, open, equipment: NO_EQUIPMENT, selected: null }), [data, user, version, changed]);
  if (error) return <p role="alert" className="!p-4 !text-xs">{error}</p>;
  if (!data) return <p className="!p-4 !text-xs">Loading…</p>;
  if (!data.vessel) return <p className="!p-4 !text-xs">You are not signed on to a ship in the system yet. The crewing department does that at sign-on.</p>;
  return (
    <LivePmsProvider value={shared}>
      {children(shared)}
      {win ? createPortal(
        // Clicks stay here: the portal around it answers clicks on buttons of its own windows.
        // eslint-disable-next-line jsx-a11y/no-static-element-interactions, jsx-a11y/click-events-have-key-events
        <div data-saves onClick={(e) => e.stopPropagation()}><Suspense fallback={null}><JobWindow id={win.id} /></Suspense></div>, document.body,
      ) : null}
    </LivePmsProvider>
  );
}

/** `children` is a function that gets the ship, the figures, and open({ id }) for the window of a job. */
export function ShipPms({ children }) {
  if (!useContext(ScreenIsOpen)) return null;
  return (
    <div data-saves>
      <NewLoginGate title="My PMS jobs" intro="Sign in with your new DexCentral login to see the jobs of your ship.">
        {(user) => <Ship user={user}>{children}</Ship>}
      </NewLoginGate>
    </div>
  );
}

const TONE = { overdue: 'danger', due: 'warning', awaiting_verification: 'warning' };
export const statusOf = (job) => ({ tone: TONE[job.state] || 'info', label: STATES[job.state][0] });
export const dueOf = (job) => dueLines(job).join(', ');

/** Open jobs of the ship, page by page. filters must stay the same object between draws. */
export function useJobs({ vessel, version }, filters) {
  const params = useMemo(() => ({ vesselId: vessel.id, ...filters }), [vessel.id, filters]);
  const list = useServerList(listJobs, params, PAGE);
  const { reload } = list;
  useEffect(() => { if (version) reload(); }, [version, reload]);
  return list;
}

export function Pages({ list }) {
  if (list.error) return <p role="alert" className="!p-4 !text-xs">{list.error}</p>;
  if (list.loading) return <p className="!p-4 !text-xs">Loading…</p>;
  if (!list.total) return <p className="!p-4 !text-xs">No open jobs</p>;
  return list.total > PAGE ? <Pagination page={list.page} pageSize={list.pageSize} total={list.total} onPageChange={list.setPage} onPageSizeChange={list.setPageSize} /> : null;
}
