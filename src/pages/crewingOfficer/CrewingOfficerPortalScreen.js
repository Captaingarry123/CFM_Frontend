import React, { useEffect, useRef, useState } from 'react';
import { populateRankSelects } from '../../constants/crewRanks';
import { populateVesselSelects, getClientVessels } from '../../constants/clientFleet';
import { enhanceTables } from './coTableEnhance';
import CrewChangeActionModal from '../../components/CrewChangeActionModal';
import CrewChangeCalendarDayModal from '../../components/CrewChangeCalendarDayModal';
import CertificateViewModal from '../../components/CertificateViewModal';
import SignOnOffViewModal from '../../components/SignOnOffViewModal';
import {
  buttonText,
  createFromForm,
  decideApproval,
  fetchCrewChangesForTab,
  fetchCrewChangeHistory,
  fetchLiveCrewChangesForPlanning,
  paintApprovalTable,
  resolveActorRoleKey,
  paintCrewChangeTable,
  paintCrewChangeSelects,
  paintCrewChangeCalendar,
  getCalendarDayItems,
  isBackendCrewChangeId,
  isSignOnOffRecord,
  crewChangeTableTabIndex,
  highlightCrewChangeRow,
  paintLoadingTable,
  updateCrewChangeStatCards,
  getLocalSignOnOff,
  deleteSignOnOffRecord,
  masterComplete,
} from '../../services/crewChangeWiring';
import { getApprovalInboxApi, listApprovals, submitCrewChange } from '../../services/crewChangesApi';
import {
  submitApprovalById,
  fetchMyApprovalSubmissions,
  fetchPendingApprovalsList,
  paintMyApprovalsTable,
  paintApprovalHistoryTable,
  updateApprovalHeaderBadge,
} from '../../services/approvalWiring';
import { getApproval } from '../../services/crewChangesApi';
import { CREW_REFRESH_EVENTS, LIVE_EVENTS, subscribeToLiveEvents, subscribeToPortalLiveRefresh } from '../../services/socket';
import {
  loadActiveAssignments,
  loadExpiringAssignments,
  loadRotationAssignments,
  loadCertificates,
  loadCriticalCertificates,
  loadExpiredCriticalCertificates,
  loadExpiringCertificates,
  paintAssignmentsTable,
  paintBackToBackPairs,
  paintCertificatesTable,
} from '../../services/assignmentsWiring';
import {
  loadClientCrewList,
  paintCrewDatabaseTable,
  updateCrewDbStatCards,
  filterClientCrew,
  createQuickAddCrewFromForm,
} from '../../services/clientCrewWiring';
import {
  populateCertificateCrewSelect,
  uploadCertificateFromForm,
} from '../../services/certificateUploadWiring';
import {
  submitScreeningFromForm,
  loadScreeningCandidates,
  paintCandidateSelect as paintScreeningCandidateSelect,
  paintPendingScreeningTable,
  updateScreeningStatCards,
} from '../../services/screeningWiring';
import {
  paintCandidateSelect,
  paintPipelineTable,
  paintInterviewTable,
  paintRejectionReports,
  submitCreateCandidateFromForm,
  submitScheduleInterviewFromForm,
  submitInterviewOutcomeFromForm,
  passToInterview,
  rejectWithPrompt,
  acceptWithConfirm,
  loadAllPipelineCandidates,
  listInterviews,
  listRejections,
  ensureInterviewerSelect,
} from '../../services/recruitmentWiring';
import { moveCandidateStage } from '../../services/recruitmentApi';
import toast from 'react-hot-toast';
import { appConfirm } from '../../utils/appDialog';

const TAB_STATE_STORAGE_KEY = 'co-portal-tab-state';

const decodeHtml = (value = '') =>
  String(value)
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const getStoredTabIndex = (screenId, fallback = 0) => {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    if (!raw) return fallback;
    const parsed = JSON.parse(raw);
    return typeof parsed?.[screenId] === 'number' ? parsed[screenId] : fallback;
  } catch {
    return fallback;
  }
};

const storeTabIndex = (screenId, index) => {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[screenId] = index;
    localStorage.setItem(TAB_STATE_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore
  }
};

const activateNestedTab = (tabBtn) => {
  const tabsEl = tabBtn.closest('.tabs');
  if (!tabsEl) return false;

  const screenRoot = tabBtn.closest('.screen.active');
  if (tabsEl.parentElement === screenRoot) return false;

  const container = tabsEl.parentElement;
  if (!container) return false;

  const tabButtons = Array.from(tabsEl.querySelectorAll('.tb'));
  const idx = tabButtons.indexOf(tabBtn);
  if (idx < 0) return false;

  tabButtons.forEach((btn) => btn.classList.remove('active'));
  tabBtn.classList.add('active');

  const panels = Array.from(container.children).filter((el) => el.classList.contains('tp'));
  panels.forEach((panel, panelIdx) => {
    panel.classList.toggle('active', panelIdx === idx);
  });

  return true;
};

/** Screens that use the same tab layout as the Crewing Superintendent portal (no co-screen-card wrapper). */
const SUPT_LAYOUT_SCREEN_IDS = new Set(['s-rotation']);

const CrewingOfficerPortalScreen = ({ screenId, structure, onNavigate, onOpenModal, refreshKey = 0, user = null }) => {
  const panelRef = useRef(null);
  const [detailCcId, setDetailCcId] = useState('');
  const [calendarDayModal, setCalendarDayModal] = useState(null);
  const [pendingTableView, setPendingTableView] = useState(null);
  const [sooViewRecord, setSooViewRecord] = useState(null);
  const [certView, setCertView] = useState(null);
  const [refreshTick, setRefreshTick] = useState(0);
  const crewCacheRef = useRef([]);
  const certCacheRef = useRef([]);
  /** Same screen+tab → skip "Loading…" overlay; Socket.io silent repaint only */
  const liveLoadKeyRef = useRef('');
  const tabCount = structure?.tabs?.length ?? 0;
  const clampTabIndex = (idx) => {
    if (tabCount <= 0) return 0;
    if (idx < 0) return 0;
    if (idx >= tabCount) return Math.max(0, tabCount - 1);
    return idx;
  };
  const [activeTabIndex, setActiveTabIndex] = useState(() =>
    clampTabIndex(getStoredTabIndex(screenId, structure?.defaultTabIndex ?? 0))
  );

  // Realtime Socket.IO — crew changes, approvals, certificates, audit
  useEffect(() => {
    const unsub = subscribeToPortalLiveRefresh(() => {
      setRefreshTick((t) => t + 1);
    });
    const unsubApproval = subscribeToLiveEvents([LIVE_EVENTS.APPROVAL], () => {
      setRefreshTick((t) => t + 1);
    });
    const unsubCrew = subscribeToLiveEvents(CREW_REFRESH_EVENTS, () => {
      setRefreshTick((t) => t + 1);
    });
    return () => {
      if (typeof unsub === 'function') unsub();
      if (typeof unsubApproval === 'function') unsubApproval();
      if (typeof unsubCrew === 'function') unsubCrew();
    };
  }, []);

  useEffect(() => {
    const pendingUpload = sessionStorage.getItem('co-cert-open-upload');
    if (screenId === 's-stcw' && pendingUpload === '1') {
      sessionStorage.removeItem('co-cert-open-upload');
      setActiveTabIndex(1);
      return;
    }
    setActiveTabIndex(
      clampTabIndex(getStoredTabIndex(screenId, structure?.defaultTabIndex ?? 0))
    );
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [screenId, structure?.defaultTabIndex, tabCount]);

  useEffect(() => {
    if (!structure?.hasTabs) return;
    storeTabIndex(screenId, activeTabIndex);
  }, [screenId, activeTabIndex, structure?.hasTabs]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return;
    const targets = root.querySelectorAll('[data-show-on-tab]');
    targets.forEach((el) => {
      const allowed = String(el.getAttribute('data-show-on-tab') || '')
        .split(',')
        .map((s) => s.trim())
        .filter(Boolean);
      const visible = allowed.includes(String(activeTabIndex));
      el.style.display = visible ? '' : 'none';
    });
  }, [activeTabIndex, structure]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;
    let cancelled = false;
    const run = async () => {
      try {
        if (getClientVessels().length === 0) {
          // parent portal fetchVesselStats usually fills this
        }
        if (cancelled) return;
        populateRankSelects(root);
        populateVesselSelects(root, { force: true });
      } catch (err) {
        console.error('[CO] screen vessel hydrate failed', err);
      }
    };
    run();
    return () => {
      cancelled = true;
    };
  }, [structure, activeTabIndex, screenId]);

  // Load live crew-change / approval / sign-on / crew database lists (no static rows)
  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;
    if (!['s-crewchange', 's-approvals', 's-crewdb', 's-screening', 's-interviews', 's-talent'].includes(screenId)) return undefined;

    let cancelled = false;
    const panel = () => root.querySelector('.tp.active') || root;

    const load = async () => {
        if (screenId === 's-crewdb' && activeTabIndex !== 0) return;
      const loadKey = `${screenId}:${activeTabIndex}`;
      const silentLiveReload = liveLoadKeyRef.current === loadKey;
      if (screenId === 's-screening') {
        // Don't wipe Screening form with loading table
      } else if (!silentLiveReload) {
        paintLoadingTable(panel(), 'Loading live data…');
      }
      try {
        if (screenId === 's-screening') {
          const candidates = await loadScreeningCandidates();
          if (cancelled) return;
          updateScreeningStatCards(root, candidates);
          // 0 Add Candidate — form only
          // 1 Pending Screening
          if (activeTabIndex === 1) {
            const pending = candidates
              .filter((c) => c.stage === 'screening' || c.stage === 'applied')
              .sort((a, b) => {
                if (a.stage === 'applied' && b.stage !== 'applied') return -1;
                if (b.stage === 'applied' && a.stage !== 'applied') return 1;
                return new Date(b.updatedAt || 0) - new Date(a.updatedAt || 0);
              });
            paintPipelineTable(
              panel(),
              pending,
              { showMoveScreening: true, showPassReject: false }
            );
            enhanceTables(panel(), { force: true });
            const wrap = panel();
            if (wrap && !wrap.querySelector('[data-pending-find]')) {
              const box = document.createElement('input');
              box.setAttribute('data-pending-find', '1');
              box.placeholder = 'Find candidate…';
              box.style.cssText = 'margin:8px 0 12px;padding:8px 10px;width:100%;max-width:360px;border-radius:6px';
              const table = wrap.querySelector('table');
              if (table?.parentElement) table.parentElement.insertBefore(box, table);
              else wrap.insertBefore(box, wrap.firstChild);
              box.addEventListener('input', () => {
                const q = String(box.value || '').toLowerCase();
                wrap.querySelectorAll('tbody tr').forEach((tr) => {
                  tr.style.display = tr.textContent.toLowerCase().includes(q) ? '' : 'none';
                });
              });
            }
          }
          // 2 Screening Form
          if (activeTabIndex === 2) {
            paintScreeningCandidateSelect(
              panel(),
              candidates.filter((c) => ['applied', 'screening', 'pooled'].includes(c.stage))
            );
          }
          // 4 Screened History
          if (activeTabIndex === 4) {
            paintPendingScreeningTable(
              panel(),
              candidates.filter((c) => !['applied', 'screening'].includes(c.stage))
            );
            enhanceTables(panel(), { force: true });
          }
          return;
        }

        if (screenId === 's-talent') {
          const candidates = await loadAllPipelineCandidates();
          if (cancelled) return;
          if (activeTabIndex === 0) {
            paintPipelineTable(
              panel(),
              candidates.filter((c) => ['interview', 'offer', 'pooled'].includes(c.stage)),
              { showAccept: true }
            );
            enhanceTables(panel(), { force: true });
          } else if (activeTabIndex === 1) {
            paintPipelineTable(
              panel(),
              candidates.filter((c) => c.stage === 'pooled'),
              { readOnly: true }
            );
            enhanceTables(panel(), { force: true });
          }
          // tab 2 = Add Candidate form
          return;
        }

        if (screenId === 's-interviews') {
          const [interviewsRes, pipeline] = await Promise.all([
            listInterviews({ limit: 100 }).catch(() => ({ data: { interviews: [] } })),
            loadAllPipelineCandidates(),
          ]);
          if (cancelled) return;
          const interviews = interviewsRes?.data?.interviews || [];
          if (activeTabIndex === 0) {
            paintInterviewTable(panel(), interviews.filter((c) => !c.interview?.outcome));
            enhanceTables(panel(), { force: true });
          } else if (activeTabIndex === 1) {
            paintCandidateSelect(
              panel(),
              pipeline.filter((c) => ['interview', 'screening', 'offer'].includes(c.stage))
            );
            ensureInterviewerSelect(panel(), user || {});
          } else if (activeTabIndex === 2) {
            paintCandidateSelect(panel(), interviews);
          } else if (activeTabIndex === 3) {
            paintInterviewTable(
              panel(),
              interviews.filter((c) => c.interview?.outcome)
            );
            enhanceTables(panel(), { force: true });
          }
          return;
        }

        if (screenId === 's-crewdb') {
          const { crews } = await loadClientCrewList();
          if (cancelled) return;
          const unique = crews; // already deduped in loadClientCrewList
          crewCacheRef.current = unique;
          updateCrewDbStatCards(root, unique);
          paintCrewDatabaseTable(panel(), unique);
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-crewchange') {
          const { upcoming, history, calendar } = await fetchLiveCrewChangesForPlanning();
          if (cancelled) return;
          updateCrewChangeStatCards(root, calendar, { upcoming, history });
          paintCrewChangeSelects(root, calendar);

          if (activeTabIndex === 0) {
            paintCrewChangeTable(panel(), upcoming);
          } else if (activeTabIndex === 1) {
            paintCrewChangeCalendar(panel(), calendar);
          } else if (activeTabIndex === 3) {
            paintCrewChangeTable(panel(), history);
          }
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-approvals') {
          const actorRoleKey = resolveActorRoleKey(user || {});
          if (activeTabIndex === 0) {
            const pending = await getApprovalInboxApi()
              .then((r) => r?.data?.data || [])
              .catch(() => fetchPendingApprovalsList());
            if (cancelled) return;
            paintApprovalTable(panel(), pending, { actorRoleKey });
            updateApprovalHeaderBadge(root, pending.length);
          } else if (activeTabIndex === 1) {
            const mine = await fetchMyApprovalSubmissions();
            if (cancelled) return;
            paintMyApprovalsTable(root, mine, { actorRoleKey });
          } else if (activeTabIndex === 2) {
            const history = await listApprovals({
              includeHistory: true,
              mineOnly: 'false',
            }).then((r) => r?.data?.data || []);
            if (cancelled) return;
            paintApprovalHistoryTable(root, history);
          }
          enhanceTables(panel(), { force: true });
          return;
        }

      } catch (err) {
        console.error('[CO] live load failed', err);
        if (!cancelled && !silentLiveReload) {
          paintLoadingTable(panel(), 'Failed to load. Retry by switching tabs.');
        }
      } finally {
        if (!cancelled) liveLoadKeyRef.current = loadKey;
      }
    };

    const frame = window.requestAnimationFrame(load);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [screenId, activeTabIndex, structure, refreshTick, refreshKey, user]);

  // Crew Database filters (client-side over live cache)
  useEffect(() => {
    if (screenId !== 's-crewdb') return undefined;
    const root = panelRef.current;
    if (!root) return undefined;

    const applyFilters = () => {
      const panel = root.querySelector('.tp.active') || root;
      const search = panel.querySelector('input[type="text"], input[placeholder*="Search" i]')?.value || '';
      const selects = Array.from(panel.querySelectorAll('select'));
      const vessel = selects.find((s) => /vessel/i.test(s.closest('.fi')?.querySelector('label')?.textContent || ''))?.value || '';
      const status = selects.find((s) => /status/i.test(s.closest('.fi')?.querySelector('label')?.textContent || ''))?.value || '';
      const rank = selects.find((s) => /rank/i.test(s.closest('.fi')?.querySelector('label')?.textContent || ''))?.value || '';
      const filtered = filterClientCrew(crewCacheRef.current, { search, vessel, status, rank });
      paintCrewDatabaseTable(panel, filtered);
      enhanceTables(panel, { force: true });
    };

    root.addEventListener('input', applyFilters);
    root.addEventListener('change', applyFilters);
    return () => {
      root.removeEventListener('input', applyFilters);
      root.removeEventListener('change', applyFilters);
    };
  }, [screenId, activeTabIndex, refreshTick, refreshKey]);

  // STEP 2 — Rotation + STEP 3 — Certificates (shared read-only data)
  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;
    if (!['s-rotation', 's-stcw', 's-expiry'].includes(screenId)) return undefined;

    let cancelled = false;
    const panel = () => root.querySelector('.tp.active') || root;

    const load = async () => {
      const loadKey = `${screenId}:${activeTabIndex}`;
      const silentLiveReload = liveLoadKeyRef.current === loadKey;
      try {
        if (screenId === 's-rotation') {
          if (activeTabIndex === 1) return;
          if (activeTabIndex === 0 && !silentLiveReload) paintLoadingTable(panel(), 'Loading live data…');
          const items = await loadRotationAssignments();
          if (cancelled) return;
          if (activeTabIndex === 2) {
            paintBackToBackPairs(panel(), items);
            return;
          }
          paintAssignmentsTable(panel(), items, 'rotation');
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-stcw') {
          if (activeTabIndex === 1) {
            // Upload form — hydrate ALL crew into dropdown (rebuild custom select menu)
            await populateCertificateCrewSelect(root);
            populateVesselSelects(root, { force: true });
            // Parent enhanceCoModalSelects may wrap selects after first paint — refresh once more
            await new Promise((r) => window.requestAnimationFrame(() => window.requestAnimationFrame(r)));
            if (!cancelled) {
              await populateCertificateCrewSelect(root);
              populateVesselSelects(root, { force: true });
            }
            return;
          }
          if (!silentLiveReload) paintLoadingTable(panel(), 'Loading live data…');
          // Tab 0 Overview = all certs; Tab 2 Renewal Tracker = expiring/critical (renew via Upload)
          const items =
            activeTabIndex === 2
              ? await loadExpiringCertificates(90)
              : await loadCertificates();
          if (cancelled) return;
          certCacheRef.current = items;
          paintCertificatesTable(panel(), items);
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-expiry') {
          if (!silentLiveReload) paintLoadingTable(panel(), 'Loading live data…');
          // Color-coded expiry via shared API filters
          const [all, critical, expiring90] = await Promise.all([
            loadCertificates(),
            loadExpiredCriticalCertificates().catch(() => loadCriticalCertificates()),
            loadExpiringCertificates(90),
          ]);
          if (cancelled) return;

          const stats = {
            expired: (critical || []).length,
            expiring: (expiring90 || []).filter((c) => c.status === 'Expiring').length,
            valid: (all || []).filter((c) => c.status === 'Valid').length,
            total: (all || []).length,
          };
          root.querySelectorAll('.sc .sv').forEach((el) => {
            const label = el.closest('.sc')?.querySelector('h4, .sl')?.textContent?.toLowerCase() || '';
            if (label.includes('red') || label.includes('expired')) el.textContent = String(stats.expired);
            if (label.includes('yellow') || label.includes('30-90')) el.textContent = String(stats.expiring);
            if (label.includes('green') || label.includes('90+')) el.textContent = String(stats.valid);
            if (label.includes('total')) el.textContent = String(stats.total);
          });

          let filtered = all;
          if (activeTabIndex === 1) {
            // 🔴 RED — Expired / Critical
            filtered = critical;
          } else if (activeTabIndex === 2) {
            // 🟡 YELLOW — Expiring Soon (90d, not yet expired)
            filtered = (expiring90 || []).filter((c) => c.status !== 'Expired');
          } else if (activeTabIndex === 3) {
            // 🟢 GREEN — Valid
            filtered = (all || []).filter((c) => c.status === 'Valid');
          }
          paintCertificatesTable(panel(), filtered);
          certCacheRef.current = filtered;
          enhanceTables(panel(), { force: true });
        }
      } catch (err) {
        console.error('[CO] assignments/certificates load failed', err);
        if (!cancelled && activeTabIndex !== 1 && !silentLiveReload) {
          paintLoadingTable(panel(), 'Failed to load. Retry by switching tabs.');
        }
      } finally {
        if (!cancelled) liveLoadKeyRef.current = loadKey;
      }
    };

    const frame = window.requestAnimationFrame(load);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [screenId, activeTabIndex, structure, refreshTick]);

  useEffect(() => {
    if (!pendingTableView || screenId !== 's-crewchange') return undefined;
    if (activeTabIndex !== pendingTableView.tab) return undefined;

    let cancelled = false;
    let attempts = 0;

    const openView = (id, item) => {
      if (isBackendCrewChangeId(id)) {
        setDetailCcId(id);
      } else if (isSignOnOffRecord(item)) {
        setSooViewRecord(item);
      } else {
        toast.error('Unable to open this crew change record.');
      }
      setPendingTableView(null);
    };

    const tryOpenFromMainTable = () => {
      if (cancelled) return;
      const root = panelRef.current;
      const { id, item } = pendingTableView;
      const rowFound = root ? highlightCrewChangeRow(root, id) : false;

      if (!rowFound && attempts < 20) {
        attempts += 1;
        window.setTimeout(tryOpenFromMainTable, 100);
        return;
      }

      openView(id, item);
    };

    window.setTimeout(tryOpenFromMainTable, 100);
    return () => {
      cancelled = true;
    };
  }, [pendingTableView, activeTabIndex, screenId, refreshTick]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;

    const handleClick = async (event) => {
      const viewBtn = event.target.closest('[data-cc-view]');
      if (viewBtn && root.contains(viewBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const id = viewBtn.getAttribute('data-cc-view');
        if (id) {
          setDetailCcId(id);
        }
        return;
      }

      const sooViewBtn = event.target.closest('[data-soo-view]');
      if (sooViewBtn && root.contains(sooViewBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const id = sooViewBtn.getAttribute('data-soo-view');
        const local = getLocalSignOnOff().find((r) => String(r._id || r.id) === String(id));
        if (local) {
          setSooViewRecord(local);
        } else if (isBackendCrewChangeId(id)) {
          setDetailCcId(id);
        } else {
          toast.error('Record not found');
        }
        return;
      }

      const deleteBtn = event.target.closest('[data-soo-delete]');
      if (deleteBtn && root.contains(deleteBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const id = deleteBtn.getAttribute('data-soo-delete');
        if (!id) return;
        if (!await appConfirm('Delete this crew change record?')) return;
        try {
          deleteBtn.disabled = true;
          await deleteSignOnOffRecord(id);
          toast.success('Record deleted');
          /* live update via Socket.io crew_change:deleted */
        } catch (err) {
          toast.error(err?.response?.data?.message || 'Delete failed');
        } finally {
          deleteBtn.disabled = false;
        }
        return;
      }

      const completeBtn = event.target.closest('[data-cc-complete]');
      if (completeBtn && root.contains(completeBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const id = completeBtn.getAttribute('data-cc-complete');
        if (!id) return;
        try {
          completeBtn.disabled = true;
          await masterComplete(id);
          /* live update via Socket.io crew_change:updated */
        } catch (err) {
          toast.error(err?.response?.data?.message || 'Complete failed');
        } finally {
          completeBtn.disabled = false;
        }
        return;
      }

      const switchTabBtn = event.target.closest('[data-switch-tab]');
      if (switchTabBtn) {
        const idx = Number.parseInt(switchTabBtn.getAttribute('data-switch-tab'), 10);
        if (!Number.isNaN(idx)) {
          event.preventDefault();
          setActiveTabIndex(idx);
        }
        return;
      }

      // View certificate details
      const certViewBtn = event.target.closest('[data-cert-view]');
      if (certViewBtn && root.contains(certViewBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const crewId = certViewBtn.getAttribute('data-cert-view-crew') || '';
        const certId = certViewBtn.getAttribute('data-cert-view-id') || '';
        const cache = certCacheRef.current || [];
        let selected = [];
        if (certId) {
          selected = cache.filter((c) => String(c.id) === String(certId));
        } else if (crewId) {
          selected = cache.filter((c) => String(c.crewId) === String(crewId));
        }
        if (!selected.length) {
          toast.error('Certificate details not found');
          return;
        }
        setCertView({
          crewMember: selected[0].crewMember || 'Crew',
          certificates: selected,
        });
        return;
      }

      // Renew → Certificates Upload tab (POST /api/certificates — no approval chain)
      const renewBtn = event.target.closest('[data-cert-renew]');
      if (renewBtn && root.contains(renewBtn)) {
        event.preventDefault();
        if (screenId === 's-stcw') {
          setActiveTabIndex(1);
        } else if (onNavigate) {
          try {
            sessionStorage.setItem('co-cert-open-upload', '1');
          } catch {
            // ignore
          }
          onNavigate('s-stcw');
        }
        return;
      }

      const tabBtn = event.target.closest('.tb');
      if (tabBtn && activateNestedTab(tabBtn)) {
        event.preventDefault();
        return;
      }

      const navTarget = event.target.closest('[data-nav-screen]');
      if (navTarget) {
        const nextScreen = navTarget.getAttribute('data-nav-screen');
        const crewId = navTarget.getAttribute('data-crew-id') || '';
        if (nextScreen && onNavigate) {
          event.preventDefault();
          // Pass the exact row from All Crew cache so Profile opens that member
          let crewRow = null;
          if (crewId && Array.isArray(crewCacheRef.current)) {
            crewRow = crewCacheRef.current.find(
              (c) => String(c.id || c._id) === String(crewId)
            ) || null;
          }
          if (navTarget.getAttribute('data-open-edit') === '1') {
            try {
              sessionStorage.setItem('co-profile-open-edit', '1');
            } catch {
              // ignore
            }
          }
          onNavigate(nextScreen, crewId, crewRow);
        }
        return;
      }

      const modalBtn = event.target.closest('[data-open-modal]');
      if (modalBtn && onOpenModal) {
        event.preventDefault();
        onOpenModal(modalBtn.getAttribute('data-open-modal'));
        return;
      }

      const calMoreBtn = event.target.closest('[data-cc-cal-more]');
      if (calMoreBtn && root.contains(calMoreBtn)) {
        event.preventDefault();
        const dayKey = calMoreBtn.getAttribute('data-cc-cal-day') || '';
        const grid = root.querySelector('[data-cc-calendar]');
        const dayItems = getCalendarDayItems(grid, dayKey);
        setCalendarDayModal({ dayKey, items: dayItems });
        return;
      }

      // Plan New Change / Save Draft / Submit on s-crewchange
      if (screenId === 's-crewchange') {
        const submitBtn = event.target.closest('[data-cc-submit]');
        if (submitBtn) {
          event.preventDefault();
          const id = submitBtn.getAttribute('data-cc-submit');
          try {
            submitBtn.disabled = true;
            await submitCrewChange(id);
            toast.success('Submitted for approval');
            const items = await fetchCrewChangesForTab('upcoming');
            const active = root.querySelector('.tp.active') || root;
            paintCrewChangeTable(active, items);
            enhanceTables(active, { force: true });
          } catch (err) {
            toast.error(err?.response?.data?.message || 'Submit failed');
          } finally {
            submitBtn.disabled = false;
          }
          return;
        }

        const actionBtn = event.target.closest('button.tbtn, button');
        if (actionBtn) {
          const text = buttonText(actionBtn);
          if (
            text.includes('create & submit') ||
            text.includes('create crew change plan') ||
            text.includes('plan crew change') ||
            text.includes('save draft') ||
            text.includes('create crew change')
          ) {
            event.preventDefault();
            const panel = root.querySelector('.tp.active') || root;
            const shouldSubmit = text.includes('submit');
            try {
              actionBtn.disabled = true;
              const created = await createFromForm(panel, {
                submit: shouldSubmit || text.includes('create & submit'),
              });
              if (created) {
                setActiveTabIndex(0);
              }
            } catch (err) {
              console.error('[CO] plan crew change failed', err);
            } finally {
              actionBtn.disabled = false;
            }
          }
        }
      }

      // Crew Database — Add New Crew tab
      if (screenId === 's-crewdb') {
        const actionBtn = event.target.closest('button.tbtn, button');
        if (actionBtn && root.contains(actionBtn)) {
          const text = buttonText(actionBtn);
          if (
            text.includes('add crew member')
            || text.includes('add & open profile')
            || text.includes('save draft')
          ) {
            event.preventDefault();
            const panel = root.querySelector('.tp.active') || root;
            try {
              actionBtn.disabled = true;
              const saved = await createQuickAddCrewFromForm(panel);
              if (saved) {
                setRefreshTick((n) => n + 1);
                setActiveTabIndex(0);
                if (text.includes('open profile') && onNavigate) {
                  const newId = saved.id || saved._id || '';
                  onNavigate('s-crewprofile-detail', newId, saved);
                }
              }
            } catch (err) {
              console.error('[CO] add crew failed', err);
            } finally {
              actionBtn.disabled = false;
            }
            return;
          }
        }
      }

      // Candidate Screening / Talent / Interviews — Phase 2 recruitment
      if (['s-screening', 's-talent', 's-interviews'].includes(screenId)) {
        const recruitBtn = event.target.closest('[data-recruit-act]');
        if (recruitBtn && root.contains(recruitBtn)) {
          event.preventDefault();
          const act = recruitBtn.getAttribute('data-recruit-act');
          const candId = recruitBtn.getAttribute('data-candidate-id');
          const panel = root.querySelector('.tp.active') || root;
          try {
            recruitBtn.disabled = true;
            if (act === 'create-candidate') {
              const created = await submitCreateCandidateFromForm(panel, { moveToScreening: false });
              if (created) {
                setRefreshTick((n) => n + 1);
                if (screenId === 's-screening') setActiveTabIndex(1);
              }
            } else if (act === 'create-and-screen') {
              const created = await submitCreateCandidateFromForm(panel, { moveToScreening: true });
              if (created) {
                setRefreshTick((n) => n + 1);
                if (screenId === 's-screening') setActiveTabIndex(1);
              }
            } else if (act === 'to-screening' && candId) {
              await moveCandidateStage(candId, { stage: 'screening' });
              toast.success('Stage = Screening — visible to HR in Pending Screening');
              setRefreshTick((n) => n + 1);
            } else if (act === 'pass' && candId) {
              await passToInterview(candId);
              setRefreshTick((n) => n + 1);
            } else if (act === 'reject' && candId) {
              await rejectWithPrompt(candId);
              setRefreshTick((n) => n + 1);
            } else if (act === 'accept' && candId) {
              const result = await acceptWithConfirm(candId);
              if (result) {
                setRefreshTick((n) => n + 1);
                if (onNavigate) onNavigate('s-crewdb');
              }
            } else if (act === 'screen' && candId) {
              setActiveTabIndex(2);
              window.setTimeout(() => {
                const formPanel = root.querySelector('.tp.active') || root;
                loadScreeningCandidates().then((candidates) => {
                  paintScreeningCandidateSelect(formPanel, candidates);
                  const candSelect = Array.from(formPanel.querySelectorAll('select')).find((el) => {
                    const block = el.closest('.fi, .fg');
                    const label = (block?.querySelector('label, .fl')?.textContent || '').toLowerCase();
                    return label.includes('candidate');
                  });
                  if (candSelect && candId) candSelect.value = candId;
                });
              }, 50);
            } else if (act === 'schedule' && candId) {
              setActiveTabIndex(1);
              window.setTimeout(() => {
                const formPanel = root.querySelector('.tp.active') || root;
                loadAllPipelineCandidates().then((pipeline) => {
                  paintCandidateSelect(
                    formPanel,
                    pipeline.filter((c) => ['interview', 'screening', 'offer'].includes(c.stage))
                  );
                  ensureInterviewerSelect(formPanel, user || {});
                  const candSelect = Array.from(formPanel.querySelectorAll('select')).find((el) => {
                    const block = el.closest('.fi, .fg');
                    const label = (block?.querySelector('label, .fl')?.textContent || '').toLowerCase();
                    return label.includes('candidate');
                  });
                  if (candSelect && candId) candSelect.value = candId;
                });
              }, 50);
            } else if (act === 'outcome' && candId) {
              setActiveTabIndex(2);
              window.setTimeout(() => {
                const formPanel = root.querySelector('.tp.active') || root;
                listInterviews({ limit: 100 }).then((res) => {
                  const interviews = res?.data?.interviews || [];
                  paintCandidateSelect(formPanel, interviews);
                  const candSelect = Array.from(formPanel.querySelectorAll('select')).find((el) => {
                    const block = el.closest('.fi, .fg');
                    const label = (block?.querySelector('label, .fl')?.textContent || '').toLowerCase();
                    return label.includes('candidate');
                  });
                  if (candSelect && candId) candSelect.value = candId;
                });
              }, 50);
            }
          } catch (err) {
            console.error('[CO] recruit action failed', err);
          } finally {
            recruitBtn.disabled = false;
          }
          return;
        }

        const openBtn = event.target.closest('[data-screening-open]');
        if (openBtn && root.contains(openBtn)) {
          event.preventDefault();
          const candId = openBtn.getAttribute('data-screening-open');
          setActiveTabIndex(2);
          window.setTimeout(() => {
            const formPanel = root.querySelector('.tp.active') || root;
            loadScreeningCandidates().then((candidates) => {
              paintScreeningCandidateSelect(formPanel, candidates);
              const candSelect = Array.from(formPanel.querySelectorAll('select')).find((el) => {
                const block = el.closest('.fi, .fg');
                const label = async (block?.querySelector('label, .fl')?.textContent || '').toLowerCase();
                return label.includes('candidate');
              });
              if (candSelect && candId) candSelect.value = candId;
            });
          }, 50);
          return;
        }

        const actionBtn = event.target.closest('button.tbtn, button');
        if (actionBtn && root.contains(actionBtn)) {
          const text = buttonText(actionBtn);
          const panel = root.querySelector('.tp.active') || root;

          if (text.includes('save candidate') || text.includes('save & move')) {
            event.preventDefault();
            try {
              actionBtn.disabled = true;
              const created = await submitCreateCandidateFromForm(panel, {
                moveToScreening: text.includes('move'),
              });
              if (created) {
                setRefreshTick((n) => n + 1);
                if (screenId === 's-screening') setActiveTabIndex(1);
              }
            } catch (err) {
              console.error('[CO] create candidate failed', err);
            } finally {
              actionBtn.disabled = false;
            }
            return;
          }

          if (text.includes('schedule interview') || text.includes('schedule & send')) {
            event.preventDefault();
            try {
              actionBtn.disabled = true;
              const scheduled = await submitScheduleInterviewFromForm(panel, user || {});
              if (scheduled) {
                setRefreshTick((n) => n + 1);
                setActiveTabIndex(0);
              }
            } catch (err) {
              console.error('[CO] schedule interview failed', err);
            } finally {
              actionBtn.disabled = false;
            }
            return;
          }

          if (text.includes('submit evaluation') || text.includes('save draft')) {
            if (screenId === 's-interviews' && text.includes('submit evaluation')) {
              event.preventDefault();
              try {
                actionBtn.disabled = true;
                const result = await submitInterviewOutcomeFromForm(panel);
                if (result) {
                  setRefreshTick((n) => n + 1);
                  setActiveTabIndex(3);
                }
              } catch (err) {
                console.error('[CO] interview outcome failed', err);
              } finally {
                actionBtn.disabled = false;
              }
              return;
            }
          }

          let action = null;
          if (text.includes('save screening')) action = 'save';
          else if (text.includes('shortlist')) action = 'shortlist';
          else if (text === 'reject' || (text.includes('reject') && screenId === 's-screening')) action = 'reject';

          if (action && screenId === 's-screening') {
            event.preventDefault();
            try {
              actionBtn.disabled = true;
              const result = await submitScreeningFromForm(panel, action);
              if (result) {
                setRefreshTick((n) => n + 1);
                if (action === 'shortlist' || action === 'reject') setActiveTabIndex(1);
              }
            } catch (err) {
              console.error('[CO] screening save failed', err);
            } finally {
              actionBtn.disabled = false;
            }
            return;
          }
        }
      }

      // STCW — Upload / Renew Certificate (POST /api/certificates — no approval chain)
      if (screenId === 's-stcw') {
        const uploadBtn = event.target.closest('[data-cert-upload]');
        const actionBtn = uploadBtn || event.target.closest('button.tbtn, button');
        if (actionBtn && root.contains(actionBtn)) {
          const text = buttonText(actionBtn);
          const isUpload =
            Boolean(uploadBtn)
            || text.includes('upload certificate')
            || text.includes('verify & upload');
          const isRenewNav =
            text.includes('renew')
            || text.includes('upload new');

          if (isUpload || isRenewNav) {
            event.preventDefault();
            // Renew from tracker → jump to Upload tab (Officer uploads there)
            if (isRenewNav && !isUpload && activeTabIndex !== 1) {
              setActiveTabIndex(1);
              return;
            }
            try {
              actionBtn.disabled = true;
              await uploadCertificateFromForm(root);
              setActiveTabIndex(0);
              /* live update via Socket.io certificate:updated */
            } catch (err) {
              console.error('[CO] certificate upload failed', err);
            } finally {
              actionBtn.disabled = false;
            }
            return;
          }
        }
      }

      if (screenId === 's-approvals') {
        const newApprovalBtn = event.target.closest('[data-co-new-approval]');
        if (newApprovalBtn && root.contains(newApprovalBtn)) {
          event.preventDefault();
          if (typeof onOpenModal === 'function') {
            onOpenModal('modal-approval');
          }
          return;
        }

        const approvalSubmitBtn = event.target.closest('[data-approval-submit]');
        if (approvalSubmitBtn && root.contains(approvalSubmitBtn)) {
          event.preventDefault();
          const approvalId = approvalSubmitBtn.getAttribute('data-approval-submit');
          try {
            approvalSubmitBtn.disabled = true;
            await submitApprovalById(approvalId);
            /* live update via Socket.io approval:updated */
          } catch (err) {
            toast.error(err?.response?.data?.message || 'Submit failed');
          } finally {
            approvalSubmitBtn.disabled = false;
          }
          return;
        }
      }

      // Submit from approvals / sign-on tables too
      const submitAnywhere = event.target.closest('[data-cc-submit]');
      if (submitAnywhere && root.contains(submitAnywhere)) {
        event.preventDefault();
        const id = submitAnywhere.getAttribute('data-cc-submit');
        try {
          submitAnywhere.disabled = true;
          await submitCrewChange(id);
          toast.success('Submitted for approval');
          /* live update via Socket.io crew_change:updated / approval:updated */
        } catch (err) {
          toast.error(err?.response?.data?.message || 'Submit failed');
        } finally {
          submitAnywhere.disabled = false;
        }
        return;
      }

      const approvalViewBtn = event.target.closest('[data-approval-view]');
      if (approvalViewBtn && root.contains(approvalViewBtn)) {
        event.preventDefault();
        const approvalId = approvalViewBtn.getAttribute('data-approval-view');
        if (approvalId) {
          try {
            const res = await getApproval(approvalId);
            const a = res?.data?.data || res?.data;
            if (a) {
              toast.success(
                `${a.referenceCode || approvalId}: ${a.title || a.description || 'Approval'} — ${formatStatusLabel(a.status)} (${a.currentApproverLabel || '—'})`,
                { duration: 5000 }
              );
            }
          } catch (err) {
            toast.error(err?.response?.data?.message || 'Could not load approval');
          }
        }
        return;
      }

      // Approve / Reject — only when user holds current step (buttons hidden otherwise)
      const approvalBtn = event.target.closest('[data-approval-act]');
      if (approvalBtn && root.contains(approvalBtn)) {
        event.preventDefault();
        const quickAct = approvalBtn.getAttribute('data-approval-act');
        const approvalId =
          approvalBtn.getAttribute('data-approval-id')
          || approvalBtn.closest('tr')?.getAttribute('data-approval-id')
          || '';
        if (quickAct === 'approved' || quickAct === 'rejected') {
          if (quickAct === 'rejected' && !await appConfirm('Reject this approval request?')) return;
          try {
            approvalBtn.disabled = true;
            await decideApproval(approvalId, quickAct);
            /* live update via Socket.io approval:updated (+ assignment:updated for contracts) */
          } catch (err) {
            toast.error(err?.response?.data?.message || 'Approval action failed');
          } finally {
            approvalBtn.disabled = false;
          }
        }
      }
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [onNavigate, onOpenModal, screenId, activeTabIndex, setActiveTabIndex]);

  const detailModal = (
    <>
      <CrewChangeActionModal
        open={Boolean(detailCcId)}
        crewChangeId={detailCcId}
        mode="officer"
        onClose={() => setDetailCcId('')}
        onChanged={() => { /* live update via Socket.io */ }}
      />
      <CrewChangeCalendarDayModal
        open={Boolean(calendarDayModal)}
        dayKey={calendarDayModal?.dayKey || ''}
        items={calendarDayModal?.items || []}
        onClose={() => setCalendarDayModal(null)}
        onViewItem={(item) => {
          if (!item) return;
          setCalendarDayModal(null);
          const tab = crewChangeTableTabIndex(item);
          const id = String(item._id || item.id || '');
          setPendingTableView({ id, item, tab });
          setActiveTabIndex(tab);
          setRefreshTick((n) => n + 1);
        }}
      />
      <SignOnOffViewModal
        open={Boolean(sooViewRecord)}
        record={sooViewRecord}
        onClose={() => setSooViewRecord(null)}
      />
      <CertificateViewModal
        open={Boolean(certView)}
        crewMember={certView?.crewMember || ''}
        certificates={certView?.certificates || []}
        onClose={() => setCertView(null)}
      />
    </>
  );

  if (!structure) {
    return (
      <>
        <div className="screen active" id={screenId}>
          <div className="info-bar">Screen content unavailable.</div>
        </div>
        {detailModal}
      </>
    );
  }

  if (!structure.hasTabs) {
    if (structure.header) {
      return (
        <>
          <div className="screen active" id={screenId} ref={panelRef}>
            <div className="card co-screen-card">
              <div
                className="co-screen-header"
                dangerouslySetInnerHTML={{ __html: structure.header }}
              />
              <div className="co-screen-body">
                <div dangerouslySetInnerHTML={{ __html: structure.content || '' }} />
              </div>
            </div>
          </div>
          {detailModal}
        </>
      );
    }

    return (
      <>
        <div className="screen active" id={screenId} ref={panelRef}>
          <div dangerouslySetInnerHTML={{ __html: structure.content || '' }} />
        </div>
        {detailModal}
      </>
    );
  }

  const { tabs = [], panels = [] } = structure;
  const useSuptLayout = SUPT_LAYOUT_SCREEN_IDS.has(screenId);

  if (useSuptLayout) {
    return (
      <>
        <div className="screen active" id={screenId} ref={panelRef}>
          {structure.header ? (
            <div dangerouslySetInnerHTML={{ __html: structure.header }} />
          ) : null}

          <div className="tabs">
            {tabs.map((tab) => (
              <button
                key={`${tab.group}-${tab.index}`}
                type="button"
                className={`tb${activeTabIndex === tab.index ? ' active' : ''}`}
                onClick={() => setActiveTabIndex(tab.index)}
              >
                {decodeHtml(tab.label)}
              </button>
            ))}
          </div>

          {panels.map((panel) => (
            <div
              key={panel.id}
              className={`tp${activeTabIndex === panel.index ? ' active' : ''}`}
              data-tg={panel.group}
              id={panel.id}
              dangerouslySetInnerHTML={{ __html: panel.html }}
            />
          ))}
        </div>
        {detailModal}
      </>
    );
  }

  return (
    <>
      <div className="screen active" id={screenId} ref={panelRef}>
        <div className="card co-screen-card">
          {structure.header ? (
            <div
              className="co-screen-header"
              dangerouslySetInnerHTML={{ __html: structure.header }}
            />
          ) : null}

          <div className="co-screen-tabs tabs">
            {tabs.map((tab) => (
              <button
                key={`${tab.group}-${tab.index}`}
                type="button"
                className={`tb${activeTabIndex === tab.index ? ' active' : ''}`}
                onClick={() => setActiveTabIndex(tab.index)}
              >
                {decodeHtml(tab.label)}
              </button>
            ))}
          </div>

          <div className="co-screen-body">
            {panels.map((panel) => (
              <div
                key={panel.id}
                className={`tp${activeTabIndex === panel.index ? ' active' : ''}`}
                id={panel.id}
                dangerouslySetInnerHTML={{ __html: panel.html }}
              />
            ))}
          </div>
        </div>
      </div>
      {detailModal}
    </>
  );
};

export default CrewingOfficerPortalScreen;
