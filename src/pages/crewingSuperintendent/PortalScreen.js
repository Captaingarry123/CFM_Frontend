import React, { useEffect, useRef, useState } from 'react';

const TAB_STATE_STORAGE_KEY = 'supt-portal-tab-state';
const decodeHtml = (value = '') =>
  String(value)
    .replace(/&amp;/g, '&')
    .replace(/&mdash;/g, '—')
    .replace(/&lt;/g, '<')
    .replace(/&gt;/g, '>');

const stripInfoRows = (html = '') =>
  String(html).replace(
    /<div[^>]*class=["'][^"']*\binfo-bar\b[^"']*["'][^>]*>[\s\S]*?<\/div>/gi,
    ''
  );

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
  const [gapResolutionOpen, setGapResolutionOpen] = useState(false);
  const [gapResolutionFormHtml, setGapResolutionFormHtml] = useState('');
  const [newContractOpen, setNewContractOpen] = useState(false);
  const [newContractFormHtml, setNewContractFormHtml] = useState('');
  const [newAllotmentOpen, setNewAllotmentOpen] = useState(false);
  const [newAllotmentFormHtml, setNewAllotmentFormHtml] = useState('');
  const [newAdjustmentOpen, setNewAdjustmentOpen] = useState(false);
  const [newAdjustmentFormHtml, setNewAdjustmentFormHtml] = useState('');
  const [ganttView, setGanttView] = useState('vessel');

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
      setGapResolutionOpen(false);
      setGapResolutionFormHtml('');
    }
    if (screenId !== 's-contracts') {
      setNewContractOpen(false);
      setNewContractFormHtml('');
    }
    if (screenId !== 's-wages') {
      setNewAllotmentOpen(false);
      setNewAllotmentFormHtml('');
      setNewAdjustmentOpen(false);
      setNewAdjustmentFormHtml('');
    }
  }, [screenId]);

  useEffect(() => {
    if (screenId !== 's-gantt') return;
    setGanttView('vessel');
  }, [screenId]);

  useEffect(() => {
    if (screenId !== 's-fleet' || !structure?.hasTabs) return;
    const fleetTabs = structure.tabs || [];
    const visibleFleetTabs = fleetTabs.filter(
      (tab) => !decodeHtml(tab.label).toLowerCase().includes('vessel manning')
    );
    if (!visibleFleetTabs.length) return;
    const isActiveVisible = visibleFleetTabs.some((tab) => tab.index === activeTabIndex);
    if (!isActiveVisible) {
      setActiveTabIndex(visibleFleetTabs[0].index);
    }
  }, [screenId, structure, activeTabIndex]);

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
          if (actionText.includes('add gap resolution')) {
            event.preventDefault();
            setGapResolutionOpen(true);
            return;
          }
        }
      }

      if (screenId === 's-contracts') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new contract')) {
            event.preventDefault();
            setNewContractOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            setNewContractOpen(false);
            return;
          }
        }
      }

      if (screenId === 's-wages') {
        const actionBtn = event.target.closest('button.tbtn');
        if (actionBtn && root.contains(actionBtn)) {
          const actionText = String(actionBtn.textContent || '').toLowerCase().trim();
          if (actionText.includes('new allotment')) {
            event.preventDefault();
            setNewAllotmentOpen(true);
            return;
          }
          if (actionText.includes('new adjustment')) {
            event.preventDefault();
            setNewAdjustmentOpen(true);
            return;
          }
          if (actionText.includes('cancel')) {
            event.preventDefault();
            if (newAdjustmentOpen) setNewAdjustmentOpen(false);
            if (newAllotmentOpen) setNewAllotmentOpen(false);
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
  }, [screenId, activeTabIndex, onNavigate, newAllotmentOpen, newAdjustmentOpen]);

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
    if (screenId !== 's-contracts') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const contractHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('new manning agency contract')
    );
    const contractCard = contractHeading?.closest('.card');
    const contractDivider =
      contractCard?.previousElementSibling?.classList?.contains('section-divider')
        ? contractCard.previousElementSibling
        : null;

    if (!contractCard) return;
    if (!newContractFormHtml) setNewContractFormHtml(contractCard.innerHTML);
    contractCard.style.display = 'none';
    if (contractDivider) contractDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newContractFormHtml]);

  useEffect(() => {
    if (screenId !== 's-contracts') return;
    const root = panelRef.current;
    if (!root) return;

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const lowerText = String(btn.textContent || '').toLowerCase();
      let iconClass = '';
      let label = '';

      if (lowerText.includes('new contract')) {
        iconClass = 'fa-file-signature';
        label = 'New Contract';
      } else if (lowerText.includes('new cba')) {
        iconClass = 'fa-scale-balanced';
        label = 'New CBA';
      } else if (lowerText.includes('new template')) {
        iconClass = 'fa-file-lines';
        label = 'New Template';
      }

      if (!iconClass || !label) return;
      btn.innerHTML = `<i class="fa-solid ${iconClass}"></i> ${label}`;
    });
  }, [screenId, activeTabIndex, newContractOpen]);

  useEffect(() => {
    if (screenId !== 's-wages') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const allotmentHeading = headingEls.find((el) => {
      const text = String(el.textContent || '').toLowerCase();
      return text.includes('new / edit allotment') || text.includes('new/edit allotment');
    });
    const allotmentCard = allotmentHeading?.closest('.card');
    const allotmentDivider =
      allotmentCard?.previousElementSibling?.classList?.contains('section-divider')
        ? allotmentCard.previousElementSibling
        : null;

    if (!allotmentCard) return;
    if (!newAllotmentFormHtml) setNewAllotmentFormHtml(allotmentCard.innerHTML);
    allotmentCard.style.display = 'none';
    if (allotmentDivider) allotmentDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newAllotmentFormHtml]);

  useEffect(() => {
    if (screenId !== 's-wages') return;
    const root = panelRef.current;
    if (!root) return;

    const headingEls = Array.from(root.querySelectorAll('.card .ch h3'));
    const adjustmentHeading = headingEls.find((el) =>
      String(el.textContent || '').toLowerCase().includes('submit wage adjustment')
    );
    const adjustmentCard = adjustmentHeading?.closest('.card');
    const adjustmentDivider =
      adjustmentCard?.previousElementSibling?.classList?.contains('section-divider')
        ? adjustmentCard.previousElementSibling
        : null;

    if (!adjustmentCard) return;
    if (!newAdjustmentFormHtml) setNewAdjustmentFormHtml(adjustmentCard.innerHTML);
    adjustmentCard.style.display = 'none';
    if (adjustmentDivider) adjustmentDivider.style.display = 'none';
  }, [screenId, activeTabIndex, newAdjustmentFormHtml]);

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

    const actionButtons = Array.from(root.querySelectorAll('button.tbtn'));
    actionButtons.forEach((btn) => {
      const actionText = String(btn.textContent || '').toLowerCase().trim();
      if (actionText.includes('add vessel')) {
        btn.style.display = 'none';
      }
    });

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
    addVesselCard.style.display = 'none';
    if (addVesselDivider) addVesselDivider.style.display = 'none';
  }, [screenId, activeTabIndex]);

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

  if (screenId === 's-gantt') {
    return (
      <div className="screen active" id={screenId} ref={panelRef}>
        <div className="tabs">
          <button type="button" className={`tb ${ganttView === 'vessel' ? 'active' : ''}`} onClick={() => setGanttView('vessel')}>Vessel-Wise View</button>
          <button type="button" className={`tb ${ganttView === 'officer' ? 'active' : ''}`} onClick={() => setGanttView('officer')}>Operations Desk View</button>
          <button type="button" className={`tb ${ganttView === 'timeline' ? 'active' : ''}`} onClick={() => setGanttView('timeline')}>Rotation Timeline</button>
          <button type="button" className={`tb ${ganttView === 'gap' ? 'active' : ''}`} onClick={() => setGanttView('gap')}>Gap Analysis</button>
          <button type="button" className={`tb ${ganttView === 'intervention' ? 'active' : ''}`} onClick={() => setGanttView('intervention')}>Intervention Log</button>
        </div>

        {ganttView === 'vessel' ? (
          <div className="card">
            <div className="ch">
              <h3>Fleet Rotation Gantt — Vessel Wise</h3>
              <div className="ca">
                <button type="button" className="tbtn"><i className="fa-solid fa-filter" /> Filter Vessel</button>
                <button type="button" className="tbtn brand"><i className="fa-solid fa-robot" /> AI Optimize</button>
                <button type="button" className="tbtn"><i className="fa-solid fa-download" /> Export</button>
              </div>
            </div>
            <div style={{ overflowX: 'auto' }}>
              <div style={{ minWidth: 900 }}>
                <div style={{ display: 'flex', alignItems: 'center', padding: '8px 0', borderBottom: '1px solid var(--border)' }}>
                  <div style={{ width: 180, fontSize: 11, fontWeight: 700, color: 'var(--text2)' }}>VESSEL / RANK</div>
                  <div style={{ flex: 1, display: 'flex' }}>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>MAY</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>JUN</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>JUL</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>AUG</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>SEP</div>
                    <div style={{ flex: 1, textAlign: 'center', fontSize: 9, color: 'var(--text2)' }}>OCT</div>
                  </div>
                </div>

                <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}><i className="fa-solid fa-ship" /> MV Meridian Star</div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — Capt. R. D'Souza</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '33%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>R. D'Souza (→Jul)</div></div></div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — Capt. L. Costa</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '50%', marginLeft: '33%', background: 'linear-gradient(90deg,#1a8fe3,#1565c0)' }}>L. Costa (Jul→Oct)</div></div></div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/O — M. Rahman</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '55%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>M. Rahman (→Aug)</div></div></div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — V. Novik</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '25%', background: 'linear-gradient(90deg,#f39c12,#e67e22)' }}>V. Novik (→Jun) <i className="fa-solid fa-triangle-exclamation" style={{ fontSize: 8 }} /></div></div></div>

                <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}><i className="fa-solid fa-ship" /> MV Coral Pioneer</div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — A. Fjord</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '66%', background: 'linear-gradient(90deg,#2ecc71,#27ae60)' }}>A. Fjord (→Sep)</div></div></div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>C/E — VACANT</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '100%', background: 'linear-gradient(90deg,#e84545,#c0392b)' }}><i className="fa-solid fa-exclamation-circle" /> GAP — No reliever assigned</div></div></div>

                <div style={{ fontSize: 12, fontWeight: 700, padding: '10px 0 4px', color: 'var(--brand-light)' }}><i className="fa-solid fa-ship" /> MV Northern Crest</div>
                <div style={{ display: 'flex', alignItems: 'center', padding: '4px 0' }}><div style={{ width: 180, fontSize: 10, color: 'var(--text2)' }}>Master — EMERGENCY</div><div style={{ flex: 1, padding: '0 4px' }}><div className="gantt-bar" style={{ width: '100%', background: 'linear-gradient(90deg,#e84545,#c0392b)' }}><i className="fa-solid fa-triangle-exclamation" /> Emergency repatriation — needs immediate replacement</div></div></div>
              </div>
            </div>
            <hr className="section-divider" />
            <div style={{ display: 'flex', gap: 12, flexWrap: 'wrap' }}>
              <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 12, height: 12, borderRadius: 3, background: '#2ecc71' }} /> On Board</span>
              <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 12, height: 12, borderRadius: 3, background: '#1a8fe3' }} /> Reliever Assigned</span>
              <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 12, height: 12, borderRadius: 3, background: '#f39c12' }} /> Approaching End</span>
              <span style={{ fontSize: 10, display: 'flex', alignItems: 'center', gap: 4 }}><div style={{ width: 12, height: 12, borderRadius: 3, background: '#e84545' }} /> Gap / Emergency</span>
            </div>
          </div>
        ) : null}

        {ganttView === 'officer' ? (
          <div className="card">
            <h3>Operations Desk View</h3>
            <div className="tw">
              <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 11 }}>
                <tbody>
                  <tr style={{ background: 'var(--navy3)' }}>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Desk Lead</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Vessels</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>CCs (30d)</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Pending</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Overdue</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Workload</th>
                    <th style={{ padding: 6, textAlign: 'left', borderBottom: '1px solid var(--border)' }}>Status</th>
                  </tr>
                  <tr>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Nadia Verma</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Meridian Star, Coral Pioneer, Northern Crest</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>4</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>2</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>1</td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}><span className="b b-orange">High</span></td>
                    <td style={{ padding: 6, borderBottom: '1px solid var(--border)' }}>Managing</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {ganttView === 'timeline' ? (
          <div className="card">
            <h3>Rotation Timeline</h3>
            <div className="tw">
              <table style={{ width: '100%', marginTop: 10 }}>
                <thead>
                  <tr><th>Vessel</th><th>Rank</th><th>Current</th><th>Sign-On</th><th>Contract End</th><th>Reliever</th><th>Status</th><th>Days</th></tr>
                </thead>
                <tbody>
                  <tr><td>MV Meridian Star</td><td>Master</td><td>Capt. R. D'Souza</td><td>01-Jan-26</td><td>01-Jul-26</td><td>Capt. L. Costa</td><td><span className="b b-green">Available</span></td><td>54</td></tr>
                  <tr><td>MV Meridian Star</td><td>C/E</td><td>V. Novik</td><td>15-Feb-26</td><td>15-Aug-26</td><td>—</td><td><span className="b b-red">Not Assigned</span></td><td>99</td></tr>
                  <tr><td>MV Coral Pioneer</td><td>C/E</td><td>—</td><td>—</td><td>—</td><td>D. Han</td><td><span className="b b-gold">In Process</span></td><td>Vacant</td></tr>
                  <tr><td>MV Northern Crest</td><td>2/O</td><td>K. Ito</td><td>01-Oct-25</td><td>01-Apr-26</td><td>S. Karim</td><td><span className="b b-green">Confirmed</span></td><td><span className="b b-red">Overdue</span></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {ganttView === 'gap' ? (
          <div className="card">
            <h3>Gap Analysis</h3>
            <div className="tw">
              <table style={{ width: '100%', marginTop: 10 }}>
                <thead>
                  <tr><th>Vessel</th><th>Rank</th><th>Gap Type</th><th>Severity</th><th>Days</th><th>Impact</th><th>Recommendation</th><th>Action</th></tr>
                </thead>
                <tbody>
                  <tr><td>MV Northern Crest</td><td>Master</td><td>Unplanned</td><td>Critical</td><td>3</td><td>Ops halted</td><td>Capt. L. Costa available — assign now</td><td><button type="button" className="tbtn danger"><i className="fa-solid fa-triangle-exclamation" /> URGENT</button></td></tr>
                  <tr><td>MV Coral Pioneer</td><td>C/E</td><td>Contract End</td><td>High</td><td>0</td><td>Engine risk</td><td>D. Han 94% match</td><td><button type="button" className="tbtn green"><i className="fa-solid fa-check" /> Approve CC</button></td></tr>
                  <tr><td>MV Meridian Star</td><td>2/O</td><td>Overdue</td><td>Medium</td><td>37</td><td>Fatigue risk</td><td>S. Karim confirmed, flights booked</td><td><button type="button" className="tbtn green"><i className="fa-solid fa-check-double" /> Complete</button></td></tr>
                </tbody>
              </table>
            </div>
          </div>
        ) : null}

        {ganttView === 'intervention' ? (
          <div className="card">
            <h3>Intervention Log</h3>
            <p style={{ color: 'var(--text2)', fontSize: 12, marginTop: 8 }}>Log of superintendent-level interventions — plan changes, overrides, and emergency actions.</p>
          </div>
        ) : null}
      </div>
    );
  }

  if (!structure.hasTabs) {
    return (
      <div className="screen active" id={screenId} ref={panelRef}>
        <div dangerouslySetInnerHTML={{ __html: stripInfoRows(structure.content || '') }} />
      </div>
    );
  }

  const { tabs = [], panels = [] } = structure;
  const hiddenTabIndexes =
    screenId === 's-fleet'
      ? new Set(
          tabs
            .filter((tab) => decodeHtml(tab.label).toLowerCase().includes('vessel manning'))
            .map((tab) => tab.index)
        )
      : new Set();
  const visibleTabs = screenId === 's-fleet' ? tabs.filter((tab) => !hiddenTabIndexes.has(tab.index)) : tabs;
  const visiblePanels =
    screenId === 's-fleet'
      ? panels.filter((panel) => !hiddenTabIndexes.has(panel.index))
      : panels;

  return (
    <div className="screen active" id={screenId} ref={panelRef}>
      {structure.header ? (
        <div dangerouslySetInnerHTML={{ __html: stripInfoRows(structure.header) }} />
      ) : null}

      <div className="tabs">
        {visibleTabs.map((tab) => (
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

      {visiblePanels.map((panel) => (
          <div
            key={panel.id}
            className={`tp${activeTabIndex === panel.index ? ' active' : ''}`}
            data-tg={panel.group}
            id={panel.id}
            dangerouslySetInnerHTML={{ __html: stripInfoRows(panel.html) }}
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

      {screenId === 's-contracts' && newContractOpen && newContractFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setNewContractOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-file-signature" /> New Manning Agency Contract
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close new contract form"
                onClick={() => setNewContractOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: newContractFormHtml }}
            />
          </div>
        </div>
      ) : null}

      {screenId === 's-wages' && newAllotmentOpen && newAllotmentFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setNewAllotmentOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-wallet" /> New / Edit Allotment
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close allotment form"
                onClick={() => setNewAllotmentOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: newAllotmentFormHtml }}
            />
          </div>
        </div>
      ) : null}

      {screenId === 's-wages' && newAdjustmentOpen && newAdjustmentFormHtml ? (
        <div
          className="supt-approval-modal-overlay open"
          onClick={(event) => {
            if (event.target === event.currentTarget) setNewAdjustmentOpen(false);
          }}
        >
          <div className="supt-approval-modal">
            <div className="supt-approval-modal-header">
              <h2>
                <i className="fa-solid fa-file-invoice-dollar" /> Submit Wage Adjustment
              </h2>
              <button
                type="button"
                className="supt-approval-modal-close"
                aria-label="Close wage adjustment form"
                onClick={() => setNewAdjustmentOpen(false)}
              >
                <i className="fa-solid fa-xmark" />
              </button>
            </div>
            <div
              className="supt-approval-modal-body"
              dangerouslySetInnerHTML={{ __html: newAdjustmentFormHtml }}
            />
          </div>
        </div>
      ) : null}
    </div>
  );
};

export default PortalScreen;
