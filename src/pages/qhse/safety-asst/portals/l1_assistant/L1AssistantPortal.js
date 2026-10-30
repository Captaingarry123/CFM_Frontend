import React, { useState, useEffect } from 'react';
import { STEPFORM } from '../../shared/constants/data';
import { DataService } from '../../shared/services/DataService';
import { useUiStore } from '../../stores/uiStore';
import { LiveInboxScreen } from '../../components/LiveInboxScreen';
import { WorkflowsScreen } from '../../components/WorkflowsScreen';
import { EscalationMatrixScreen } from '../../components/EscalationMatrixScreen';
import { EscalationsScreen } from '../../components/EscalationsScreen';
import { BudgetScreen } from '../../components/BudgetScreen';
import { TasksScreen } from '../../components/TasksScreen';
import { SchedRoot } from '../../components/SchedRoot';
import { PagedTable } from '../../components/PagedTable';
import { CollapsibleNotice } from '../../components/CollapsibleNotice';
import { useAuth } from '../../../../../contexts/AuthContext';
import SafetyAssistantProfilePage from '../../pages/ProfilePage';

const TITLES = {
  dash: ['fa-gauge-high', 'Dashboard'],
  inbox: ['fa-inbox', 'Live Inbox'],
  create: ['fa-keyboard', 'Data Entry'],
  workflows: ['fa-diagram-project', 'Workflows'],
  escmatrix: ['fa-table-cells', 'Escalation Matrix'],
  hierarchy: ['fa-sitemap', 'Hierarchy'],
  acks: ['fa-envelope-circle-check', 'Bulletin Acknowledgements'],
  dreg: ['fa-book', 'Drill Register'],
  certs: ['fa-certificate', 'Certificate Tracker'],
  escalations: ['fa-arrow-up-right-from-square', 'Escalations'],
  tasks: ['fa-list-check', 'My Tasks'],
  training: ['fa-chalkboard-user', 'Training Records'],
  ppe: ['fa-helmet-safety', 'PPE Register'],
  budget: ['fa-sack-dollar', 'Safety Budget (view)'],
  reports: ['fa-file-lines', 'Reports'],
  settings: ['fa-gear', 'Settings & Access'],
  profile: ['fa-id-card', 'My Profile'],
};

function EmptyRow({ cols, label = 'No records' }) {
  return (
    <tr>
      <td colSpan={cols} className="px-[18px] py-[18px] text-center text-text2">
        {label}
      </td>
    </tr>
  );
}

export function L1AssistantPortal({ onOpenForm, onShowTrail, activeScreen: controlledScreen, onNavigate, onLogout }) {
  const [localScreen, setLocalScreen] = useState('dash');
  const [, setTick] = useState(0);
  const activeScreen = controlledScreen || localScreen;
  const { theme, toggleTheme, sidebarCollapsed, toggleSidebar } = useUiStore();
  const { user } = useAuth();

  useEffect(() => DataService.subscribe(() => setTick((t) => t + 1)), []);

  const records = DataService.listRecords();
  const certs = DataService.getCerts();
  const ppeRows = DataService.getPpe();
  const paperQueue = DataService.getPaperQueue();
  const snapshotProfile = DataService.getSnapshot()?.profile || {};
  const displayName = user?.staffName || user?.fullName || user?.contactPerson || snapshotProfile.name || 'Safety Assistant';
  const displayRole = user?.staffDesignation || user?.designation || snapshotProfile.role || 'Safety Assistant · L1';
  const initials = displayName
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase() || '')
    .join('') || snapshotProfile.initials || 'SA';
  const profile = { name: displayName, initials, role: displayRole };

  const nav = (id) => {
    if (onNavigate) onNavigate(id);
    else setLocalScreen(id);
  };

  const formForRecord = (id) => {
    const rec = DataService.getRecord(id);
    if (!rec) return null;
    const map = STEPFORM[rec.wf] || [];
    return map[rec.idx] || null;
  };

  const inboxCount = records.filter(
    (r) => DataService.isOpen(r) && DataService.roleAt(r) === 'SA'
  ).length;

  const bulletins = records.filter((r) => r.wf === 'WF-BUL');
  const drills = records.filter((r) => r.wf === 'WF-DRILL');
  const waitingSA = records.filter((r) => DataService.isOpen(r) && DataService.roleAt(r) === 'SA');
  const certsView = certs;
  const ppeView = ppeRows;
  const paperView = paperQueue;
  const chaseBul = bulletins.find((r) => DataService.isOpen(r) && DataService.roleAt(r) === 'SA');
  const certAlerts = certs.filter((c) => c.status !== 'Valid');

  const Ni = ({ id, icon, label, badge }) => {
    const active = activeScreen === id;
    return (
      <div
        className={`flex cursor-pointer items-center gap-[9px] whitespace-nowrap border-l-[3px] px-[18px] py-[9px] text-[12.5px] transition-colors ${
          active ? 'border-brand bg-navy3 font-semibold text-brand' : 'border-transparent text-text2 hover:border-brand hover:bg-navy3 hover:text-text'
        } ${sidebarCollapsed ? 'sa-ni-min justify-center gap-0 px-0 py-2' : ''}`}
        onClick={() => nav(id)}
        title={label}
        aria-current={active ? 'page' : undefined}
      >
        <i className={`fa-solid ${icon} w-4 text-center ${sidebarCollapsed ? 'text-[14px]' : 'text-[13px]'}`}></i>
        {!sidebarCollapsed && <span>{label}</span>}
        {!sidebarCollapsed && badge > 0 && (
          <span className="ml-auto rounded-lg bg-danger px-1.5 py-px text-[9px] font-bold text-white">{badge}</span>
        )}
      </div>
    );
  };

  return (
    <div className="flex h-full w-full overflow-hidden bg-navy text-text" data-portal="L1" data-theme={theme}>
      {/* 1. FIXED SIDEBAR (Doc 04 Section 4) */}
      <nav
        id="sb"
        className={`relative z-40 flex h-full min-h-0 shrink-0 flex-col overflow-hidden border-r border-border bg-navy2 transition-[width] duration-200 select-none ${
          sidebarCollapsed ? 'sa-sb-min w-14' : 'w-[260px]'
        }`}
      >
        <div
          className={`sa-sb-head relative flex shrink-0 items-center gap-2 border-b border-border ${
            sidebarCollapsed ? 'justify-center px-0 py-3' : 'px-[18px] py-3.5'
          }`}
        >
          <div className={`flex shrink-0 items-center justify-center rounded-[10px] bg-gradient-to-br from-brand to-brand-dark font-black text-white shadow-[0_2px_8px_var(--brand-glow)] ${
            sidebarCollapsed ? 'h-8 w-8 text-sm' : 'h-[38px] w-[38px] text-[17px]'
          }`}>
            <i className="fa-solid fa-user-pen"></i>
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0 flex-1 text-base font-extrabold text-text-strong">
              Dex<span className="text-brand">Central</span>
              <small className="block text-[10px] font-medium tracking-[0.5px] text-text2">
                Safety Assistant Portal
              </small>
            </div>
          )}
          <button
            type="button"
            className="sa-sb-toggle flex h-6 w-6 shrink-0 cursor-pointer items-center justify-center rounded-full border border-border bg-card p-0 text-[11px] text-text shadow-[0_2px_8px_rgba(0,0,0,0.12)] hover:border-brand hover:text-brand"
            onClick={toggleSidebar}
            title={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
            aria-label={sidebarCollapsed ? 'Expand sidebar' : 'Collapse sidebar'}
          >
            <i className={`fa-solid ${sidebarCollapsed ? 'fa-chevron-right' : 'fa-chevron-left'}`}></i>
          </button>
        </div>

        {!sidebarCollapsed && (
          <div className="mx-[18px] mt-2.5 flex items-center gap-1.5 rounded-md border border-border bg-brand-glow px-2.5 py-[5px] text-[10px] font-bold uppercase tracking-[0.5px] text-text">
            <i className="fa-solid fa-shield-halved"></i> QHSE Dept · Safety Division · L1
          </div>
        )}

        <div className="sa-sb-links min-h-0 flex-1">
          {!sidebarCollapsed && (
            <div className="px-[18px] pb-1 pt-3.5 text-[10px] font-bold uppercase tracking-[1px] text-text2">
              Core
            </div>
          )}
          <Ni id="dash" icon="fa-gauge-high" label="Dashboard" />
          <Ni id="inbox" icon="fa-inbox" label="Live Inbox" badge={inboxCount} />
          <Ni id="create" icon="fa-keyboard" label="Data Entry" />
          <Ni id="workflows" icon="fa-diagram-project" label="Workflows" />
          <Ni id="escmatrix" icon="fa-table-cells" label="Escalation Matrix" />
          <Ni id="hierarchy" icon="fa-sitemap" label="Hierarchy" />

          {!sidebarCollapsed && (
            <div className="px-[18px] pb-1 pt-3.5 text-[10px] font-bold uppercase tracking-[1px] text-text2">
              My Tasks
            </div>
          )}
          <Ni id="acks" icon="fa-envelope-circle-check" label="Bulletin Acknowledgements" />
          <Ni id="dreg" icon="fa-book" label="Drill Register" />
          <Ni id="certs" icon="fa-certificate" label="Certificate Tracker" />
          <Ni id="escalations" icon="fa-arrow-up-right-from-square" label="Escalations" />
          <Ni id="tasks" icon="fa-list-check" label="My Tasks" />

          {!sidebarCollapsed && (
            <div className="px-[18px] pb-1 pt-3.5 text-[10px] font-bold uppercase tracking-[1px] text-text2">
              Registers (view)
            </div>
          )}
          <Ni id="training" icon="fa-chalkboard-user" label="Training Records" />
          <Ni id="ppe" icon="fa-helmet-safety" label="PPE Register" />
          <Ni id="budget" icon="fa-sack-dollar" label="Safety Budget (view)" />
          <Ni id="reports" icon="fa-file-lines" label="Reports" />
          <Ni id="settings" icon="fa-gear" label="Settings & Access" />
        </div>

        <div
          className={`mt-auto flex shrink-0 items-center border-t border-border bg-navy2 ${
            sidebarCollapsed ? 'flex-col justify-center gap-2 px-0 py-2.5' : 'gap-2.5 px-[18px] py-3.5'
          }`}
        >
          <button
            type="button"
            className={`flex min-w-0 items-center gap-2.5 bg-transparent p-0 text-left ${sidebarCollapsed ? '' : 'flex-1'}`}
            onClick={() => nav('profile')}
            title="My Profile"
          >
            <div className={`flex shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-brand to-brand-dark font-bold text-white ${
              sidebarCollapsed ? 'h-8 w-8 text-[11px]' : 'h-9 w-9 text-[13px]'
            }`}>
              {profile.initials || 'SA'}
            </div>
            {!sidebarCollapsed && (
              <div className="min-w-0 flex-1">
                <div className="text-xs font-semibold text-text-strong">{profile.name}</div>
                <div className="text-[10px] text-text">{profile.role}</div>
              </div>
            )}
          </button>
          <button
            type="button"
            className={`flex shrink-0 cursor-pointer items-center justify-center rounded-lg border border-border bg-card p-0 text-text transition-all hover:border-danger hover:bg-danger hover:text-white ${
              sidebarCollapsed ? 'h-8 w-8 text-[12px]' : 'ml-auto h-[34px] w-[34px] text-[13px]'
            }`}
            title="Log out"
            aria-label="Log out"
            onClick={onLogout}
          >
            <i className="fa-solid fa-right-from-bracket"></i>
          </button>
        </div>
      </nav>

      {/* 2. MAIN WORKSPACE */}
      <div id="main" className="relative z-[1] flex min-w-0 flex-1 flex-col overflow-hidden">
        <header
          id="topbar"
          className="relative flex h-[58px] shrink-0 items-center gap-3 border-b border-border bg-navy2 px-5"
        >
          <div id="pg-title" className="flex flex-1 items-center gap-2 text-[15px] font-bold text-text">
            <i className={`fa-solid ${TITLES[activeScreen]?.[0] || 'fa-gauge-high'} text-base text-brand`}></i>
            <span>{TITLES[activeScreen]?.[1] || 'Dashboard'}</span>
          </div>
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 transition-all hover:border-brand hover:bg-navy3 hover:text-brand-light"
            onClick={toggleTheme}
            title={theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme'}
            aria-label="Toggle light and dark theme"
          >
            <i className={`fa-solid ${theme === 'dark' ? 'fa-sun' : 'fa-moon'}`}></i>
            {theme === 'dark' ? 'Light' : 'Dark'}
          </button>
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white transition-all hover:bg-brand-dark"
            onClick={() => nav('create')}
          >
            <i className="fa-solid fa-keyboard"></i> Data Entry
          </button>
          <button
            type="button"
            className="inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-[rgba(230,81,0,0.4)] bg-[rgba(230,81,0,0.15)] px-3 py-1.5 text-[11px] text-[#EF6C00] transition-all"
            onClick={() => onOpenForm('m-escalate')}
          >
            <i className="fa-solid fa-arrow-up-right-from-square"></i> Escalate
          </button>
          <button
            type="button"
            className="relative inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 transition-all hover:border-brand hover:text-brand-light"
            title="Notifications"
          >
            <i className="fa-solid fa-bell"></i>
            {inboxCount > 0 && (
              <span className="absolute -top-1.5 -right-1.5 rounded-lg bg-danger px-1.5 py-px text-[9px] font-bold text-white">
                {inboxCount}
              </span>
            )}
          </button>
        </header>

        {/* Scrolling Content */}
        <div
          id="content"
          className="min-h-0 flex-1 overflow-y-auto p-5 [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-thumb]:rounded-[3px] [&::-webkit-scrollbar-thumb]:bg-border"
        >
          {/* SCREEN: DASHBOARD */}
          {activeScreen === 'dash' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-dash">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Safety Assistant Dashboard</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">Registers, acknowledgements and data entry for the Safety Division</div>
                </div>
              </div>

              {/* AI Insight — collapsible (DPA-style) */}
              <CollapsibleNotice
                variant="ai"
                title="DexCentral AI Safety Insight"
                icon="fa-robot"
                count={waitingSA.length + certAlerts.length}
                defaultOpen
              >
                {chaseBul ? (
                  <>
                    <strong>{chaseBul.id}</strong> is at day {chaseBul.data?.day || 5} —{' '}
                    {(chaseBul.data?.missing || []).join(' and ') || 'vessels'} have not acknowledged.
                    Send reminders today; at day 10 it escalates to the Safety Manager.{' '}
                    {certAlerts.length} certificate{certAlerts.length === 1 ? '' : 's'} need attention.
                  </>
                ) : waitingSA.length === 0 && certs.length === 0 ? (
                  <>Portal is ready — <strong>no records yet</strong>. Use Data Entry when vessel papers arrive.</>
                ) : (
                  <>
                    <strong>{waitingSA.length} item{waitingSA.length === 1 ? '' : 's'}</strong> waiting in Live Inbox.
                    Certificate tracker shows {certAlerts.length} alert(s).
                  </>
                )}
              </CollapsibleNotice>

              <CollapsibleNotice
                variant="alert"
                title={
                  certAlerts.length
                    ? `${certAlerts.length} certificate alert(s) — expiry / expired items need attention`
                    : 'No certificate alerts'
                }
                count={certAlerts.length}
                defaultOpen={certAlerts.length > 0}
                dockOffset={56}
              >
                <div className="text-text2" style={{ fontSize: 12 }}>
                  {certAlerts.length
                    ? certAlerts.slice(0, 3).map((c) => `${c.id} · ${c.vessel} · ${c.status}`).join(' · ')
                    : 'Certificate tracker is clear.'}
                  {waitingSA.length > 0 ? ` · ${waitingSA.length} Live Inbox item(s) waiting on you.` : ''}
                </div>
              </CollapsibleNotice>

              {/* KPI Tiles — shells always visible */}
              <div className="mb-[18px] flex flex-wrap gap-3.5">
                <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Acknowledgements to chase</div>
                  <div className="sa-kpi-num my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--gold)' }}>
                    {records.filter((r) => r.wf === 'WF-BUL' && DataService.isOpen(r) && DataService.roleAt(r) === 'SA').length}
                  </div>
                  <div className="text-[10.5px] text-text2">{chaseBul ? chaseBul.id : 'Bulletins pending'}</div>
                </div>
                <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Drill register updates</div>
                  <div className="sa-kpi-num my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong">
                    {records.filter((r) => r.wf === 'WF-DRILL' && DataService.isOpen(r) && DataService.roleAt(r) === 'SA').length}
                  </div>
                  <div className="text-[10.5px] text-text2">Evaluated, not filed</div>
                </div>
                <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Certificates ≤ 30 days</div>
                  <div className="sa-kpi-num my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong" style={{ color: 'var(--danger)' }}>
                    {certs.filter((c) => c.status !== 'Valid').length}
                  </div>
                  <div className="text-[10.5px] text-text2">{certAlerts.some((c) => c.status === 'Expired') ? '1 already expired' : 'Expiring or expired'}</div>
                </div>
                <div className="relative min-w-[150px] flex-1 rounded-xl border border-border bg-card px-4 pb-3.5 pl-[22px] pt-4 shadow-[0_4px_14px_rgba(13,27,42,0.12)] before:pointer-events-none before:absolute before:bottom-2.5 before:left-0 before:top-2.5 before:w-1 before:rounded-r-[3px] before:bg-brand">
                  <div className="text-[10px] font-semibold uppercase tracking-[0.5px] text-text2">Paper records to enter</div>
                  <div className="sa-kpi-num my-1 text-[26px] font-extrabold leading-[1.15] text-text-strong">{paperQueue.length}</div>
                  <div className="text-[10.5px] text-text2">From vessel mail</div>
                </div>
              </div>

              <div className="mb-3.5 flex flex-wrap gap-3.5">
                <div className="min-w-0 flex-[1_1_calc(50%-7px)] rounded-[11px] border border-border bg-card p-[18px] ">
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[13px] font-bold text-text-strong">Today</h3>
                    <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => nav('inbox')}>Live Inbox</button>
                  </div>
                  {waitingSA.length === 0 ? (
                    <div className="px-4 py-[18px] text-center text-xs text-text2">Nothing scheduled for today</div>
                  ) : (
                    waitingSA.slice(0, 5).map((r) => (
                      <div className="flex cursor-pointer gap-3 rounded-lg border-b border-[rgba(30,58,88,0.3)] p-2.5 last:border-b-0 hover:bg-card2" key={r.id} onClick={() => nav('inbox')}>
                        <div className="flex h-[34px] w-[34px] shrink-0 items-center justify-center rounded-lg border border-border text-[13px]" style={{ borderColor: 'var(--brand)', color: 'var(--brand)' }}>
                          <i className="fa-solid fa-inbox"></i>
                        </div>
                        <div className="min-w-0">
                          <div className="text-xs font-semibold text-text">{r.title}</div>
                          <div className="mt-px text-[10.5px] text-text2">{r.id} · {r.vessel}</div>
                        </div>
                      </div>
                    ))
                  )}
                </div>

                <div className="min-w-0 flex-[1_1_calc(50%-7px)] rounded-[11px] border border-border bg-card p-[18px] ">
                  <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-[13px] font-bold text-text-strong">Paper records received</h3>
                    <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => nav('create')}>Enter</button>
                  </div>
                  <PagedTable
                    items={paperView}
                    pageSize={5}
                    emptyLabel="No paper records received"
                    emptyColSpan={4}
                    headers={['From', 'Document', 'Received', '']}
                    renderRow={(row) => (
                      <tr key={row.document + row.received}>
                        <td>{row.from}</td>
                        <td>{row.document}</td>
                        <td>{row.received}</td>
                        <td>
                          <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => onOpenForm(row.form)}>
                            Enter
                          </button>
                        </td>
                      </tr>
                    )}
                  />
                </div>
              </div>
            </div>
          )}

          {/* SCREEN: LIVE INBOX */}
          {activeScreen === 'inbox' && (
            <LiveInboxScreen
              currentRole="SA"
              onAct={(id) => {
                const fid = formForRecord(id);
                if (fid) onOpenForm(fid, id);
              }}
              onShowTrail={onShowTrail}
              onToast={(msg) => console.log(msg)}
            />
          )}

          {/* SCREEN: WORKFLOWS */}
          {activeScreen === 'workflows' && (
            <WorkflowsScreen
              currentRole="SA"
              onStartWorkflow={(fid) => onOpenForm(fid)}
              onShowTrail={onShowTrail}
            />
          )}

          {/* SCREEN: ESCALATION MATRIX */}
          {activeScreen === 'escmatrix' && (
            <EscalationMatrixScreen currentRole="SA" myLevel={1} />
          )}

          {/* SCREEN: ESCALATIONS */}
          {activeScreen === 'escalations' && (
            <EscalationsScreen
              currentRole="SA"
              onOpenForm={onOpenForm}
              onShowTrail={onShowTrail}
              onNavMatrix={() => nav('escmatrix')}
            />
          )}

          {/* SCREEN: SAFETY BUDGET (VIEW) */}
          {activeScreen === 'budget' && <BudgetScreen />}

          {/* SCREEN: MY TASKS */}
          {activeScreen === 'tasks' && (
            <TasksScreen
              currentRole="SA"
              myLevel={1}
              onOpenForm={onOpenForm}
              onShowTrail={onShowTrail}
            />
          )}

          {/* SCREEN: DATA ENTRY HUB */}
          {activeScreen === 'create' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-create">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Data Entry</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">
                    Enter reports the vessel sent by email or on paper. They are recorded as the Master&apos;s report, entered on his behalf — link each one to the drill or toolbox talk the office scheduled.
                  </div>
                </div>
              </div>
              <div className="grid grid-cols-[repeat(auto-fill,minmax(215px,1fr))] gap-3">
                <div className="flex cursor-pointer items-start gap-3 rounded-[11px] border border-border bg-card p-3.5 transition-all hover:border-brand" onClick={() => onOpenForm('f-drill-report')}>
                  <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[9px] bg-brand-glow text-[15px] text-brand-light"><i className="fa-solid fa-person-running"></i></div>
                  <div>
                    <div className="text-[12.5px] font-bold text-text-strong">Drill Report from Vessel</div>
                    <div className="mt-0.5 text-[10.5px] leading-[1.35] text-text2">Photos, notes, observations, lessons → FSO evaluates</div>
                  </div>
                </div>
                <div className="flex cursor-pointer items-start gap-3 rounded-[11px] border border-border bg-card p-3.5 transition-all hover:border-brand" onClick={() => onOpenForm('f-tbt-report')}>
                  <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[9px] bg-brand-glow text-[15px] text-brand-light"><i className="fa-solid fa-chalkboard-user"></i></div>
                  <div>
                    <div className="text-[12.5px] font-bold text-text-strong">Toolbox Talk / Training Report</div>
                    <div className="mt-0.5 text-[10.5px] leading-[1.35] text-text2">Attendance, photos, notes → FSO reviews</div>
                  </div>
                </div>
                <div className="flex cursor-pointer items-start gap-3 rounded-[11px] border border-border bg-card p-3.5 transition-all hover:border-brand" onClick={() => onOpenForm('f-mtg-report')}>
                  <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[9px] bg-brand-glow text-[15px] text-brand-light"><i className="fa-solid fa-people-group"></i></div>
                  <div>
                    <div className="text-[12.5px] font-bold text-text-strong">Safety Meeting Minutes</div>
                    <div className="mt-0.5 text-[10.5px] leading-[1.35] text-text2">Actions, photos → FSO reviews</div>
                  </div>
                </div>
                <div className="flex cursor-pointer items-start gap-3 rounded-[11px] border border-border bg-card p-3.5 transition-all hover:border-brand" onClick={() => onOpenForm('f-ppe')}>
                  <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[9px] bg-brand-glow text-[15px] text-brand-light"><i className="fa-solid fa-helmet-safety"></i></div>
                  <div>
                    <div className="text-[12.5px] font-bold text-text-strong">PPE Issue</div>
                    <div className="mt-0.5 text-[10.5px] leading-[1.35] text-text2">Per crew member</div>
                  </div>
                </div>
                <div className="flex cursor-pointer items-start gap-3 rounded-[11px] border border-border bg-card p-3.5 transition-all hover:border-brand" onClick={() => onOpenForm('f-cert')}>
                  <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[9px] bg-brand-glow text-[15px] text-brand-light"><i className="fa-solid fa-certificate"></i></div>
                  <div>
                    <div className="text-[12.5px] font-bold text-text-strong">Certificate / Service</div>
                    <div className="mt-0.5 text-[10.5px] leading-[1.35] text-text2">Expiry alerts 60/30/7 days</div>
                  </div>
                </div>
                <div className="flex cursor-pointer items-start gap-3 rounded-[11px] border border-border bg-card p-3.5 transition-all hover:border-brand" onClick={() => onOpenForm('f-obs')}>
                  <div className="flex h-[38px] w-[38px] shrink-0 items-center justify-center rounded-[9px] bg-brand-glow text-[15px] text-brand-light"><i className="fa-solid fa-clipboard-check"></i></div>
                  <div>
                    <div className="text-[12.5px] font-bold text-text-strong">Safety Observation</div>
                    <div className="mt-0.5 text-[10.5px] leading-[1.35] text-text2">From vessel observation cards</div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN: HIERARCHY */}
          {activeScreen === 'hierarchy' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-hierarchy">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Hierarchy</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">
                    You report to the Fleet Safety Officer (L2) and receive tasks from the Safety Superintendent and Safety Manager
                  </div>
                </div>
              </div>
              <div className="rounded-[11px] border border-border bg-card p-[18px] ">
                <div className="flex flex-col items-center gap-1.5 py-2.5">
                  <div className="flex flex-wrap justify-center gap-3">
                    <div className="min-w-[150px] rounded-[9px] border border-border bg-card2 px-3.5 py-2.5 text-center">
                      <div className="text-[9px] font-bold tracking-[0.5px] text-text2">L4</div>
                      <div className="text-[11.5px] font-bold text-text-strong">Safety Manager</div>
                      <div className="mt-0.5 text-[10px] text-text2">Capt. James Wilson</div>
                    </div>
                  </div>
                  <div className="text-[13px] text-text2"><i className="fa-solid fa-arrow-down"></i></div>
                  <div className="flex flex-wrap justify-center gap-3">
                    <div className="min-w-[150px] rounded-[9px] border border-border bg-card2 px-3.5 py-2.5 text-center">
                      <div className="text-[9px] font-bold tracking-[0.5px] text-text2">L3</div>
                      <div className="text-[11.5px] font-bold text-text-strong">Safety Superintendent</div>
                      <div className="mt-0.5 text-[10px] text-text2">David Chen</div>
                    </div>
                  </div>
                  <div className="text-[13px] text-text2"><i className="fa-solid fa-arrow-down"></i></div>
                  <div className="flex flex-wrap justify-center gap-3">
                    <div className="min-w-[150px] rounded-[9px] border border-border bg-card2 px-3.5 py-2.5 text-center">
                      <div className="text-[9px] font-bold tracking-[0.5px] text-text2">L2 · YOUR SUPERVISOR</div>
                      <div className="text-[11.5px] font-bold text-text-strong">Fleet Safety Officer</div>
                      <div className="mt-0.5 text-[10px] text-text2">Ahmad Hassan</div>
                    </div>
                  </div>
                  <div className="text-[13px] text-text2"><i className="fa-solid fa-arrow-down"></i></div>
                  <div className="flex flex-wrap justify-center gap-3">
                    <div className="min-w-[150px] rounded-[9px] border-2 border-brand bg-brand-glow px-3.5 py-2.5 text-center">
                      <div className="text-[9px] font-bold tracking-[0.5px] text-brand-light">L1 · YOU</div>
                      <div className="text-[11.5px] font-bold text-text-strong">Safety Assistant</div>
                      <div className="mt-0.5 text-[10px] text-text2">{profile.name || 'Priya Sharma'}</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* SCREEN: BULLETIN ACKNOWLEDGEMENTS */}
          {activeScreen === 'acks' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-acks">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Bulletin Acknowledgements</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">Chase at day 5 · Safety Manager at day 10 · DPA at day 14</div>
                </div>
              </div>
              <PagedTable
                tableId="tbl-ack"
                items={bulletins}
                pageSize={8}
                emptyLabel="No records"
                emptyColSpan={7}
                headers={['Bulletin', 'Title', 'Issued', 'Acknowledged', 'Missing', 'Day', 'Action']}
                renderRow={(r) => {
                  const missing = (r.data?.missing || []).join(', ') || '—';
                  const ack = r.data?.acknowledgements || [];
                  const day = r.data?.day;
                  const open = DataService.isOpen(r);
                  return (
                    <tr key={r.id}>
                      <td><strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>{r.id}</strong></td>
                      <td>{r.data?.title || r.title}</td>
                      <td>{r.created?.split(',')[0] || '—'}</td>
                      <td>{ack.length} / 5</td>
                      <td>{missing}</td>
                      <td>{day ? <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold">Day {day}</span> : '—'}</td>
                      <td>
                        {open && DataService.roleAt(r) === 'SA' ? (
                          <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-2.5 py-1 text-[10.5px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('f-ack-chase', r.id)}>Chase</button>
                        ) : (
                          <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]">Closed</span>
                        )}
                      </td>
                    </tr>
                  );
                }}
              />
            </div>
          )}

          {/* SCREEN: DRILL REGISTER */}
          {activeScreen === 'dreg' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-dreg">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Drill Register</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">SOLAS III/19 register — you close each drill after the Fleet Safety Officer&apos;s evaluation</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('f-drill-report')}>
                    <i className="fa-solid fa-plus"></i> Enter Drill Report from Vessel
                  </button>
                </div>
              </div>
              <SchedRoot
                kinds={['WF-DRILL']}
                currentRole="SA"
                onAct={(id) => {
                  const fid = formForRecord(id);
                  if (fid) onOpenForm(fid, id);
                }}
                onShowTrail={onShowTrail}
              />
              <h4 className="mb-2 mt-3.5 text-[10.5px] uppercase tracking-[0.6px] text-text2">Register — earlier drills</h4>
              <PagedTable
                tableId="tbl-drill"
                items={drills}
                pageSize={8}
                emptyLabel="No records"
                emptyColSpan={8}
                headers={['Ref', 'Vessel', 'Drill', 'Date', 'Duration', 'Participation', 'Rating', 'Status']}
                renderRow={(r) => {
                  const openReg = DataService.isOpen(r) && DataService.roleAt(r) === 'SA' && r.idx === 6;
                  return (
                    <tr key={r.id}>
                      <td><strong className="cursor-pointer text-brand-light underline decoration-dotted underline-offset-[3px]" onClick={() => onShowTrail(r.id)}>{r.id}</strong></td>
                      <td>{r.vessel}</td>
                      <td>{r.data?.drill || r.title}</td>
                      <td>{r.data?.date_done || '—'}</td>
                      <td>{r.data?.dur ? `${r.data.dur} min` : '—'}</td>
                      <td>{r.data?.crew_part || '—'}</td>
                      <td>{r.data?.shore_rating ? <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]">{r.data.shore_rating}</span> : <span className="text-text2">—</span>}</td>
                      <td>
                        {openReg ? (
                          <button type="button" className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-2.5 py-1 text-[10.5px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('f-reg-update', r.id)}>Update register</button>
                        ) : r.status === 'Closed' || r.data?.register === 'Filed' ? (
                          <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]">Closed</span>
                        ) : (
                          <span className="text-text2">{DataService.stepAt(r)[1]}</span>
                        )}
                      </td>
                    </tr>
                  );
                }}
              />
            </div>
          )}

          {/* SCREEN: CERTIFICATE TRACKER */}
          {activeScreen === 'certs' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-certs">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Certificate Tracker</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">Safety equipment service certificates</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('f-cert')}>
                    <i className="fa-solid fa-plus"></i> Certificate
                  </button>
                </div>
              </div>
              <PagedTable
                tableId="tbl-cert"
                items={certsView}
                pageSize={8}
                emptyLabel="No records"
                emptyColSpan={7}
                headers={['Ref', 'Vessel', 'Certificate', 'Item', 'Done', 'Expires', 'Status']}
                renderRow={(c) => {
                  const badge = c.status === 'Valid' ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]' : c.status === 'Expired' || c.status === 'Condemned' ? 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(232,69,69,0.28)] bg-[rgba(232,69,69,0.14)] text-[#e84545]' : 'inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(244,185,66,0.28)] bg-[rgba(244,185,66,0.14)] text-gold';
                  return (
                    <tr key={c.id}>
                      <td><strong>{c.id}</strong></td>
                      <td>{c.vessel}</td>
                      <td>{c.cert}</td>
                      <td>{c.item}</td>
                      <td>{c.done}</td>
                      <td>{c.expires}</td>
                      <td><span className={`b${badge}`}>{c.status}</span></td>
                    </tr>
                  );
                }}
              />
            </div>
          )}

          {/* SCREEN: TRAINING RECORDS & MEETINGS */}
          {activeScreen === 'training' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-training">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Training Records &amp; Meetings</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">Toolbox talks, onboard training and safety meeting minutes from vessels</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text2 cursor-pointer transition-all hover:border-brand hover:text-brand-light" onClick={() => onOpenForm('f-mtg-report')}>
                    <i className="fa-solid fa-people-group"></i> Enter Meeting Minutes
                  </button>
                  <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('f-tbt-report')}>
                    <i className="fa-solid fa-plus"></i> Enter Toolbox Talk Report
                  </button>
                </div>
              </div>
              <SchedRoot
                kinds={['WF-TBT', 'WF-MTG']}
                currentRole="SA"
                onAct={(id) => {
                  const fid = formForRecord(id);
                  if (fid) onOpenForm(fid, id);
                }}
                onShowTrail={onShowTrail}
              />
            </div>
          )}

          {/* SCREEN: PPE REGISTER */}
          {activeScreen === 'ppe' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-ppe">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">PPE Register</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">PPE issued per crew member</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('f-ppe')}>
                    <i className="fa-solid fa-plus"></i> PPE Issue
                  </button>
                </div>
              </div>
              <PagedTable
                tableId="tbl-ppe"
                items={ppeView}
                pageSize={8}
                emptyLabel="No records yet"
                emptyColSpan={8}
                headers={['Ref', 'Vessel', 'Crew', 'Rank', 'Item', 'Qty', 'Date', 'Status']}
                renderRow={(row) => (
                  <tr key={row.id}>
                    <td><strong>{row.id}</strong></td>
                    <td>{row.vessel}</td>
                    <td>{row.crew}</td>
                    <td>{row.rank}</td>
                    <td>{row.item}</td>
                    <td>{row.qty}</td>
                    <td>{row.date}</td>
                    <td><span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] text-[#2ecc71]">{row.status}</span></td>
                  </tr>
                )}
              />
            </div>
          )}

          {/* SCREEN: REPORTS */}
          {activeScreen === 'reports' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-reports">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Reports</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">Register exports you can generate from Safety Assistant records</div>
                </div>
                <div className="flex flex-wrap gap-2">
                  <button className="inline-flex items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-brand bg-brand px-3 py-1.5 text-[11px] text-white cursor-pointer transition-all hover:bg-brand-dark hover:text-white" onClick={() => onOpenForm('m-report')}>
                    <i className="fa-solid fa-file-export"></i> Generate
                  </button>
                </div>
              </div>

              <div className="mb-[18px] grid grid-cols-[repeat(auto-fill,minmax(240px,1fr))] gap-3.5">
                {[
                  { name: 'Drill Compliance', desc: 'Scheduled vs completed drills by vessel this period', icon: 'fa-person-running' },
                  { name: 'Certificate Tracker Export', desc: 'Expiry, condemned and due-within-30-days items', icon: 'fa-certificate' },
                  { name: 'PPE Issues Summary', desc: 'PPE issued per crew member and vessel', icon: 'fa-helmet-safety' },
                  { name: 'Bulletin Acknowledgements', desc: 'Chase list — outstanding vessel acknowledgements', icon: 'fa-envelope-circle-check' },
                  { name: 'Training Records Export', desc: 'Toolbox talks and onboard training register', icon: 'fa-chalkboard-user' },
                  { name: 'Monthly Fleet Safety Report', desc: 'Pack for the Safety Manager monthly report', icon: 'fa-file-lines' },
                ].map((card) => (
                  <div key={card.name} className="rounded-[11px] border border-border bg-card p-4">
                    <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-brand-glow text-brand">
                      <i className={`fa-solid ${card.icon}`}></i>
                    </div>
                    <div className="text-[13px] font-bold text-text-strong">{card.name}</div>
                    <div className="mb-3 mt-1 text-[11px] text-text2">{card.desc}</div>
                    <button
                      type="button"
                      className="inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-3 py-1.5 text-[11px] text-text"
                      onClick={() => onOpenForm('m-report')}
                    >
                      <i className="fa-solid fa-file-export"></i> Generate
                    </button>
                  </div>
                ))}
              </div>

              <div className="rounded-[11px] border border-border bg-card p-[18px]">
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[13px] font-bold text-text-strong">Recently generated</h3>
                </div>
                <PagedTable
                  items={[
                    { id: 'RPT-2026-041', name: 'Drill Compliance', period: 'April 2026', vessels: 'All vessels', format: 'PDF', on: '28 Apr 2026', status: 'Ready' },
                    { id: 'RPT-2026-038', name: 'Certificate Tracker Export', period: 'YTD 2026', vessels: 'All vessels', format: 'Excel', on: '21 Apr 2026', status: 'Ready' },
                    { id: 'RPT-2026-033', name: 'PPE Issues Summary', period: 'Q1 2026', vessels: 'MV Sea Venture', format: 'PDF', on: '12 Apr 2026', status: 'Ready' },
                  ]}
                  pageSize={8}
                  emptyLabel="No reports generated yet"
                  headers={['Ref', 'Report', 'Period', 'Vessels', 'Format', 'Generated on', 'Status', 'Action']}
                  renderRow={(row) => (
                    <tr key={row.id}>
                      <td><strong>{row.id}</strong></td>
                      <td>{row.name}</td>
                      <td>{row.period}</td>
                      <td>{row.vessels}</td>
                      <td>{row.format}</td>
                      <td>{row.on}</td>
                      <td>
                        <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border border-[rgba(46,204,113,0.28)] bg-[rgba(46,204,113,0.14)] px-2 py-0.5 text-[10.5px] font-semibold text-[#2ecc71]">
                          {row.status}
                        </span>
                      </td>
                      <td>
                        <button type="button" className="inline-flex cursor-pointer items-center gap-[5px] whitespace-nowrap rounded-[7px] border border-border bg-card2 px-2.5 py-1 text-[10.5px] text-text">
                          <i className="fa-solid fa-download"></i> Download
                        </button>
                      </td>
                    </tr>
                  )}
                />
              </div>
            </div>
          )}

          {activeScreen === 'profile' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-profile">
              <SafetyAssistantProfilePage />
            </div>
          )}

          {/* SCREEN: SETTINGS & ACCESS */}
          {activeScreen === 'settings' && (
            <div className="block animate-[fadeIn_0.15s_ease-in-out]" id="s-settings">
              <div className="mb-[18px] flex flex-wrap items-start justify-between gap-3">
                <div>
                  <h2 className="text-lg font-extrabold tracking-[-0.2px] text-text-strong">Settings &amp; Access</h2>
                  <div className="mt-0.5 text-[11.5px] text-text2">Managed by the DPA</div>
                </div>
              </div>
              <div className="rounded-[11px] border border-border bg-card p-[18px] ">
                <div className="mb-3.5 flex flex-wrap items-center justify-between gap-2">
                  <h3 className="text-[13px] font-bold text-text-strong">Safety Assistant (L1) — Access</h3>
                  <span className="inline-flex items-center gap-[3px] whitespace-nowrap rounded-[20px] border px-2 py-0.5 text-[10.5px] font-semibold border-[rgba(152,175,199,0.18)] bg-[rgba(152,175,199,0.1)] text-text2">Read only</span>
                </div>
                <PagedTable
                  items={[
                    {
                      id: '1',
                      mod: 'Drill records, training, meetings, PPE, certificates, observations',
                      acc: 'DATA ENTRY',
                      accCls: 'full',
                      notes: 'Entered records are owned by the Fleet Safety Officer',
                    },
                    {
                      id: '2',
                      mod: 'Bulletin acknowledgements',
                      acc: 'CHASE',
                      accCls: 'full',
                      notes: 'Pass to Safety Manager at day 10',
                    },
                    {
                      id: '3',
                      mod: 'Drill register',
                      acc: 'UPDATE',
                      accCls: 'full',
                      notes: 'After evaluation only',
                    },
                    {
                      id: '4',
                      mod: 'Incidents, RAs, CAPA, inspections',
                      acc: 'VIEW',
                      accCls: 'view',
                      notes: 'No decisions',
                    },
                    {
                      id: '5',
                      mod: 'Approvals, spend',
                      acc: 'HIDDEN',
                      accCls: 'hid',
                      notes: '$0 authority',
                    },
                    {
                      id: '6',
                      mod: 'Safety budget (lines, bills, reports)',
                      acc: 'VIEW',
                      accCls: 'view',
                      notes: 'Read-only; the DPA can hide it per RBAC',
                    },
                  ]}
                  pageSize={8}
                  emptyColSpan={3}
                  headers={['Module', 'Access', 'Notes']}
                  renderRow={(row) => (
                    <tr key={row.id}>
                      <td>{row.mod}</td>
                      <td><span className={({full:'inline-block rounded px-[7px] py-0.5 text-[10px] font-bold bg-[rgba(46,204,113,0.15)] text-[#2ecc71]',view:'inline-block rounded px-[7px] py-0.5 text-[10px] font-bold bg-[rgba(152,175,199,0.12)] text-text2',hid:'inline-block rounded px-[7px] py-0.5 text-[10px] font-bold bg-[rgba(232,69,69,0.12)] text-[#e84545]',appr:'inline-block rounded px-[7px] py-0.5 text-[10px] font-bold bg-[rgba(26,143,227,0.15)] text-[#1a8fe3]'})[row.accCls] || 'inline-block rounded px-[7px] py-0.5 text-[10px] font-bold bg-[rgba(152,175,199,0.12)] text-text2'}>{row.acc}</span></td>
                      <td>{row.notes}</td>
                    </tr>
                  )}
                />
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
