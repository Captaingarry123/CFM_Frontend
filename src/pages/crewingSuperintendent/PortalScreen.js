import React, { useEffect, useRef, useState } from 'react';

const TAB_STATE_STORAGE_KEY = 'supt-portal-tab-state';
const decodeHtml = (value = '') =>
  String(value)
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const getStoredTabIndex = (screenId, fallbackIndex = 0) => {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    if (!raw) return fallbackIndex;
    const parsed = JSON.parse(raw);
    const idx = Number(parsed?.[screenId]);
    return Number.isInteger(idx) && idx >= 0 ? idx : fallbackIndex;
  } catch {
    return fallbackIndex;
  }
};

const storeTabIndex = (screenId, tabIndex) => {
  try {
    const raw = localStorage.getItem(TAB_STATE_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : {};
    parsed[screenId] = tabIndex;
    localStorage.setItem(TAB_STATE_STORAGE_KEY, JSON.stringify(parsed));
  } catch {
    // ignore
  }
};

const PortalScreen = ({ screenId, structure, onNavigate }) => {
  const panelRef = useRef(null);
  const modalBodyRef = useRef(null);
  const [activeTabIndex, setActiveTabIndex] = useState(() =>
    getStoredTabIndex(screenId, structure?.defaultTabIndex ?? 0)
  );
  const [approvalFormOpen, setApprovalFormOpen] = useState(false);
  const [selectedApprovalId, setSelectedApprovalId] = useState('');
  const [approvalFormHtml, setApprovalFormHtml] = useState('');
  const [crewFormOpen, setCrewFormOpen] = useState(false);
  const [crewChangeFormOpen, setCrewChangeFormOpen] = useState(false);
  const [crewChangeFormHtml, setCrewChangeFormHtml] = useState('');
  const [editCrewProfileOpen, setEditCrewProfileOpen] = useState(false);
  const [editCrewProfileFormHtml, setEditCrewProfileFormHtml] = useState('');
  const [uploadDocumentOpen, setUploadDocumentOpen] = useState(false);
  const [uploadDocumentFormHtml, setUploadDocumentFormHtml] = useState('');
  const [planReliefOpen, setPlanReliefOpen] = useState(false);
  const [planReliefFormHtml, setPlanReliefFormHtml] = useState('');
  const [welfareConcernOpen, setWelfareConcernOpen] = useState(false);
  const [welfareConcernFormHtml, setWelfareConcernFormHtml] = useState('');
  const [addVesselOpen, setAddVesselOpen] = useState(false);
  const [addVesselFormHtml, setAddVesselFormHtml] = useState('');
  const [gapResolutionOpen, setGapResolutionOpen] = useState(false);
  const [gapResolutionFormHtml, setGapResolutionFormHtml] = useState('');

  useEffect(() => {
    setActiveTabIndex(getStoredTabIndex(screenId, structure?.defaultTabIndex ?? 0));
  }, [screenId, structure?.defaultTabIndex]);

  useEffect(() => {
    if (!structure?.hasTabs) return;
    storeTabIndex(screenId, activeTabIndex);
  }, [screenId, activeTabIndex, structure?.hasTabs]);

  useEffect(() => {
    if (screenId !== 's-approvals') {
      setApprovalFormOpen(false);
      setSelectedApprovalId('');
      setApprovalFormHtml('');
      setCrewChangeFormOpen(false);
      setCrewChangeFormHtml('');
    }
    if (screenId !== 's-crew-profiles') {
      setCrewFormOpen(false);
      setEditCrewProfileOpen(false);
      setEditCrewProfileFormHtml('');
      setUploadDocumentOpen(false);
      setUploadDocumentFormHtml('');
    }
    if (screenId !== 's-onboard') {
      setPlanReliefOpen(false);
      setPlanReliefFormHtml('');
      setWelfareConcernOpen(false);
      setWelfareConcernFormHtml('');
    }
    if (screenId !== 's-fleet') {
      setAddVesselOpen(false);
      setAddVesselFormHtml('');
      setGapResolutionOpen(false);
      setGapResolutionFormHtml('');
    }
  }, [screenId]);

  useEffect(() => {
    const root = panelRef.current;
    if (!root || !onNavigate) return;

    const handleClick = (event) => {
      if (screenId === 's-approvals') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();

          if (actionText.includes('approve') && !actionText.includes('bulk')) {
            event.preventDefault();
            const row = actionBtn.closest('tr');
            const approvalId = row?.querySelector('td')?.textContent?.trim() || '';
            setSelectedApprovalId(approvalId);
            setApprovalFormOpen(true);
            return;
          }

          if (actionText.includes('new crew change')) {
            event.preventDefault();
            setCrewChangeFormOpen(true);
            return;
          }

          if (actionText.includes('cancel')) {
            event.preventDefault();
            setApprovalFormOpen(false);
            setCrewChangeFormOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-crew-profiles') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('add new crew')) {
            event.preventDefault();
            setCrewFormOpen(true);
            return;
          }
          if (actionText.includes('edit profile')) {
            event.preventDefault();
            setEditCrewProfileOpen(true);
            return;
          }
          if (actionText.includes('upload document')) {
            event.preventDefault();
            setUploadDocumentOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setEditCrewProfileOpen(false);
            setUploadDocumentOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-onboard') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('plan relief')) {
            event.preventDefault();
            setPlanReliefOpen(true);
            return;
          }
          if (actionText.includes('welfare report')) {
            event.preventDefault();
            setWelfareConcernOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setPlanReliefOpen(false);
            setWelfareConcernOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-fleet') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('add vessel')) {
            event.preventDefault();
            setAddVesselOpen(true);
            return;
          }
          if (actionText.includes('add gap resolution')) {
            event.preventDefault();
            setGapResolutionOpen(true);
            return;
          }
        }
      }

      const navEl = event.target.closest('[data-nav-screen]');
      if (!navEl || !root.contains(navEl)) return;
      event.preventDefault();
      const target = navEl.getAttribute('data-nav-screen');
      if (target) onNavigate(target);
    };

    root.addEventListener('click', handleClick);
    return () => root.removeEventListener('click', handleClick);
  }, [screenId, activeTabIndex, onNavigate]);

  useEffect(() => {
    if (screenId !== 's-approvals') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const formHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('approval action form')
    );
    const formCard = formHeading?.closest('.card');
    const formDivider =
      formCard?.previousElementSibling?.classList?.contains('section-divider')
        ? formCard.previousElementSibling
        : null;

    if (!formCard) return;

    // Keep source form hidden in panel and render it inside modal popup.
    if (!approvalFormHtml) setApprovalFormHtml(formCard.innerHTML);
    formCard.style.display = 'none';
    if (formDivider) formDivider.style.display = 'none';
  }, [screenId, activeTabIndex, approvalFormHtml]);

  useEffect(() => {
    if (screenId !== 's-approvals') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const crewChangeHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('new crew change request')
    );
    const crewChangeCard = crewChangeHeading?.closest('.card');
    const crewChangeDivider =
      crewChangeCard?.previousElementSibling?.classList?.contains('section-divider')
        ? crewChangeCard.previousElementSibling
        : null;

    if (!crewChangeCard) return;

    if (!crewChangeFormHtml) setCrewChangeFormHtml(crewChangeCard.innerHTML);
    crewChangeCard.style.display = 'none';
    if (crewChangeDivider) crewChangeDivider.style.display = 'none';
  }, [screenId, activeTabIndex, crewChangeFormHtml]);

  useEffect(() => {
    if (screenId !== 's-approvals') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    const newCrewChangeBtn = actionButtons.find((btn) =>
      String(btn.textContent || '').toLowerCase().includes('new crew change')
    );
    if (!newCrewChangeBtn) return;

    const label = String(newCrewChangeBtn.textContent || '');
    const normalizedLabel = label.replace(/^\s*\+\s*/, '').replace(/\s{2,}/g, ' ').trim();
    if (normalizedLabel && normalizedLabel !== label.trim()) {
      newCrewChangeBtn.innerHTML = `<i class="fa-solid fa-right-left"></i> ${normalizedLabel}`;
    }
  }, [screenId, activeTabIndex, crewChangeFormOpen]);

  useEffect(() => {
    if (screenId !== 's-fleet') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    const addVesselBtn = actionButtons.find((btn) =>
      String(btn.textContent || '').toLowerCase().includes('add vessel')
    );
    if (!addVesselBtn) return;

    const label = String(addVesselBtn.textContent || '');
    const normalizedLabel = label.replace(/^\s*\+\s*/, '').replace(/\s{2,}/g, ' ').trim();
    if (normalizedLabel && normalizedLabel !== label.trim()) {
      addVesselBtn.innerHTML = `<i class="fa-solid fa-ship"></i> ${normalizedLabel}`;
    }
  }, [screenId, activeTabIndex, addVesselOpen]);

  useEffect(() => {
    if (screenId !== 's-fleet') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const gapResolutionHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('gap resolution planning')
    );
    const gapResolutionCard = gapResolutionHeading?.closest('.card');
    const gapResolutionDivider =
      gapResolutionCard?.previousElementSibling?.classList?.contains('section-divider')
        ? gapResolutionCard.previousElementSibling
        : null;

    if (!gapResolutionCard) return;

    if (!gapResolutionFormHtml) setGapResolutionFormHtml(gapResolutionCard.innerHTML);
    gapResolutionCard.style.display = 'none';
    if (gapResolutionDivider) gapResolutionDivider.style.display = 'none';
  }, [screenId, activeTabIndex, gapResolutionFormHtml]);

  useEffect(() => {
    if (screenId !== 's-fleet') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    const aiGapAnalysisBtn = actionButtons.find((btn) =>
      String(btn.textContent || '').toLowerCase().includes('ai gap analysis')
    );
    if (!aiGapAnalysisBtn) return;
    const actionsContainer = aiGapAnalysisBtn.parentElement;
    if (!actionsContainer) return;

    const existingTriggerBtn = actionsContainer.querySelector('button[data-gap-resolution-trigger="true"]');
    if (existingTriggerBtn) return;

    const triggerBtn = document.createElement('button');
    triggerBtn.type = 'button';
    triggerBtn.className = 'tbtn pri';
    triggerBtn.setAttribute('data-gap-resolution-trigger', 'true');
    triggerBtn.innerHTML = '<i class="fa-solid fa-clipboard-check"></i> Add Gap Resolution';
    actionsContainer.insertBefore(triggerBtn, aiGapAnalysisBtn);
  }, [screenId, activeTabIndex, gapResolutionOpen]);

  useEffect(() => {
    if (screenId !== 's-crew-profiles') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const filterHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('crew search')
    );
    const filterCard = filterHeading?.closest('.card');
    const filterDivider =
      filterCard?.nextElementSibling?.classList?.contains('section-divider')
        ? filterCard.nextElementSibling
        : null;

    if (!filterCard) return;
    filterCard.style.display = 'none';
    if (filterDivider) filterDivider.style.display = 'none';
  }, [screenId, activeTabIndex]);

  useEffect(() => {
    if (screenId !== 's-crew-profiles') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const editHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('edit crew profile')
    );
    const editCard = editHeading?.closest('.card');
    const editDivider =
      editCard?.previousElementSibling?.classList?.contains('section-divider')
        ? editCard.previousElementSibling
        : null;

    if (!editCard) return;

    if (!editCrewProfileFormHtml) setEditCrewProfileFormHtml(editCard.innerHTML);
    editCard.style.display = 'none';
    if (editDivider) editDivider.style.display = 'none';
  }, [screenId, activeTabIndex, editCrewProfileFormHtml]);

  useEffect(() => {
    if (screenId !== 's-crew-profiles') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const uploadHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('upload new document')
    );
    const uploadCard = uploadHeading?.closest('.card');
    const uploadDivider =
      uploadCard?.previousElementSibling?.classList?.contains('section-divider')
        ? uploadCard.previousElementSibling
        : null;

    if (!uploadCard) return;

    if (!uploadDocumentFormHtml) setUploadDocumentFormHtml(uploadCard.innerHTML);
    uploadCard.style.display = 'none';
    if (uploadDivider) uploadDivider.style.display = 'none';
  }, [screenId, activeTabIndex, uploadDocumentFormHtml]);

  useEffect(() => {
    if (screenId !== 's-crew-profiles') return;
    const root = panelRef.current;
    if (!root) return;

    const activePanel = root.querySelector('.tp.active');
    if (!activePanel) return;

    const headingEls = Array.from(activePanel.querySelectorAll('.card .ch h3'));
    const summaryHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('service summary')
    );
    const summaryCard = summaryHeading?.closest('.card');
    const summaryDivider =
      summaryCard?.previousElementSibling?.classList?.contains('section-divider')
        ? summaryCard.previousElementSibling
        : null;
    const firstCard = activePanel.querySelector('.card');

    if (!summaryCard || !firstCard || summaryCard === firstCard) return;

    // Keep Service Summary at the top of Service History panel.
    activePanel.insertBefore(summaryCard, firstCard);
    if (summaryDivider) activePanel.insertBefore(summaryDivider, summaryCard.nextSibling);
  }, [screenId, activeTabIndex]);

  useEffect(() => {
    if (screenId !== 's-onboard') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const reliefHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('plan crew relief')
    );
    const reliefCard = reliefHeading?.closest('.card');
    const reliefDivider =
      reliefCard?.previousElementSibling?.classList?.contains('section-divider')
        ? reliefCard.previousElementSibling
        : null;

    if (!reliefCard) return;

    if (!planReliefFormHtml) setPlanReliefFormHtml(reliefCard.innerHTML);
    reliefCard.style.display = 'none';
    if (reliefDivider) reliefDivider.style.display = 'none';
  }, [screenId, activeTabIndex, planReliefFormHtml]);

  useEffect(() => {
    if (screenId !== 's-onboard') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const welfareHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('submit welfare concern')
    );
    const welfareCard = welfareHeading?.closest('.card');
    const welfareDivider =
      welfareCard?.previousElementSibling?.classList?.contains('section-divider')
        ? welfareCard.previousElementSibling
        : null;

    if (!welfareCard) return;

    if (!welfareConcernFormHtml) setWelfareConcernFormHtml(welfareCard.innerHTML);
    welfareCard.style.display = 'none';
    if (welfareDivider) welfareDivider.style.display = 'none';
  }, [screenId, activeTabIndex, welfareConcernFormHtml]);

  useEffect(() => {
    if (screenId !== 's-fleet') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const addVesselHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('add vessel to fleet')
    );
    const addVesselCard = addVesselHeading?.closest('.card');
    const addVesselDivider =
      addVesselCard?.previousElementSibling?.classList?.contains('section-divider')
        ? addVesselCard.previousElementSibling
        : null;

    if (!addVesselCard) return;

    if (!addVesselFormHtml) setAddVesselFormHtml(addVesselCard.innerHTML);
    addVesselCard.style.display = 'none';
    if (addVesselDivider) addVesselDivider.style.display = 'none';
  }, [screenId, activeTabIndex, addVesselFormHtml]);

  useEffect(() => {
    if (!approvalFormOpen || screenId !== 's-approvals') return;
    const modalBody = modalBodyRef.current;
    if (!modalBody) return;

    const selectApprovalField = modalBody.querySelector('select.fi');
    if (selectApprovalField && selectedApprovalId) {
      const matchingOption = Array.from(selectApprovalField.options || []).find((opt) =>
        String(opt.textContent || '').includes(selectedApprovalId)
      );
      if (matchingOption) selectApprovalField.value = matchingOption.value;
    }
  }, [approvalFormOpen, screenId, selectedApprovalId, approvalFormHtml]);

  if (!structure) return null;

  if (!structure.hasTabs) {
    return (
      <div className="screen active" id={screenId} ref={panelRef}>
        <div dangerouslySetInnerHTML={{ __html: structure.content || '' }} />
      </div>
    );
  }

  const { tabs = [], panels = [] } = structure;

  return (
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

      {screenId === 's-approvals' && approvalFormOpen && approvalFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setApprovalFormOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-clipboard-check" /> Approval Action Form
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close approval form"
                onClick={() => setApprovalFormOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              ref={modalBodyRef}
              dangerouslySetInnerHTML={{ __html: approvalFormHtml }}
            />
          </div>
        </div>
      ) : null}

      {screenId === 's-crew-profiles' && crewFormOpen ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setCrewFormOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-user-plus" /> Add New Crew
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close add new crew form"
                onClick={() => setCrewFormOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div className="supt-approval-modal-body">
              <div className="form-row">
                <div className="fg">
                  <label className="fl">Name / ID</label>
                  <input type="text" className="fi" placeholder="Search by name, ID or CDC number" />
                </div>
                <div className="fg">
                  <label className="fl">Rank</label>
                  <select className="fi">
                    <option>All Ranks</option>
                    <option>Master</option>
                    <option>C/O</option>
                    <option>2/O</option>
                    <option>3/O</option>
                    <option>C/E</option>
                    <option>2/E</option>
                    <option>3/E</option>
                    <option>ETO</option>
                    <option>AB</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Vessel</label>
                  <select className="fi">
                    <option>All Vessels</option>
                    <option>MV Pacific Star</option>
                    <option>MT Horizon</option>
                    <option>MV Atlas</option>
                    <option>MT Voyager</option>
                    <option>In Pool</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="fg">
                  <label className="fl">Nationality</label>
                  <select className="fi">
                    <option>All</option>
                    <option>Filipino</option>
                    <option>Indian</option>
                    <option>Ukrainian</option>
                    <option>Russian</option>
                    <option>Indonesian</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Status</label>
                  <select className="fi">
                    <option>All</option>
                    <option>On Board</option>
                    <option>In Pool</option>
                    <option>On Leave</option>
                    <option>Pre-Deployment</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Department</label>
                  <select className="fi">
                    <option>All</option>
                    <option>Deck</option>
                    <option>Engine</option>
                    <option>Catering</option>
                    <option>Navigation</option>
                  </select>
                </div>
              </div>
              <div className="form-row">
                <div className="fg">
                  <label className="fl">Contract Expiry</label>
                  <select className="fi">
                    <option>All</option>
                    <option>Expiring 30 days</option>
                    <option>Expiring 60 days</option>
                    <option>Expiring 90 days</option>
                    <option>Expired</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Certificate Status</label>
                  <select className="fi">
                    <option>All</option>
                    <option>All Valid</option>
                    <option>Expiring Soon</option>
                    <option>Expired Certs</option>
                  </select>
                </div>
                <div className="fg">
                  <label className="fl">Performance Rating</label>
                  <select className="fi">
                    <option>All</option>
                    <option>4.5+ Excellent</option>
                    <option>4.0+ Good</option>
                    <option>3.0+ Satisfactory</option>
                    <option>Below 3.0</option>
                  </select>
                </div>
              </div>
              <div style={{ display: 'flex', gap: 8, marginTop: 10 }}>
                <button type="button" className="tbtn pri">
                  <i className="fa-solid fa-floppy-disk" /> Save Crew
                </button>
                <button type="button" className="tbtn blue">
                  <i className="fa-solid fa-file-import" /> Bulk Import
                </button>
                <button type="button" className="tbtn" onClick={() => setCrewFormOpen(false)}>
                  <i className="fa-solid fa-xmark" /> Cancel
                </button>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      {screenId === 's-approvals' && crewChangeFormOpen && crewChangeFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setCrewChangeFormOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-right-left" /> New Crew Change Request
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close crew change form"
                onClick={() => setCrewChangeFormOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: crewChangeFormHtml }}
            />
          </div>
        </div>
      ) : null}

      {screenId === 's-crew-profiles' && editCrewProfileOpen && editCrewProfileFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setEditCrewProfileOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-user-pen" /> Edit Crew Profile
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close edit crew profile form"
                onClick={() => setEditCrewProfileOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: editCrewProfileFormHtml }}
            />
          </div>
        </div>
      ) : null}

      {screenId === 's-crew-profiles' && uploadDocumentOpen && uploadDocumentFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setUploadDocumentOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-cloud-arrow-up" /> Upload New Document
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close upload document form"
                onClick={() => setUploadDocumentOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: uploadDocumentFormHtml }}
            />
          </div>
        </div>
      ) : null}

      {screenId === 's-onboard' && planReliefOpen && planReliefFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setPlanReliefOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-right-left" /> Plan Crew Relief
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close plan crew relief form"
                onClick={() => setPlanReliefOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: planReliefFormHtml }}
            />
          </div>
        </div>
      ) : null}

      {screenId === 's-onboard' && welfareConcernOpen && welfareConcernFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setWelfareConcernOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-heart-circle-exclamation" /> Submit Welfare Concern
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close welfare concern form"
                onClick={() => setWelfareConcernOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: welfareConcernFormHtml }}
            />
          </div>
        </div>
      ) : null}

      {screenId === 's-fleet' && addVesselOpen && addVesselFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setAddVesselOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-ship" /> Add Vessel to Fleet
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close add vessel form"
                onClick={() => setAddVesselOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: addVesselFormHtml }}
            />
          </div>
        </div>
      ) : null}

      {screenId === 's-fleet' && gapResolutionOpen && gapResolutionFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setGapResolutionOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-clipboard-check" /> Add Gap Resolution
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close gap resolution form"
                onClick={() => setGapResolutionOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: gapResolutionFormHtml }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default PortalScreen;
