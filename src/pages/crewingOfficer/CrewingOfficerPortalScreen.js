import React, { useEffect, useRef, useState } from 'react';
import { populateRankSelects } from '../../constants/crewRanks';
import { populateVesselSelects, getClientVessels } from '../../constants/clientFleet';
import { enhanceTables } from './coTableEnhance';
import CrewChangeActionModal from '../../components/CrewChangeActionModal';
import {
  buttonText,
  createFromForm,
  decideApproval,
  fetchCrewChangesForTab,
  fetchCrewChangeHistory,
  paintApprovalTable,
  paintCrewChangeTable,
  paintCrewChangeSelects,
  paintLoadingTable,
  updateCrewChangeStatCards,
} from '../../services/crewChangeWiring';
import { listApprovals, submitCrewChange } from '../../services/crewChangesApi';
import {
  loadActiveAssignments,
  loadExpiringAssignments,
  loadRotationAssignments,
  loadCertificates,
  loadCriticalCertificates,
  loadExpiredCriticalCertificates,
  loadExpiringCertificates,
  paintAssignmentsTable,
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
import toast from 'react-hot-toast';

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

const CrewingOfficerPortalScreen = ({ screenId, structure, onNavigate, onOpenModal, refreshKey = 0 }) => {
  const panelRef = useRef(null);
  const [detailCcId, setDetailCcId] = useState('');
  const [refreshTick, setRefreshTick] = useState(0);
  const crewCacheRef = useRef([]);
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
    if (!['s-crewchange', 's-approvals', 's-signonoff', 's-crewdb'].includes(screenId)) return undefined;

    let cancelled = false;
    const panel = () => root.querySelector('.tp.active') || root;

    const load = async () => {
      if (screenId === 's-crewdb' && activeTabIndex !== 0) return;
      paintLoadingTable(panel(), 'Loading live data…');
      try {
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
          const all = await fetchCrewChangesForTab('upcoming');
          const history = await fetchCrewChangeHistory();
          if (cancelled) return;
          updateCrewChangeStatCards(root, [...all, ...history]);
          paintCrewChangeSelects(root, [...all, ...history]);

          if (activeTabIndex === 0) {
            paintCrewChangeTable(panel(), all);
          } else if (activeTabIndex === 4) {
            paintCrewChangeTable(panel(), history);
          } else if (activeTabIndex === 3) {
            paintCrewChangeSelects(panel(), all);
          }
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-approvals') {
          // Officer: my submissions + pending list from crew-changes/approvals
          if (activeTabIndex === 0 || activeTabIndex === 2 || activeTabIndex === 3) {
            const [pending, allCc] = await Promise.all([
              listApprovals({ status: activeTabIndex === 3 ? 'approved' : 'pending', mineOnly: 'false', type: 'crew_change' }).then((r) => r?.data?.data || []),
              fetchCrewChangesForTab(activeTabIndex === 3 ? 'completed' : 'upcoming'),
            ]);
            if (cancelled) return;
            if (activeTabIndex === 2) {
              // My Submissions → crew changes I can see
              paintCrewChangeTable(panel(), allCc);
            } else {
              paintApprovalTable(panel(), pending);
            }
            enhanceTables(panel(), { force: true });
          }
          return;
        }

        if (screenId === 's-signonoff') {
          // Same domain: approved = ready process, completed = history
          const tab =
            activeTabIndex === 0 || activeTabIndex === 1
              ? 'approved'
              : activeTabIndex >= 3
                ? 'completed'
                : 'upcoming';
          const items = await fetchCrewChangesForTab(tab === 'approved' ? 'approved' : tab);
          if (cancelled) return;
          updateCrewChangeStatCards(root, items);
          paintCrewChangeTable(panel(), items);
          enhanceTables(panel(), { force: true });
        }
      } catch (err) {
        console.error('[CO] live load failed', err);
        if (!cancelled) paintLoadingTable(panel(), 'Failed to load. Retry by switching tabs.');
      }
    };

    const frame = window.requestAnimationFrame(load);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [screenId, activeTabIndex, structure, refreshTick, refreshKey]);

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
      try {
        if (screenId === 's-rotation') {
          paintLoadingTable(panel(), 'Loading live data…');
          const items = await loadRotationAssignments();
          if (cancelled) return;
          paintAssignmentsTable(panel(), items, 'rotation');
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-stcw') {
          if (activeTabIndex === 1) {
            // Upload form — hydrate ALL crew into dropdown (rebuild custom select menu)
            await populateCertificateCrewSelect(root);
            // Parent enhanceCoModalSelects may wrap selects after first paint — refresh once more
            await new Promise((r) => window.requestAnimationFrame(() => window.requestAnimationFrame(r)));
            if (!cancelled) await populateCertificateCrewSelect(root);
            return;
          }
          paintLoadingTable(panel(), 'Loading live data…');
          // Tab 0 Overview = all certs; Tab 2 Renewal Tracker = expiring/critical (renew via Upload)
          const items =
            activeTabIndex === 2
              ? await loadExpiringCertificates(90)
              : await loadCertificates();
          if (cancelled) return;
          paintCertificatesTable(panel(), items);
          enhanceTables(panel(), { force: true });
          return;
        }

        if (screenId === 's-expiry') {
          paintLoadingTable(panel(), 'Loading live data…');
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
          enhanceTables(panel(), { force: true });
        }
      } catch (err) {
        console.error('[CO] assignments/certificates load failed', err);
        if (!cancelled && activeTabIndex !== 1) {
          paintLoadingTable(panel(), 'Failed to load. Retry by switching tabs.');
        }
      }
    };

    const frame = window.requestAnimationFrame(load);
    return () => {
      cancelled = true;
      window.cancelAnimationFrame(frame);
    };
  }, [screenId, activeTabIndex, structure, refreshTick]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root) return undefined;

    const handleClick = async (event) => {
      const viewBtn = event.target.closest('[data-cc-view]');
      if (viewBtn && root.contains(viewBtn)) {
        event.preventDefault();
        event.stopPropagation();
        const id = viewBtn.getAttribute('data-cc-view');
        if (id) setDetailCcId(id);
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
                setRefreshTick((n) => n + 1);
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
              setRefreshTick((n) => n + 1);
              setActiveTabIndex(0);
            } catch (err) {
              console.error('[CO] certificate upload failed', err);
            } finally {
              actionBtn.disabled = false;
            }
            return;
          }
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
          setRefreshTick((n) => n + 1);
        } catch (err) {
          toast.error(err?.response?.data?.message || 'Submit failed');
        } finally {
          submitAnywhere.disabled = false;
        }
        return;
      }

      // Approve / Reject from painted approval tables
      const approvalBtn = event.target.closest('[data-approval-act]');
      if (approvalBtn && root.contains(approvalBtn)) {
        event.preventDefault();
        const quickAct = approvalBtn.getAttribute('data-approval-act');
        const approvalId =
          approvalBtn.getAttribute('data-approval-id')
          || approvalBtn.closest('tr')?.getAttribute('data-approval-id')
          || '';
        if (quickAct === 'approved' || quickAct === 'rejected') {
          try {
            approvalBtn.disabled = true;
            await decideApproval(approvalId, quickAct);
            setRefreshTick((n) => n + 1);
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
    <CrewChangeActionModal
      open={Boolean(detailCcId)}
      crewChangeId={detailCcId}
      mode="officer"
      onClose={() => setDetailCcId('')}
      onChanged={() => setRefreshTick((n) => n + 1)}
    />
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
