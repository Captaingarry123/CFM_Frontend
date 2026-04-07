import React, { useMemo, useState, useEffect } from 'react';
import {
  Ship,
  Check,
  ClipboardList,
  DollarSign,
  BarChart3,
  Star,
  AlertTriangle,
  Scale,
  CheckCircle2,
  X,
  Mail,
  FileText,
  Edit2,
  Plus,
  ChevronRight,
  ChevronLeft,
  Info,
  Users,
  Target,
  ArrowRight,
  FileSpreadsheet,
  Download,
  Building2
} from 'lucide-react';
import './DmoComparison.css';

const STORAGE_KEY = 'dmo-comparison-v3';

const currencyOptions = ['USD', 'EUR', 'SGD', 'AED', 'CNY', 'QAR', 'GBP'];

const emptyDmoForm = {
  id: '',
  title: '',
  sfi: '',
  priority: 'ESSENTIAL',
  estLabour: '',
  estMaterials: '',
  notes: '',
  submittedBy: '',
  date: new Date().toISOString().slice(0, 10)
};

const emptyYardForm = {
  yard_name: '',
  country: '',
  location_city: '',
  contact_person: '',
  contact_designation: '',
  contact_department: '',
  contact_email: '',
  contact_phone: '',
  quote_ref_no: '',
  quote_date: '',
  quote_valid_until: '',
  currency: 'USD',
  exchange_rate_to_usd: 1,
  payment_terms: '30% advance, 70% on completion',
  drydock_days_offered: '',
  drydock_slot_offered: '',
  mobilisation_cost_usd: '',
  warranty_period: '',
  payment_history_rating: 'FIRST_TIME',
  scope_inclusions: '',
  scope_exclusions: '',
  remarks: ''
};

const emptyQuoteForm = {
  dmo_job_id: '',
  dmo_dockyard_id: '',
  labour_cost_original: '',
  materials_cost_original: '',
  total_quote_original: '',
  line_item_ref: '',
  unit_rate: '',
  scope_included: '',
  scope_excluded: '',
  notes: ''
};

const emptyApproveForm = {
  approved_by: 'Fleet Manager - Capt. Anand Patel',
  owner_email: '',
  owner_cc: '',
  approval_notes: '',
  attachments_config: {
    comparison_pdf: true,
    verdict_report: true,
    yard_quotes: true,
    dmo_items_list: false
  }
};

const emptyRejectForm = {
  rejected_reason: 'All quotes exceed budget',
  rejected_notes: '',
  revised_rfq_deadline: '',
  revised_budget_target_usd: '',
  yards_to_reject: []
};

const formatCurrency = (value) => `$${(Number(value) || 0).toLocaleString(undefined, { maximumFractionDigits: 2 })}`;
const formatPct = (value) => `${(Number(value) || 0).toFixed(1)}%`;
const toDateLabel = (iso) => {
  if (!iso) return '-';
  const d = new Date(iso);
  if (Number.isNaN(d.getTime())) return '-';
  return d.toLocaleDateString(undefined, { day: '2-digit', month: 'short', year: 'numeric' });
};

const DmoComparison = ({ vesselName = 'MV OCEAN RANGER', vesselImo = '9876543', clientName = 'Siddhu Marine Services' }) => {
  const [step, setStep] = useState(2);
  const [subTab, setSubTab] = useState('s2-yards');
  const [budget, setBudget] = useState(280000);
  const [activeModal, setActiveModal] = useState(null);

  const [dmoItems, setDmoItems] = useState([]);
  const [yards, setYards] = useState([]);
  const [quotations, setQuotations] = useState([]);
  const [lastActionMessage, setLastActionMessage] = useState('');
  const [dmoForm, setDmoForm] = useState(emptyDmoForm);
  const [dmoErrors, setDmoErrors] = useState({});

  const [yardForm, setYardForm] = useState(emptyYardForm);
  const [yardErrors, setYardErrors] = useState({});
  const [editingYardId, setEditingYardId] = useState(null);

  const [quoteForm, setQuoteForm] = useState(emptyQuoteForm);
  const [quoteErrors, setQuoteErrors] = useState({});

  const [approveForm, setApproveForm] = useState(emptyApproveForm);
  const [approveErrors, setApproveErrors] = useState({});
  const [rejectForm, setRejectForm] = useState(emptyRejectForm);
  const [rejectErrors, setRejectErrors] = useState({});

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      const parsed = JSON.parse(raw);
      const loadedYards = parsed?.yards?.length ? parsed.yards : [];
      if (parsed?.dmoItems?.length) setDmoItems(parsed.dmoItems);
      if (parsed?.yards?.length) setYards(parsed.yards);
      if (parsed?.quotations?.length) {
        setQuotations(
          parsed.quotations.map((q) => ({
            ...q,
            total_quote_usd:
              q.total_quote_usd != null
                ? Number(q.total_quote_usd)
                : Number(q.total_quote_original || 0) * Number(loadedYards.find((y) => y.id === q.dmo_dockyard_id)?.exchange_rate_to_usd || 1)
          }))
        );
      }
      if (typeof parsed?.budget === 'number') setBudget(parsed.budget);
    } catch (err) {
      // Ignore corrupted local cache.
    }
  }, []);

  useEffect(() => {
    const payload = JSON.stringify({ dmoItems, yards, quotations, budget });
    localStorage.setItem(STORAGE_KEY, payload);
  }, [dmoItems, yards, quotations, budget]);

  const quoteKey = (jobId, yardId) => `${jobId}__${yardId}`;

  const quoteByPair = useMemo(() => {
    const map = {};
    quotations.forEach((q) => {
      map[quoteKey(q.dmo_job_id, q.dmo_dockyard_id)] = q;
    });
    return map;
  }, [quotations]);

  const yardStats = useMemo(() => {
    return yards.map((yard) => {
      const itemQuotes = dmoItems
        .map((item) => quoteByPair[quoteKey(item.id, yard.id)])
        .filter(Boolean);
      const quotedCount = itemQuotes.length;
      const missingCount = Math.max(dmoItems.length - quotedCount, 0);
      const itemsSubTotal = itemQuotes.reduce((sum, q) => sum + Number(q.total_quote_usd || 0), 0);
      const grandTotal = itemsSubTotal + Number(yard.mobilisation_cost_usd || 0);
      return {
        yardId: yard.id,
        quotedCount,
        missingCount,
        completenessPct: dmoItems.length ? (quotedCount / dmoItems.length) * 100 : 0,
        itemsSubTotal,
        grandTotal,
        isComplete: missingCount === 0
      };
    });
  }, [yards, dmoItems, quoteByPair]);

  const yardStatsById = useMemo(() => {
    const map = {};
    yardStats.forEach((s) => {
      map[s.yardId] = s;
    });
    return map;
  }, [yardStats]);

  const bestPerItem = useMemo(() => {
    const map = {};
    dmoItems.forEach((item) => {
      let best = null;
      yards.forEach((yard) => {
        const q = quoteByPair[quoteKey(item.id, yard.id)];
        if (!q) return;
        if (!best || Number(q.total_quote_usd) < Number(best.total_quote_usd)) best = q;
      });
      map[item.id] = best?.dmo_dockyard_id || null;
    });
    return map;
  }, [dmoItems, yards, quoteByPair]);

  const completeYardTotals = useMemo(() => yardStats.filter((s) => s.isComplete), [yardStats]);
  const bestComplete = useMemo(() => {
    if (!completeYardTotals.length) return null;
    return completeYardTotals.reduce((min, cur) => (cur.grandTotal < min.grandTotal ? cur : min), completeYardTotals[0]);
  }, [completeYardTotals]);

  const totalEstimate = useMemo(() => dmoItems.reduce((sum, i) => sum + Number(i.total || 0), 0), [dmoItems]);
  const criticalCount = useMemo(() => dmoItems.filter((i) => i.priority === 'CRITICAL').length, [dmoItems]);
  const essentialCount = useMemo(() => dmoItems.filter((i) => i.priority === 'ESSENTIAL').length, [dmoItems]);
  const routineCount = useMemo(() => dmoItems.filter((i) => i.priority === 'ROUTINE').length, [dmoItems]);

  const bestTotal = bestComplete?.grandTotal || 0;
  const budgetPct = budget > 0 && bestTotal > 0 ? (bestTotal / budget) * 100 : 0;

  const getBudgetStatus = () => {
    if (budgetPct < 88) return { label: 'Well Within Budget', className: 'pfill-ok', color: '#15803d' };
    if (budgetPct <= 100) return { label: 'Within Budget', className: 'pfill-warn', color: '#b45309' };
    return { label: 'Over Budget!', className: 'pfill-over', color: '#b91c1c' };
  };
  const status = getBudgetStatus();

  const verdictData = useMemo(() => {
    if (!yards.length) return { scored: [], ranked: [], recommended: null };

    const allTotals = yardStats.map((s) => s.grandTotal).filter((x) => x > 0);
    const minTotal = allTotals.length ? Math.min(...allTotals) : 0;

    const perYard = yards.map((yard) => {
      const stats = yardStatsById[yard.id];
      const quoteRows = dmoItems
        .map((item) => {
          const quote = quoteByPair[quoteKey(item.id, yard.id)];
          if (!quote) return null;
          const varianceUsd = Number(quote.total_quote_usd) - Number(item.total);
          const variancePct = item.total > 0 ? (varianceUsd / Number(item.total)) * 100 : 0;
          return { item, quote, varianceUsd, variancePct };
        })
        .filter(Boolean);

      const criticalRows = quoteRows.filter((r) => r.item.priority === 'CRITICAL');
      const avgAbsVariance = quoteRows.length
        ? quoteRows.reduce((sum, r) => sum + Math.abs(r.variancePct), 0) / quoteRows.length
        : 999;
      const avgCriticalAbsVariance = criticalRows.length
        ? criticalRows.reduce((sum, r) => sum + Math.abs(r.variancePct), 0) / criticalRows.length
        : 999;

      return {
        yard,
        stats,
        avgAbsVariance,
        avgCriticalAbsVariance
      };
    });

    const minAvgVar = Math.min(...perYard.map((p) => p.avgAbsVariance));
    const minCriticalVar = Math.min(...perYard.map((p) => p.avgCriticalAbsVariance));
    const minDays = Math.min(...yards.map((y) => Number(y.drydock_days_offered) || 999));
    const maxDays = Math.max(...yards.map((y) => Number(y.drydock_days_offered) || 0));
    const minMob = Math.min(...yards.map((y) => Number(y.mobilisation_cost_usd) || 999999));
    const maxMob = Math.max(...yards.map((y) => Number(y.mobilisation_cost_usd) || 0));

    const scored = perYard.map((p) => {
      const { yard, stats } = p;
      const totalCostScore = minTotal > 0 && stats.grandTotal > 0 ? (minTotal / stats.grandTotal) * 30 : 0;
      const estimateAccuracyScore = p.avgAbsVariance === 0 ? 25 : (minAvgVar / p.avgAbsVariance) * 25;
      let withinBudgetScore = 0;
      if (!budget) withinBudgetScore = 0;
      else if (stats.grandTotal <= budget) withinBudgetScore = 20;
      else if (stats.grandTotal <= budget * 1.05) withinBudgetScore = 10;
      const completenessScore = dmoItems.length ? (stats.quotedCount / dmoItems.length) * 15 : 0;
      const criticalPricingScore =
        p.avgCriticalAbsVariance === 0 ? 10 : (minCriticalVar / p.avgCriticalAbsVariance) * 10;
      const durationBonus =
        minDays === maxDays ? 3 : ((maxDays - Number(yard.drydock_days_offered || maxDays)) / (maxDays - minDays)) * 3;
      const mobilisationBonus =
        minMob === maxMob ? 2 : ((maxMob - Number(yard.mobilisation_cost_usd || maxMob)) / (maxMob - minMob)) * 2;

      const totalScore = totalCostScore + estimateAccuracyScore + withinBudgetScore + completenessScore + criticalPricingScore + durationBonus + mobilisationBonus;

      return {
        yardId: yard.id,
        yard,
        stats,
        score: Number(totalScore.toFixed(2)),
        breakdown: {
          totalCost: Number(totalCostScore.toFixed(2)),
          estimateAccuracy: Number(estimateAccuracyScore.toFixed(2)),
          withinBudget: Number(withinBudgetScore.toFixed(2)),
          quoteCompleteness: Number(completenessScore.toFixed(2)),
          criticalPricing: Number(criticalPricingScore.toFixed(2)),
          drydockDurationBonus: Number(durationBonus.toFixed(2)),
          mobilisationBonus: Number(mobilisationBonus.toFixed(2))
        }
      };
    });

    const ranked = [...scored].sort((a, b) => b.score - a.score);
    const recommended = ranked.find((r) => r.stats.isComplete) || ranked[0] || null;
    return { scored, ranked, recommended };
  }, [yards, yardStats, yardStatsById, dmoItems, quoteByPair, budget]);

  const verdictText = useMemo(() => {
    const rec = verdictData.recommended;
    if (!rec) return 'No dockyard available for verdict.';
    const saving = budget - rec.stats.grandTotal;
    const budgetSentence = budget
      ? saving >= 0
        ? `${formatCurrency(Math.abs(saving))} (${formatPct((Math.abs(saving) / budget) * 100)}) below the client budget`
        : `${formatCurrency(Math.abs(saving))} above the client budget`
      : 'Client budget is not set, so budget score is treated as unknown.';
    return `After reviewing ${dmoItems.length} DMO items across ${yards.length} dockyard quotations, the system recommends ${rec.yard.yard_name} with total value ${formatCurrency(rec.stats.grandTotal)} (including mobilisation). The offer is ${budgetSentence}.`;
  }, [verdictData, dmoItems.length, yards.length, budget]);

  const quoteValidityWarning = useMemo(() => {
    const rec = verdictData.recommended;
    if (!rec?.yard?.quote_valid_until) return null;
    const now = new Date();
    const expiry = new Date(rec.yard.quote_valid_until);
    const diffDays = Math.ceil((expiry.getTime() - now.getTime()) / (1000 * 60 * 60 * 24));
    if (diffDays < 30) return `Quote validity warning: recommended yard quote expires in ${Math.max(diffDays, 0)} day(s).`;
    return null;
  }, [verdictData]);

  const openM = (name) => setActiveModal(name);
  const closeM = () => {
    setActiveModal(null);
    setDmoErrors({});
    setYardErrors({});
    setQuoteErrors({});
    setApproveErrors({});
    setRejectErrors({});
  };

  const goStep = (n) => {
    setStep(n);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openAddDmoModal = () => {
    setDmoForm(emptyDmoForm);
    setDmoErrors({});
    openM('addDmoItem');
  };

  const saveDmoItem = () => {
    const e = {};
    if (!dmoForm.id?.trim()) e.id = 'DMO Ref is required.';
    if (!dmoForm.title?.trim() || dmoForm.title.trim().length < 5) e.title = 'Job title must be at least 5 characters.';
    if (!dmoForm.sfi?.trim()) e.sfi = 'SFI code is required.';
    if (dmoItems.some((i) => i.id.toLowerCase() === dmoForm.id.trim().toLowerCase())) e.id = 'DMO Ref already exists.';
    if (dmoForm.estLabour === '' || Number(dmoForm.estLabour) < 0) e.estLabour = 'Labour estimate must be 0 or more.';
    if (dmoForm.estMaterials === '' || Number(dmoForm.estMaterials) < 0) e.estMaterials = 'Materials estimate must be 0 or more.';
    if (!dmoForm.notes?.trim() || dmoForm.notes.trim().length < 10) e.notes = 'Scope notes must be at least 10 characters.';
    if (!dmoForm.submittedBy?.trim()) e.submittedBy = 'Submitted By is required.';
    if (!dmoForm.date) e.date = 'Date is required.';

    setDmoErrors(e);
    if (Object.keys(e).length) return;

    const estLabour = Number(dmoForm.estLabour || 0);
    const estMaterials = Number(dmoForm.estMaterials || 0);
    const nextItem = {
      id: dmoForm.id.trim(),
      title: dmoForm.title.trim(),
      sfi: dmoForm.sfi.trim(),
      priority: dmoForm.priority,
      estLabour,
      estMaterials,
      total: estLabour + estMaterials,
      notes: dmoForm.notes.trim(),
      submittedBy: dmoForm.submittedBy.trim(),
      date: toDateLabel(dmoForm.date)
    };
    setDmoItems((prev) => [...prev, nextItem]);
    setLastActionMessage('DMO item added.');
    closeM();
  };

  const getQuoteDisplay = (itemId, yardId) => {
    const item = dmoItems.find((d) => d.id === itemId);
    const q = quoteByPair[quoteKey(itemId, yardId)];
    if (!item || !q) return null;
    const varianceUsd = Number(q.total_quote_usd) - Number(item.total);
    const variancePct = item.total > 0 ? (varianceUsd / Number(item.total)) * 100 : 0;
    return { ...q, varianceUsd, variancePct };
  };

  const handleOpenAddYard = () => {
    setEditingYardId(null);
    setYardForm(emptyYardForm);
    setYardErrors({});
    openM('addYard');
  };

  const handleOpenEditYard = (yard) => {
    setEditingYardId(yard.id);
    setYardForm({
      ...emptyYardForm,
      ...yard,
      drydock_days_offered: yard.drydock_days_offered || '',
      mobilisation_cost_usd: yard.mobilisation_cost_usd || '',
      exchange_rate_to_usd: yard.exchange_rate_to_usd || 1
    });
    setYardErrors({});
    openM('editYard');
  };

  const validateYardForm = () => {
    const e = {};
    if (!yardForm.yard_name?.trim()) e.yard_name = 'Dockyard name is required.';
    if (!yardForm.country?.trim()) e.country = 'Country is required.';
    if (!yardForm.contact_person?.trim()) e.contact_person = 'Contact person is required.';
    if (!yardForm.contact_email?.trim()) e.contact_email = 'Email is required.';
    if (!yardForm.contact_phone?.trim()) e.contact_phone = 'Phone is required.';
    if (!yardForm.quote_ref_no?.trim()) e.quote_ref_no = 'Quote reference is required.';
    if (!yardForm.quote_date) e.quote_date = 'Quote date is required.';
    if (!yardForm.quote_valid_until) e.quote_valid_until = 'Valid-until date is required.';
    if (!yardForm.payment_terms?.trim()) e.payment_terms = 'Payment terms are required.';
    if (!yardForm.drydock_days_offered || Number(yardForm.drydock_days_offered) < 1) e.drydock_days_offered = 'Drydock days must be 1 or more.';
    if (yardForm.mobilisation_cost_usd === '' || Number(yardForm.mobilisation_cost_usd) < 0) e.mobilisation_cost_usd = 'Mobilisation cost must be 0 or more.';

    if (yardForm.quote_date) {
      const quoteDate = new Date(yardForm.quote_date);
      const today = new Date();
      if (quoteDate > today) e.quote_date = 'Quote date cannot be in future.';
    }
    if (yardForm.quote_date && yardForm.quote_valid_until) {
      if (new Date(yardForm.quote_valid_until) <= new Date(yardForm.quote_date)) {
        e.quote_valid_until = 'Valid-until must be after quote date.';
      }
    }
    if (yardForm.currency !== 'USD' && (!yardForm.exchange_rate_to_usd || Number(yardForm.exchange_rate_to_usd) <= 0)) {
      e.exchange_rate_to_usd = 'Exchange rate is required for non-USD currency.';
    }
    return e;
  };

  const saveYard = () => {
    const e = validateYardForm();
    setYardErrors(e);
    if (Object.keys(e).length) return;

    const payload = {
      ...yardForm,
      exchange_rate_to_usd: Number(yardForm.exchange_rate_to_usd || 1),
      drydock_days_offered: Number(yardForm.drydock_days_offered || 0),
      mobilisation_cost_usd: Number(yardForm.mobilisation_cost_usd || 0)
    };
    if (editingYardId) {
      setYards((prev) => prev.map((y) => (y.id === editingYardId ? { ...y, ...payload } : y)));
      setLastActionMessage('Dockyard details updated.');
    } else {
      const id = `yard-${Date.now()}`;
      setYards((prev) => [...prev, { ...payload, id }]);
      setLastActionMessage('Dockyard registered successfully.');
    }
    closeM();
  };

  const openQuoteModal = (jobId = '', yardId = '') => {
    let next = { ...emptyQuoteForm, dmo_job_id: jobId, dmo_dockyard_id: yardId };
    if (jobId && yardId) {
      const existing = quoteByPair[quoteKey(jobId, yardId)];
      if (existing) {
        next = {
          ...next,
          ...existing,
          labour_cost_original: existing.labour_cost_original ?? '',
          materials_cost_original: existing.materials_cost_original ?? '',
          total_quote_original: existing.total_quote_original ?? ''
        };
      }
    }
    setQuoteForm(next);
    setQuoteErrors({});
    openM('addItemQuote');
  };

  const selectedQuoteItem = useMemo(() => dmoItems.find((d) => d.id === quoteForm.dmo_job_id), [dmoItems, quoteForm.dmo_job_id]);
  const selectedQuoteYard = useMemo(() => yards.find((y) => y.id === quoteForm.dmo_dockyard_id), [yards, quoteForm.dmo_dockyard_id]);
  const liveQuoteUsd = useMemo(() => {
    const totalOriginal = Number(quoteForm.total_quote_original || 0);
    const rate = Number(selectedQuoteYard?.exchange_rate_to_usd || 1);
    return totalOriginal * rate;
  }, [quoteForm.total_quote_original, selectedQuoteYard]);
  const liveQuoteVariance = useMemo(() => {
    const est = Number(selectedQuoteItem?.total || 0);
    if (!est) return { usd: 0, pct: 0 };
    const usd = liveQuoteUsd - est;
    return { usd, pct: (usd / est) * 100 };
  }, [liveQuoteUsd, selectedQuoteItem]);

  const saveQuote = () => {
    const e = {};
    if (!quoteForm.dmo_job_id) e.dmo_job_id = 'DMO item is required.';
    if (!quoteForm.dmo_dockyard_id) e.dmo_dockyard_id = 'Dockyard is required.';
    if (!quoteForm.total_quote_original || Number(quoteForm.total_quote_original) <= 0) e.total_quote_original = 'Total quote must be greater than 0.';
    if (!quoteForm.scope_included || quoteForm.scope_included.trim().length < 15) e.scope_included = 'Scope included must be at least 15 characters.';
    setQuoteErrors(e);
    if (Object.keys(e).length) return;

    const rate = Number(selectedQuoteYard?.exchange_rate_to_usd || 1);
    const payload = {
      ...quoteForm,
      labour_cost_original: quoteForm.labour_cost_original === '' ? null : Number(quoteForm.labour_cost_original),
      materials_cost_original: quoteForm.materials_cost_original === '' ? null : Number(quoteForm.materials_cost_original),
      total_quote_original: Number(quoteForm.total_quote_original),
      total_quote_usd: Number(quoteForm.total_quote_original) * rate
    };
    const key = quoteKey(payload.dmo_job_id, payload.dmo_dockyard_id);
    setQuotations((prev) => {
      const index = prev.findIndex((q) => quoteKey(q.dmo_job_id, q.dmo_dockyard_id) === key);
      if (index === -1) return [...prev, payload];
      const clone = [...prev];
      clone[index] = { ...clone[index], ...payload };
      return clone;
    });
    setLastActionMessage('Quotation saved and variance updated.');
    closeM();
  };

  const handleApprove = () => {
    const e = {};
    if (!approveForm.owner_email?.trim()) e.owner_email = 'Owner email is required.';
    if (!approveForm.approval_notes?.trim() || approveForm.approval_notes.trim().length < 30) e.approval_notes = 'Approval notes must be at least 30 characters.';
    if (completeYardTotals.length < 2) e._general = 'At least 2 complete yard quotes are required before approval.';
    setApproveErrors(e);
    if (Object.keys(e).length) return;
    setLastActionMessage('Verdict approved and sent to owner workflow queue.');
    closeM();
  };

  const handleReject = () => {
    const e = {};
    if (!rejectForm.rejected_notes?.trim() || rejectForm.rejected_notes.trim().length < 30) e.rejected_notes = 'Rejection notes must be at least 30 characters.';
    if (!rejectForm.revised_rfq_deadline) e.revised_rfq_deadline = 'New quotation deadline is required.';
    if (rejectForm.revised_rfq_deadline && new Date(rejectForm.revised_rfq_deadline) <= new Date()) e.revised_rfq_deadline = 'Deadline must be a future date.';
    setRejectErrors(e);
    if (Object.keys(e).length) return;
    setLastActionMessage('Revised RFQ workflow created and rejection notice prepared.');
    closeM();
  };

  const exportCsv = () => {
    const header = ['dmo_ref_no', 'job_title', ...yards.flatMap((y) => [`${y.yard_name}_quote_usd`, `${y.yard_name}_variance_usd`])];
    const rows = dmoItems.map((item) => {
      const row = [item.id, item.title];
      yards.forEach((yard) => {
        const q = getQuoteDisplay(item.id, yard.id);
        row.push(q ? Number(q.total_quote_usd).toFixed(2) : '');
        row.push(q ? Number(q.varianceUsd).toFixed(2) : '');
      });
      return row;
    });
    const csv = [header, ...rows]
      .map((r) => r.map((c) => `"${String(c ?? '').replace(/"/g, '""')}"`).join(','))
      .join('\n');
    const blob = new Blob([csv], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = 'dmo-comparison.csv';
    link.click();
  };

  const openApproveModal = () => {
    setApproveForm(emptyApproveForm);
    setApproveErrors({});
    openM('approve');
  };

  const openRejectModal = () => {
    setRejectForm(emptyRejectForm);
    setRejectErrors({});
    openM('reject');
  };

  return (
    <div className="dmo-comparison">
      <div className="stepper">
        <div className="step" onClick={() => goStep(1)}>
          <div className={`step-body ${step === 1 ? 'active' : step > 1 ? 'done' : ''}`}>
            <div className="step-num">{step > 1 ? <Check size={14} /> : '1'}</div>
            DMO Items from Vessel
          </div>
        </div>
        <span className="step-arrow"><ChevronRight size={16} /></span>
        <div className="step" onClick={() => goStep(2)}>
          <div className={`step-body ${step === 2 ? 'active' : step > 2 ? 'done' : ''}`}>
            <div className="step-num">{step > 2 ? <Check size={14} /> : '2'}</div>
            Add Dockyard Quotations
          </div>
        </div>
        <span className="step-arrow"><ChevronRight size={16} /></span>
        <div className="step" onClick={() => goStep(3)}>
          <div className={`step-body ${step === 3 ? 'active' : step > 3 ? 'done' : ''}`}>
            <div className="step-num">{step > 3 ? <Check size={14} /> : '3'}</div>
            Comparison Matrix
          </div>
        </div>
        <span className="step-arrow"><ChevronRight size={16} /></span>
        <div className="step" onClick={() => goStep(4)}>
          <div className={`step-body ${step === 4 ? 'active' : step > 4 ? 'done' : ''}`}>
            <div className="step-num">4</div>
            Verdict & Approval
          </div>
        </div>
      </div>

      <div className="comparison-content">
        {lastActionMessage && (
          <div className="mb-4 rounded-lg border border-emerald-200 bg-emerald-50 px-4 py-2 text-sm font-medium text-emerald-700">
            {lastActionMessage}
          </div>
        )}

        {step === 1 && (
          <div id="sec1">
            <div className="flex justify-between items-center mb-6 bg-slate-50 p-4 rounded-xl border border-slate-200">
              <div className="flex items-center gap-4">
                <div className="bg-white p-2 rounded-lg shadow-sm"><Ship className="text-blue-600" size={20} /></div>
                <div>
                  <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Active Vessel</div>
                  <div className="text-sm font-bold text-slate-700">{vesselName}</div>
                </div>
              </div>
              <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
              <div className="flex items-center gap-4 mr-auto ml-4">
                <div className="bg-white p-2 rounded-lg shadow-sm"><Users className="text-indigo-600" size={20} /></div>
                <div>
                  <div className="text-[10px] font-black uppercase text-slate-400 tracking-wider">Client / Manager</div>
                  <div className="text-sm font-bold text-slate-700">{clientName}</div>
                </div>
              </div>
              <div className="text-xs text-slate-400 font-semibold">IMO: {vesselImo}</div>
            </div>

            <div className="process-grid">
              <div className="process-card">
                <div className="process-num">1</div>
                <div className="process-title">Vessel Submits DMO</div>
                <div className="process-text">Chief Engineer logs deferred jobs into DMO register with engineering estimates.</div>
              </div>
              <div className="process-card">
                <div className="process-num">2</div>
                <div className="process-title">Shore Staff Reviews</div>
                <div className="process-text">Superintendent reviews all DMO items and internal estimates here.</div>
              </div>
              <div className="process-card">
                <div className="process-num">3</div>
                <div className="process-title">Add Yard Quotes</div>
                <div className="process-text">Shore staff adds quotations from each dockyard, item by item.</div>
              </div>
              <div className="process-card">
                <div className="process-num">4</div>
                <div className="process-title">Compare & Approve</div>
                <div className="process-text">System compares estimates vs quotes, scores each yard, recommends best option.</div>
              </div>
            </div>

            <div className="stat-grid">
              <div className="stat-card s-items"><div className="stat-label">Total DMO Items</div><div className="stat-value">{dmoItems.length}</div><div className="stat-meta">From vessel log</div></div>
              <div className="stat-card s-est"><div className="stat-label">Total Est. Value</div><div className="stat-value">{formatCurrency(totalEstimate)}</div><div className="stat-meta">Engineering estimate</div></div>
              <div className="stat-card s-items" style={{ borderLeftColor: '#ef4444' }}><div className="stat-label">Critical Items</div><div className="stat-value">{criticalCount}</div><div className="stat-meta">Require priority attention</div></div>
              <div className="stat-card s-items" style={{ borderLeftColor: '#f59e0b' }}><div className="stat-label">Essential Items</div><div className="stat-value">{essentialCount}</div><div className="stat-meta">Medium priority</div></div>
              <div className="stat-card s-routine"><div className="stat-label">Routine Items</div><div className="stat-value">{routineCount}</div><div className="stat-meta">Standard maintenance</div></div>
            </div>

            <div className="card">
              <div className="card-head">
                <div>
                  <div className="card-title"><ClipboardList className="text-blue-600" size={18} /> DMO Items — Received from Vessel</div>
                  <div className="card-sub">Estimates submitted by Chief Engineer · Read-only in Shore Portal</div>
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-primary" onClick={openAddDmoModal}><Plus size={14} /> Add DMO Item</button>
                  <button className="btn btn-outline" onClick={exportCsv}><Download size={14} /> Export List</button>
                  <button className="btn btn-primary" onClick={() => goStep(2)}>Next: Add Quotations <ArrowRight size={14} /></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table>
                  <thead>
                    <tr>
                      <th>#</th><th>DMO Ref</th><th>Job Description</th><th>SFI</th><th>Priority</th>
                      <th className="right">Est. Labour</th><th className="right">Est. Materials</th><th className="right">Est. Total</th><th>Submitted By</th><th>Date</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dmoItems.map((item, idx) => (
                      <tr key={item.id}>
                        <td className="text-slate-400 text-xs">{String(idx + 1).padStart(3, '0')}</td>
                        <td><strong className="text-blue-600">{item.id}</strong></td>
                        <td>
                          <div className="font-bold">{item.title}</div>
                          <div className="text-xs text-slate-400">{item.notes}</div>
                        </td>
                        <td className="text-slate-500 font-medium">{item.sfi}</td>
                        <td><span className={`pill ${item.priority === 'CRITICAL' ? 'pill-critical' : item.priority === 'ESSENTIAL' ? 'pill-essential' : 'pill-routine'}`}>{item.priority}</span></td>
                        <td className="num">{formatCurrency(item.estLabour)}</td>
                        <td className="num">{formatCurrency(item.estMaterials)}</td>
                        <td className="est-val">{formatCurrency(item.total)}</td>
                        <td className="font-medium text-slate-600">{item.submittedBy}</td>
                        <td className="text-slate-500 text-xs">{item.date}</td>
                      </tr>
                    ))}
                    {!dmoItems.length && (
                      <tr>
                        <td colSpan="10" style={{ textAlign: 'center', color: '#64748b', padding: '28px 14px' }}>
                          No DMO items yet. Click <strong>Add DMO Item</strong> to start.
                        </td>
                      </tr>
                    )}
                    <tr className="total-row">
                      <td colSpan="7"><strong>TOTAL ENGINEERING ESTIMATE</strong></td>
                      <td className="est-val text-lg">{formatCurrency(totalEstimate)}</td>
                      <td colSpan="2"></td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {step === 2 && (
          <div id="sec2">
            <div className="sub-nav">
              <div className={`sub-tab ${subTab === 's2-yards' ? 'active' : ''}`} onClick={() => setSubTab('s2-yards')}><Building2 size={14} /> Manage Dockyards</div>
              <div className={`sub-tab ${subTab === 's2-quotes' ? 'active' : ''}`} onClick={() => setSubTab('s2-quotes')}><DollarSign size={14} /> Enter Item Quotes</div>
              <div className={`sub-tab ${subTab === 's2-status' ? 'active' : ''}`} onClick={() => setSubTab('s2-status')}><BarChart3 size={14} /> Quote Status</div>
            </div>

            {subTab === 's2-yards' && (
              <div className="card">
                <div className="card-head">
                  <div>
                    <div className="card-title"><Building2 className="text-indigo-600" size={18} /> Registered Dockyards</div>
                    <div className="card-sub">Add every yard you want to compare. Once added, enter their quotes per DMO item.</div>
                  </div>
                  <button className="btn btn-primary" onClick={handleOpenAddYard}><Plus size={14} /> Register New Dockyard</button>
                </div>
                <div className="overflow-x-auto">
                  <table>
                    <thead>
                      <tr>
                        <th>#</th><th>Dockyard Name</th><th>Country / Location</th><th>Contact</th><th>Email</th><th>Quote Ref</th><th>Quote Date</th><th>Valid Until</th><th>Currency</th><th>Payment Terms</th><th>Drydock Days</th><th>Mobilisation</th><th>Status</th><th>Actions</th>
                      </tr>
                    </thead>
                    <tbody>
                      {yards.map((yard, idx) => {
                        const stats = yardStatsById[yard.id];
                        return (
                          <tr key={yard.id}>
                            <td>{idx + 1}</td>
                            <td><strong>{yard.yard_name}</strong></td>
                            <td>{yard.country}{yard.location_city ? `, ${yard.location_city}` : ''}</td>
                            <td>{yard.contact_person}</td>
                            <td className="text-xs">{yard.contact_email}</td>
                            <td><strong className="text-blue-600">{yard.quote_ref_no}</strong></td>
                            <td>{toDateLabel(yard.quote_date)}</td>
                            <td>{toDateLabel(yard.quote_valid_until)}</td>
                            <td>{yard.currency}</td>
                            <td>{yard.payment_terms}</td>
                            <td className="num">{yard.drydock_days_offered} days</td>
                            <td className="num">{formatCurrency(yard.mobilisation_cost_usd)}</td>
                            <td>
                              <span className={`pill ${stats?.isComplete ? 'pill-received' : 'pill-pending'}`}>
                                {stats?.isComplete ? 'Complete' : `${stats?.missingCount || 0} Missing`}
                              </span>
                            </td>
                            <td>
                              <div className="flex gap-2">
                                <button className="btn btn-outline btn-xs px-2 py-1" onClick={() => handleOpenEditYard(yard)}><Edit2 size={12} /></button>
                                <button className="btn btn-primary btn-xs px-3 py-1" onClick={() => { setSubTab('s2-quotes'); openQuoteModal('', yard.id); }}>Add Quotes</button>
                              </div>
                            </td>
                          </tr>
                        );
                      })}
                      {!yards.length && (
                        <tr>
                          <td colSpan="14" style={{ textAlign: 'center', color: '#64748b', padding: '24px 12px' }}>
                            No dockyards added yet. Click <strong>Register New Dockyard</strong>.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>
            )}

            {subTab === 's2-quotes' && (
              <div className="card">
                <div className="card-head">
                  <div>
                    <div className="card-title"><DollarSign className="text-emerald-600" size={18} /> Enter Item-by-Item Quotes</div>
                    <div className="card-sub">Select a DMO item and enter each dockyard&apos;s quoted price. Internal estimate shown for reference.</div>
                  </div>
                  <button className="btn btn-primary" onClick={() => openQuoteModal()}><Plus size={14} /> Add / Edit Quote</button>
                </div>
                <div className="overflow-x-auto">
                  <table className="text-xs">
                    <thead>
                      <tr>
                        <th>DMO Item</th>
                        <th>SFI</th>
                        <th>Priority</th>
                        <th className="right bg-amber-50 text-amber-800">Internal Estimate</th>
                        {yards.map((yard) => (
                          <th key={yard.id} className="right">{yard.yard_name}</th>
                        ))}
                        <th style={{ textAlign: 'center' }}>Best Yard</th>
                      </tr>
                    </thead>
                    <tbody>
                      {dmoItems.map((item) => (
                        <tr key={item.id}>
                          <td><strong>{item.id}</strong><br /><span className="text-slate-500">{item.title}</span></td>
                          <td>{item.sfi}</td>
                          <td><span className={`pill ${item.priority === 'CRITICAL' ? 'pill-critical' : item.priority === 'ESSENTIAL' ? 'pill-essential' : 'pill-routine'}`}>{item.priority}</span></td>
                          <td className="est-val">{formatCurrency(item.total)}</td>
                          {yards.map((yard) => {
                            const q = getQuoteDisplay(item.id, yard.id);
                            const isBest = bestPerItem[item.id] === yard.id;
                            if (!q) {
                              return (
                                <td key={`${item.id}-${yard.id}`} className="qcell" style={{ textAlign: 'center' }}>
                                  <button className="add-q-btn" onClick={() => openQuoteModal(item.id, yard.id)}>+ Add Quote</button>
                                </td>
                              );
                            }
                            const over = q.varianceUsd > 0;
                            return (
                              <td key={`${item.id}-${yard.id}`} className={`qcell ${isBest ? 'q-win' : ''}`}>
                                <div className="qa">{formatCurrency(q.total_quote_usd)}{isBest ? <span className="q-best-tag">BEST</span> : null}</div>
                                <div className={`qdiff ${over ? 'over' : 'under'}`}>
                                  {over ? '▲' : '▼'} {formatCurrency(Math.abs(q.varianceUsd))} {over ? 'over' : 'under'} ({formatPct(Math.abs(q.variancePct))})
                                </div>
                              </td>
                            );
                          })}
                          <td style={{ textAlign: 'center' }}>
                            {bestPerItem[item.id] ? (
                              <span style={{ color: '#15803d', fontWeight: 700 }}>{yards.find((y) => y.id === bestPerItem[item.id])?.yard_name} ★</span>
                            ) : (
                              <span style={{ color: '#b45309', fontWeight: 700 }}>Pending</span>
                            )}
                          </td>
                        </tr>
                      ))}
                      {!dmoItems.length && (
                        <tr>
                          <td colSpan={5 + yards.length} style={{ textAlign: 'center', color: '#64748b', padding: '24px 12px' }}>
                            No DMO items available. Add DMO items first from Step 1.
                          </td>
                        </tr>
                      )}
                      <tr className="total-row">
                        <td colSpan="3"><strong>GRAND TOTAL (incl. mobilisation)</strong></td>
                        <td className="est-val">{formatCurrency(totalEstimate)}</td>
                        {yards.map((yard) => {
                          const s = yardStatsById[yard.id];
                          return (
                            <td key={`tot-${yard.id}`} className="num">
                              {formatCurrency(s?.itemsSubTotal || 0)} + {formatCurrency(yard.mobilisation_cost_usd || 0)}
                              <br />
                              <strong style={{ fontSize: 12 }}>{formatCurrency(s?.grandTotal || 0)}{!s?.isComplete ? '*' : ''}</strong>
                            </td>
                          );
                        })}
                        <td></td>
                      </tr>
                      <tr style={{ background: '#f0fdf4' }}>
                        <td colSpan="3" style={{ fontWeight: 700 }}>vs. Client Budget ({formatCurrency(budget)})</td>
                        <td className="est-val">Gap: {formatCurrency(Math.abs(budget - totalEstimate))}</td>
                        {yards.map((yard) => {
                          const s = yardStatsById[yard.id];
                          const diff = budget - (s?.grandTotal || 0);
                          return (
                            <td key={`bud-${yard.id}`} style={{ textAlign: 'right', color: diff >= 0 ? '#15803d' : '#b91c1c', fontWeight: 700 }}>
                              {diff >= 0 ? '▼' : '▲'} {formatCurrency(Math.abs(diff))} {diff >= 0 ? 'under ✅' : 'OVER ❌'} {!s?.isComplete ? '*' : ''}
                            </td>
                          );
                        })}
                        <td></td>
                      </tr>
                    </tbody>
                  </table>
                </div>
                <div style={{ padding: '12px 20px', fontSize: '11.5px', color: '#94a3b8', borderTop: '1px solid #f1f5f9' }}>
                  * Totals with asterisk are incomplete because one or more item quotes are missing.
                </div>
              </div>
            )}

            {subTab === 's2-status' && (
              <div className="card">
                <div className="card-head">
                  <div className="card-title"><BarChart3 size={16} /> Quote Completion Status per Yard</div>
                </div>
                <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3,1fr)', gap: 16, padding: 18 }}>
                  {yards.map((yard) => {
                    const s = yardStatsById[yard.id];
                    const pct = Number(s?.completenessPct || 0);
                    const isComplete = s?.isComplete;
                    return (
                      <div key={`status-${yard.id}`} style={{ border: `2px solid ${isComplete ? '#86efac' : '#fde68a'}`, borderRadius: 12, padding: 16, background: isComplete ? '#f0fdf4' : '#fffbeb' }}>
                        <div style={{ fontSize: 14, fontWeight: 800, marginBottom: 4 }}>🏭 {yard.yard_name}</div>
                        <div style={{ fontSize: 11.5, color: '#64748b', marginBottom: 12 }}>{yard.quote_ref_no}</div>
                        <div style={{ height: 10, background: '#e2e8f0', borderRadius: 99, overflow: 'hidden', marginBottom: 6 }}>
                          <div style={{ width: `${pct}%`, height: '100%', background: isComplete ? '#22c55e' : '#f59e0b', borderRadius: 99 }}></div>
                        </div>
                        <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 12, fontWeight: 700 }}>
                          <span style={{ color: isComplete ? '#15803d' : '#b45309' }}>{s?.quotedCount || 0}/{dmoItems.length} items quoted</span>
                          <span style={{ color: isComplete ? '#15803d' : '#b45309' }}>{pct.toFixed(0)}%</span>
                        </div>
                        <div style={{ fontSize: 11.5, color: '#64748b', marginTop: 8 }}>
                          {!isComplete ? `⚠️ ${s?.missingCount || 0} item(s) missing · ` : ''}
                          Valid until: {toDateLabel(yard.quote_valid_until)}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            <div className="flex justify-between mt-4">
              <button className="btn btn-outline" onClick={() => goStep(1)}><ChevronLeft size={14} /> Back</button>
              <button className="btn btn-primary" onClick={() => goStep(3)}>Next: Comparison Matrix <ChevronRight size={14} /></button>
            </div>
          </div>
        )}

        {step === 3 && (
          <div id="sec3">
            <div className="budget-bar">
              <div className="flex items-center gap-2"><Target className="text-indigo-600" size={20} /><span className="font-extrabold text-[#0d1f3c]">Client Budget:</span></div>
              <div className="flex items-center gap-2"><span className="text-sm font-bold text-slate-400">USD</span><input type="number" className="bp-input" value={budget} onChange={(e) => setBudget(Number(e.target.value || 0))} /></div>
              <div className="flex-1 min-w-[200px]">
                <div className="flex justify-between text-[11px] font-bold text-slate-500 mb-1">
                  <span>Best Complete Quote: {formatCurrency(bestTotal)}</span>
                  <span style={{ color: status.color }}>{budgetPct.toFixed(1)}% of budget</span>
                </div>
                <div className="progress"><div className={`pfill ${status.className}`} style={{ width: `${Math.min(budgetPct, 100)}%` }}></div></div>
              </div>
              <div className="font-extrabold text-sm" style={{ color: status.color }}>{status.label}</div>
            </div>

            <div className="stat-grid">
              <div className="stat-card s-budget"><div className="stat-label">Client Budget</div><div className="stat-value">{formatCurrency(budget)}</div></div>
              <div className="stat-card s-est"><div className="stat-label">Internal Estimate</div><div className="stat-value">{formatCurrency(totalEstimate)}</div></div>
              <div className="stat-card s-low"><div className="stat-label">Best Total Quote</div><div className="stat-value">{formatCurrency(bestTotal)}</div></div>
              <div className="stat-card s-yards"><div className="stat-label">Budget Saving</div><div className="stat-value" style={{ color: budget - bestTotal >= 0 ? '#15803d' : '#b91c1c' }}>{formatCurrency(Math.abs(budget - bestTotal))}</div></div>
            </div>

            <div className="card">
              <div className="card-head">
                <div>
                  <div className="card-title"><Scale className="text-blue-600" size={18} /> Full Comparison — Estimate vs All Dockyard Quotations</div>
                  <div className="card-sub">All amounts in USD · Includes labour + materials · Mobilisation shown separately</div>
                </div>
                <div className="flex gap-2">
                  <button className="btn btn-outline" onClick={() => window.print()}><FileText size={14} /> Export PDF</button>
                  <button className="btn btn-outline" onClick={exportCsv}><FileSpreadsheet size={14} /> Export Excel</button>
                  <button className="btn btn-primary" onClick={() => goStep(4)}>Run Verdict <ChevronRight size={14} /></button>
                </div>
              </div>
              <div className="overflow-x-auto">
                <table className="text-xs">
                  <thead>
                    <tr>
                      <th>DMO Ref</th><th>Job Description</th><th>SFI</th><th>Priority</th><th className="right bg-amber-50 text-amber-800">Internal Estimate (A)</th>
                      {yards.map((yard, idx) => (
                        <React.Fragment key={`head-${yard.id}`}>
                          <th className="right" style={{ background: idx === 0 ? '#eff6ff' : idx === 1 ? '#fdf4ff' : '#fff1f2' }}>{yard.yard_name} Quote</th>
                          <th className="right" style={{ background: idx === 0 ? '#eff6ff' : idx === 1 ? '#fdf4ff' : '#fff1f2' }}>Variance</th>
                        </React.Fragment>
                      ))}
                      <th style={{ textAlign: 'center' }}>Best Yard per Item</th>
                    </tr>
                  </thead>
                  <tbody>
                    {dmoItems.map((item) => (
                      <tr key={`cmp-${item.id}`} style={!yards.every((y) => quoteByPair[quoteKey(item.id, y.id)]) ? { background: '#fffdf0' } : undefined}>
                        <td><strong>{item.id}</strong></td>
                        <td><strong>{item.title}</strong></td>
                        <td>{item.sfi}</td>
                        <td><span className={`pill ${item.priority === 'CRITICAL' ? 'pill-critical' : item.priority === 'ESSENTIAL' ? 'pill-essential' : 'pill-routine'}`}>{item.priority}</span></td>
                        <td className="est-val">{formatCurrency(item.total)}</td>
                        {yards.map((yard) => {
                          const q = getQuoteDisplay(item.id, yard.id);
                          if (!q) {
                            return (
                              <React.Fragment key={`cmpq-${item.id}-${yard.id}`}>
                                <td style={{ textAlign: 'center', verticalAlign: 'middle' }}><button className="add-q-btn" onClick={() => openQuoteModal(item.id, yard.id)}>+ Add Quote</button></td>
                                <td style={{ textAlign: 'right', color: '#94a3b8', fontSize: 11 }}>—</td>
                              </React.Fragment>
                            );
                          }
                          const over = q.varianceUsd > 0;
                          return (
                            <React.Fragment key={`cmpq-${item.id}-${yard.id}`}>
                              <td className={`qcell ${bestPerItem[item.id] === yard.id ? 'q-win' : ''}`}><div className="qa">{formatCurrency(q.total_quote_usd)}</div></td>
                              <td style={{ textAlign: 'right' }}><span style={{ color: over ? '#b91c1c' : '#15803d', fontWeight: 700, fontSize: 12 }}>{over ? '▲' : '▼'} {formatCurrency(Math.abs(q.varianceUsd))} ({formatPct(Math.abs(q.variancePct))})</span></td>
                            </React.Fragment>
                          );
                        })}
                        <td style={{ textAlign: 'center', fontWeight: 700, fontSize: 11.5, color: bestPerItem[item.id] ? '#15803d' : '#b45309' }}>
                          {bestPerItem[item.id] ? `${yards.find((y) => y.id === bestPerItem[item.id])?.yard_name} ★` : '⚠ Pending'}
                        </td>
                      </tr>
                    ))}
                    <tr className="total-row">
                      <td colSpan="4"><strong>Items Sub-Total</strong></td>
                      <td className="est-val">{formatCurrency(totalEstimate)}</td>
                      {yards.map((yard) => {
                        const s = yardStatsById[yard.id];
                        return (
                          <React.Fragment key={`st-${yard.id}`}>
                            <td className="num">{formatCurrency(s?.itemsSubTotal || 0)}{!s?.isComplete ? '*' : ''}</td>
                            <td className="num" style={{ color: (s?.itemsSubTotal || 0) <= totalEstimate ? '#15803d' : '#b91c1c', fontSize: 11 }}>
                              {(s?.itemsSubTotal || 0) <= totalEstimate ? '▼' : '▲'} {formatCurrency(Math.abs((s?.itemsSubTotal || 0) - totalEstimate))}
                            </td>
                          </React.Fragment>
                        );
                      })}
                      <td></td>
                    </tr>
                    <tr style={{ background: '#f8fafc' }}>
                      <td colSpan="4" style={{ color: '#64748b', fontSize: 12 }}>+ Mobilisation / Yard Charges</td>
                      <td className="est-val" style={{ color: '#94a3b8' }}>—</td>
                      {yards.map((yard) => (
                        <React.Fragment key={`mob-${yard.id}`}>
                          <td className="num" style={{ color: '#64748b' }}>{formatCurrency(yard.mobilisation_cost_usd)}</td>
                          <td></td>
                        </React.Fragment>
                      ))}
                      <td></td>
                    </tr>
                    <tr style={{ background: '#e8f5e9' }}>
                      <td colSpan="4"><strong style={{ fontSize: 14 }}>GRAND TOTAL (incl. mobilisation)</strong></td>
                      <td className="est-val" style={{ fontSize: 14 }}>{formatCurrency(totalEstimate)}</td>
                      {yards.map((yard) => {
                        const s = yardStatsById[yard.id];
                        const diff = (s?.grandTotal || 0) - totalEstimate;
                        return (
                          <React.Fragment key={`gt-${yard.id}`}>
                            <td className="num" style={{ fontSize: 15, color: bestComplete?.yardId === yard.id ? '#15803d' : '#1f2937', fontWeight: 900 }}>
                              {formatCurrency(s?.grandTotal || 0)}{!s?.isComplete ? '*' : ''}
                            </td>
                            <td className="num" style={{ color: diff <= 0 ? '#15803d' : '#b91c1c', fontWeight: 700 }}>
                              {diff <= 0 ? '▼' : '▲'} {formatCurrency(Math.abs(diff))}
                            </td>
                          </React.Fragment>
                        );
                      })}
                      <td></td>
                    </tr>
                    <tr style={{ background: '#f0fdf4' }}>
                      <td colSpan="4" style={{ fontWeight: 800 }}>vs. Client Budget ({formatCurrency(budget)})</td>
                      <td style={{ textAlign: 'right', color: '#b45309', fontWeight: 700 }}>Gap: {formatCurrency(Math.abs(budget - totalEstimate))}</td>
                      {yards.map((yard) => {
                        const s = yardStatsById[yard.id];
                        const diff = budget - (s?.grandTotal || 0);
                        return (
                          <React.Fragment key={`vb-${yard.id}`}>
                            <td style={{ textAlign: 'right', color: diff >= 0 ? '#15803d' : '#b91c1c', fontWeight: 800 }}>
                              {diff >= 0 ? '▼' : '▲'} {formatCurrency(Math.abs(diff))} {diff >= 0 ? '✅' : '❌'} {!s?.isComplete ? '*' : ''}
                            </td>
                            <td></td>
                          </React.Fragment>
                        );
                      })}
                      <td></td>
                    </tr>
                  </tbody>
                </table>
              </div>
              <div style={{ padding: '12px 20px', fontSize: '11.5px', color: '#94a3b8', borderTop: '1px solid #f1f5f9' }}>
                * Incomplete totals indicate one or more missing item quotations for that yard.
              </div>
            </div>

            <div className="flex justify-between mt-4">
              <button className="btn btn-outline" onClick={() => goStep(2)}><ChevronLeft size={14} /> Back</button>
              <button className="btn btn-primary" onClick={() => goStep(4)}>Next: Run Verdict & Approve <ChevronRight size={14} /></button>
            </div>
          </div>
        )}

        {step === 4 && (
          <div id="sec4">
            {quoteValidityWarning && (
              <div className="mb-4 rounded-lg border border-red-200 bg-red-50 px-4 py-2 text-sm font-semibold text-red-700">
                {quoteValidityWarning}
              </div>
            )}
            {!yardStats.some((s) => s.isComplete) && (
              <div className="mb-4 rounded-lg border border-amber-200 bg-amber-50 px-4 py-2 text-sm font-semibold text-amber-700">
                Only one or no complete quotation received. Additional complete quotes are recommended before approval.
              </div>
            )}

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              {verdictData.ranked.slice(0, 3).map((r, idx) => {
                const rankClass = idx === 0 ? 'w1' : idx === 1 ? 'w2' : 'w3';
                const medal = idx === 0 ? '🥇' : idx === 1 ? '🥈' : '🥉';
                return (
                  <div className={`vcard ${rankClass}`} key={`rank-${r.yardId}`}>
                    <div className="vcard-rank">{medal}</div>
                    <div className="vcard-name">{r.yard.yard_name}</div>
                    <div className="text-xs text-slate-500 mb-4">{r.yard.country} · {r.yard.drydock_days_offered} days drydock · Ref: {r.yard.quote_ref_no}</div>
                    <div className={`vcard-total ${idx === 0 ? 'g' : idx === 1 ? 'y' : 'r'}`}>{formatCurrency(r.stats.grandTotal)}{!r.stats.isComplete ? '*' : ''}</div>
                    <div className="text-[11px] text-slate-500 leading-relaxed">
                      Score: <strong>{r.score.toFixed(2)}/100</strong><br />
                      {r.stats.isComplete ? 'Complete quotation' : `${r.stats.missingCount} item(s) missing`}<br />
                      Valid until {toDateLabel(r.yard.quote_valid_until)}
                    </div>
                    {idx === 0 && r.stats.isComplete ? <div className="vtag vtag-w"><Star size={12} /> RECOMMENDED</div> : null}
                    {idx === 0 && !r.stats.isComplete ? <div className="vtag bg-amber-500 text-white"><AlertTriangle size={12} /> HIGHEST SCORE, INCOMPLETE</div> : null}
                  </div>
                );
              })}
            </div>

            <div className="bg-indigo-50 border-2 border-emerald-400 rounded-xl p-6 mb-4">
              <div className="flex items-center gap-2 mb-3">
                <Scale className="text-emerald-600" size={20} />
                <h3 className="font-extrabold text-indigo-900">Shore Staff Verdict — Recommendation for Owner Approval</h3>
              </div>
              <p className="text-sm text-indigo-950 leading-relaxed">{verdictText}</p>
              <div className="mt-4 grid md:grid-cols-3 gap-3 text-xs">
                {(verdictData.recommended ? Object.entries(verdictData.recommended.breakdown) : []).map(([k, v]) => (
                  <div key={k} className="rounded-md border border-indigo-100 bg-white px-3 py-2">
                    <div className="font-semibold text-slate-500 capitalize">{k.replace(/([A-Z])/g, ' $1')}</div>
                    <div className="font-black text-indigo-900">{Number(v).toFixed(2)}</div>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-3 mt-6">
                <button className="btn btn-green" onClick={openApproveModal}><CheckCircle2 size={16} /> Approve & Send to Owner</button>
                <button className="btn btn-outline"><Mail size={16} /> Email to Management</button>
                <button className="btn btn-red" onClick={openRejectModal}><X size={16} /> Reject All Quotes</button>
              </div>
            </div>

            <div className="flex justify-start mt-4">
              <button className="btn btn-outline" onClick={() => goStep(3)}><ChevronLeft size={14} /> Back to Comparison</button>
            </div>
          </div>
        )}
      </div>

      {activeModal && (
        <div className="fixed inset-0 bg-slate-900/60 backdrop-blur-sm z-[1000] flex justify-center items-start overflow-y-auto p-4 py-10">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl mb-10">
            <div className="p-6 border-b flex justify-between items-center sticky top-0 bg-white z-10">
              <div>
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 bg-indigo-50 text-indigo-600 rounded-xl flex items-center justify-center"><Building2 size={24} /></div>
                  <div>
                    <h2 className="text-xl font-extrabold text-slate-900">
                      {activeModal === 'addDmoItem' && 'Add DMO Item'}
                      {activeModal === 'addYard' && 'Register New Dockyard'}
                      {activeModal === 'editYard' && 'Edit Dockyard Details'}
                      {activeModal === 'addItemQuote' && 'Add / Edit Item Quotation'}
                      {activeModal === 'approve' && 'Approve & Send for Owner Authorization'}
                      {activeModal === 'reject' && 'Reject All Quotations'}
                    </h2>
                    <div className="text-xs text-slate-500 font-medium mt-1">
                      Shore Staff Portal — {vesselName} | <span className="text-indigo-600">Client: {clientName}</span>
                    </div>
                  </div>
                </div>
              </div>
              <button className="p-2 hover:bg-slate-100 rounded-lg transition-colors" onClick={closeM}><X size={20} /></button>
            </div>

            <div className="p-6">
              {activeModal === 'addDmoItem' && (
                <div className="space-y-4">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">DMO Ref No. <span className="req">*</span></label>
                      <input className="fi" placeholder="e.g. DMO-2026-001" value={dmoForm.id} onChange={(e) => setDmoForm((p) => ({ ...p, id: e.target.value }))} />
                      {dmoErrors.id && <div className="text-xs text-red-600 mt-1">{dmoErrors.id}</div>}
                    </div>
                    <div>
                      <label className="form-label">SFI Code <span className="req">*</span></label>
                      <input className="fi" placeholder="e.g. 511.3" value={dmoForm.sfi} onChange={(e) => setDmoForm((p) => ({ ...p, sfi: e.target.value }))} />
                      {dmoErrors.sfi && <div className="text-xs text-red-600 mt-1">{dmoErrors.sfi}</div>}
                    </div>
                  </div>
                  <div>
                    <label className="form-label">Job Title <span className="req">*</span></label>
                    <input className="fi" value={dmoForm.title} onChange={(e) => setDmoForm((p) => ({ ...p, title: e.target.value }))} />
                    {dmoErrors.title && <div className="text-xs text-red-600 mt-1">{dmoErrors.title}</div>}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <label className="form-label">Priority</label>
                      <select className="fs" value={dmoForm.priority} onChange={(e) => setDmoForm((p) => ({ ...p, priority: e.target.value }))}>
                        <option value="ROUTINE">ROUTINE</option>
                        <option value="ESSENTIAL">ESSENTIAL</option>
                        <option value="CRITICAL">CRITICAL</option>
                      </select>
                    </div>
                    <div>
                      <label className="form-label">Est. Labour USD <span className="req">*</span></label>
                      <input className="fi" type="number" value={dmoForm.estLabour} onChange={(e) => setDmoForm((p) => ({ ...p, estLabour: e.target.value }))} />
                      {dmoErrors.estLabour && <div className="text-xs text-red-600 mt-1">{dmoErrors.estLabour}</div>}
                    </div>
                    <div>
                      <label className="form-label">Est. Materials USD <span className="req">*</span></label>
                      <input className="fi" type="number" value={dmoForm.estMaterials} onChange={(e) => setDmoForm((p) => ({ ...p, estMaterials: e.target.value }))} />
                      {dmoErrors.estMaterials && <div className="text-xs text-red-600 mt-1">{dmoErrors.estMaterials}</div>}
                    </div>
                  </div>
                  <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">
                    Estimated Total: <strong>{formatCurrency(Number(dmoForm.estLabour || 0) + Number(dmoForm.estMaterials || 0))}</strong>
                  </div>
                  <div>
                    <label className="form-label">Scope / Notes <span className="req">*</span></label>
                    <textarea className="fta" value={dmoForm.notes} onChange={(e) => setDmoForm((p) => ({ ...p, notes: e.target.value }))}></textarea>
                    {dmoErrors.notes && <div className="text-xs text-red-600 mt-1">{dmoErrors.notes}</div>}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Submitted By <span className="req">*</span></label>
                      <input className="fi" value={dmoForm.submittedBy} onChange={(e) => setDmoForm((p) => ({ ...p, submittedBy: e.target.value }))} />
                      {dmoErrors.submittedBy && <div className="text-xs text-red-600 mt-1">{dmoErrors.submittedBy}</div>}
                    </div>
                    <div>
                      <label className="form-label">Date <span className="req">*</span></label>
                      <input className="fi" type="date" value={dmoForm.date} onChange={(e) => setDmoForm((p) => ({ ...p, date: e.target.value }))} />
                      {dmoErrors.date && <div className="text-xs text-red-600 mt-1">{dmoErrors.date}</div>}
                    </div>
                  </div>
                </div>
              )}

              {(activeModal === 'addYard' || activeModal === 'editYard') && (
                <div className="space-y-6">
                  <div>
                    <div className="sect-divider">Dockyard Details</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="form-label">Dockyard Name <span className="req">*</span></label>
                        <input className="fi" value={yardForm.yard_name} onChange={(e) => setYardForm((p) => ({ ...p, yard_name: e.target.value }))} />
                        {yardErrors.yard_name && <div className="text-xs text-red-600 mt-1">{yardErrors.yard_name}</div>}
                      </div>
                      <div>
                        <label className="form-label">Country <span className="req">*</span></label>
                        <input className="fi" value={yardForm.country} onChange={(e) => setYardForm((p) => ({ ...p, country: e.target.value }))} />
                        {yardErrors.country && <div className="text-xs text-red-600 mt-1">{yardErrors.country}</div>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div>
                        <label className="form-label">Location City / Port</label>
                        <input className="fi" value={yardForm.location_city} onChange={(e) => setYardForm((p) => ({ ...p, location_city: e.target.value }))} />
                      </div>
                      <div>
                        <label className="form-label">Contact Person <span className="req">*</span></label>
                        <input className="fi" value={yardForm.contact_person} onChange={(e) => setYardForm((p) => ({ ...p, contact_person: e.target.value }))} />
                        {yardErrors.contact_person && <div className="text-xs text-red-600 mt-1">{yardErrors.contact_person}</div>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div><label className="form-label">Designation</label><input className="fi" value={yardForm.contact_designation} onChange={(e) => setYardForm((p) => ({ ...p, contact_designation: e.target.value }))} /></div>
                      <div><label className="form-label">Department</label><input className="fi" value={yardForm.contact_department} onChange={(e) => setYardForm((p) => ({ ...p, contact_department: e.target.value }))} /></div>
                      <div><label className="form-label">Phone / WhatsApp <span className="req">*</span></label><input className="fi" value={yardForm.contact_phone} onChange={(e) => setYardForm((p) => ({ ...p, contact_phone: e.target.value }))} />{yardErrors.contact_phone && <div className="text-xs text-red-600 mt-1">{yardErrors.contact_phone}</div>}</div>
                    </div>
                    <div className="mt-4">
                      <label className="form-label">Email Address <span className="req">*</span></label>
                      <input className="fi" type="email" value={yardForm.contact_email} onChange={(e) => setYardForm((p) => ({ ...p, contact_email: e.target.value }))} />
                      {yardErrors.contact_email && <div className="text-xs text-red-600 mt-1">{yardErrors.contact_email}</div>}
                    </div>
                  </div>

                  <div>
                    <div className="sect-divider">Quotation Reference</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><label className="form-label">Quotation Ref No. <span className="req">*</span></label><input className="fi" value={yardForm.quote_ref_no} onChange={(e) => setYardForm((p) => ({ ...p, quote_ref_no: e.target.value }))} />{yardErrors.quote_ref_no && <div className="text-xs text-red-600 mt-1">{yardErrors.quote_ref_no}</div>}</div>
                      <div><label className="form-label">Quotation Date <span className="req">*</span></label><input className="fi" type="date" value={yardForm.quote_date} onChange={(e) => setYardForm((p) => ({ ...p, quote_date: e.target.value }))} />{yardErrors.quote_date && <div className="text-xs text-red-600 mt-1">{yardErrors.quote_date}</div>}</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
                      <div><label className="form-label">Valid Until <span className="req">*</span></label><input className="fi" type="date" value={yardForm.quote_valid_until} onChange={(e) => setYardForm((p) => ({ ...p, quote_valid_until: e.target.value }))} />{yardErrors.quote_valid_until && <div className="text-xs text-red-600 mt-1">{yardErrors.quote_valid_until}</div>}</div>
                      <div><label className="form-label">Currency <span className="req">*</span></label><select className="fs" value={yardForm.currency} onChange={(e) => setYardForm((p) => ({ ...p, currency: e.target.value, exchange_rate_to_usd: e.target.value === 'USD' ? 1 : p.exchange_rate_to_usd }))}>{currencyOptions.map((c) => <option key={c} value={c}>{c}</option>)}</select></div>
                      <div><label className="form-label">Exchange Rate to USD {yardForm.currency !== 'USD' ? <span className="req">*</span> : null}</label><input className="fi" type="number" step="0.000001" value={yardForm.exchange_rate_to_usd} onChange={(e) => setYardForm((p) => ({ ...p, exchange_rate_to_usd: e.target.value }))} disabled={yardForm.currency === 'USD'} />{yardErrors.exchange_rate_to_usd && <div className="text-xs text-red-600 mt-1">{yardErrors.exchange_rate_to_usd}</div>}</div>
                    </div>
                  </div>

                  <div>
                    <div className="sect-divider">Commercial Terms</div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div><label className="form-label">Payment Terms <span className="req">*</span></label><input className="fi" value={yardForm.payment_terms} onChange={(e) => setYardForm((p) => ({ ...p, payment_terms: e.target.value }))} />{yardErrors.payment_terms && <div className="text-xs text-red-600 mt-1">{yardErrors.payment_terms}</div>}</div>
                      <div><label className="form-label">Drydock Days <span className="req">*</span></label><input className="fi" type="number" value={yardForm.drydock_days_offered} onChange={(e) => setYardForm((p) => ({ ...p, drydock_days_offered: e.target.value }))} />{yardErrors.drydock_days_offered && <div className="text-xs text-red-600 mt-1">{yardErrors.drydock_days_offered}</div>}</div>
                    </div>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4">
                      <div><label className="form-label">Drydock Slot Offered</label><input className="fi" value={yardForm.drydock_slot_offered} onChange={(e) => setYardForm((p) => ({ ...p, drydock_slot_offered: e.target.value }))} /></div>
                      <div><label className="form-label">Mobilisation Cost USD <span className="req">*</span></label><input className="fi" type="number" value={yardForm.mobilisation_cost_usd} onChange={(e) => setYardForm((p) => ({ ...p, mobilisation_cost_usd: e.target.value }))} />{yardErrors.mobilisation_cost_usd && <div className="text-xs text-red-600 mt-1">{yardErrors.mobilisation_cost_usd}</div>}</div>
                    </div>
                  </div>
                </div>
              )}

              {activeModal === 'addItemQuote' && (
                <div className="space-y-6">
                  <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex gap-3">
                    <Info className="text-blue-600 shrink-0" size={18} />
                    <div className="text-xs text-blue-800 font-medium">System auto-calculates USD conversion and variance against vessel estimate.</div>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label className="form-label">Select DMO Item <span className="req">*</span></label>
                      <select className="fs" value={quoteForm.dmo_job_id} onChange={(e) => setQuoteForm((p) => ({ ...p, dmo_job_id: e.target.value }))}>
                        <option value="">Select DMO Item...</option>
                        {dmoItems.map((item) => <option key={item.id} value={item.id}>{item.id} — {item.title} ({formatCurrency(item.total)})</option>)}
                      </select>
                      {quoteErrors.dmo_job_id && <div className="text-xs text-red-600 mt-1">{quoteErrors.dmo_job_id}</div>}
                    </div>
                    <div>
                      <label className="form-label">Select Dockyard <span className="req">*</span></label>
                      <select className="fs" value={quoteForm.dmo_dockyard_id} onChange={(e) => setQuoteForm((p) => ({ ...p, dmo_dockyard_id: e.target.value }))}>
                        <option value="">Select Dockyard...</option>
                        {yards.map((yard) => <option key={yard.id} value={yard.id}>{yard.yard_name} ({yard.quote_ref_no})</option>)}
                      </select>
                      {quoteErrors.dmo_dockyard_id && <div className="text-xs text-red-600 mt-1">{quoteErrors.dmo_dockyard_id}</div>}
                    </div>
                  </div>

                  <div className="est-info-box">
                    <div className="est-info-label">Internal Estimate for this item</div>
                    <div className="est-info-value">{formatCurrency(selectedQuoteItem?.total || 0)} USD</div>
                    <div className="est-info-meta">Labour: {formatCurrency(selectedQuoteItem?.estLabour || 0)} | Materials: {formatCurrency(selectedQuoteItem?.estMaterials || 0)}</div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div><label className="form-label">Labour Cost (Original)</label><input className="fi" type="number" value={quoteForm.labour_cost_original} onChange={(e) => setQuoteForm((p) => ({ ...p, labour_cost_original: e.target.value }))} /></div>
                    <div><label className="form-label">Materials Cost (Original)</label><input className="fi" type="number" value={quoteForm.materials_cost_original} onChange={(e) => setQuoteForm((p) => ({ ...p, materials_cost_original: e.target.value }))} /></div>
                    <div><label className="form-label">Total Item Quote (Original) <span className="req">*</span></label><input className="fi" type="number" value={quoteForm.total_quote_original} onChange={(e) => setQuoteForm((p) => ({ ...p, total_quote_original: e.target.value }))} />{quoteErrors.total_quote_original && <div className="text-xs text-red-600 mt-1">{quoteErrors.total_quote_original}</div>}</div>
                  </div>

                  <div className="rounded-lg border border-slate-200 bg-slate-50 p-3 text-sm">
                    <div><strong>Converted USD:</strong> {formatCurrency(liveQuoteUsd)}</div>
                    <div style={{ color: liveQuoteVariance.usd <= 0 ? '#15803d' : '#b91c1c' }}>
                      <strong>Variance:</strong> {liveQuoteVariance.usd <= 0 ? '▼' : '▲'} {formatCurrency(Math.abs(liveQuoteVariance.usd))} ({formatPct(Math.abs(liveQuoteVariance.pct))})
                    </div>
                  </div>

                  <div>
                    <label className="form-label">Scope Included <span className="req">*</span></label>
                    <textarea className="fta" value={quoteForm.scope_included} onChange={(e) => setQuoteForm((p) => ({ ...p, scope_included: e.target.value }))}></textarea>
                    {quoteErrors.scope_included && <div className="text-xs text-red-600 mt-1">{quoteErrors.scope_included}</div>}
                  </div>
                  <div><label className="form-label">Scope Excluded</label><textarea className="fta" value={quoteForm.scope_excluded} onChange={(e) => setQuoteForm((p) => ({ ...p, scope_excluded: e.target.value }))}></textarea></div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div><label className="form-label">Line Item Ref</label><input className="fi" value={quoteForm.line_item_ref} onChange={(e) => setQuoteForm((p) => ({ ...p, line_item_ref: e.target.value }))} /></div>
                    <div><label className="form-label">Unit Rate</label><input className="fi" value={quoteForm.unit_rate} onChange={(e) => setQuoteForm((p) => ({ ...p, unit_rate: e.target.value }))} /></div>
                  </div>
                  <div><label className="form-label">Notes</label><input className="fi" value={quoteForm.notes} onChange={(e) => setQuoteForm((p) => ({ ...p, notes: e.target.value }))} /></div>
                </div>
              )}

              {activeModal === 'approve' && (
                <div className="space-y-4">
                  {approveErrors._general && <div className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">{approveErrors._general}</div>}
                  <div className="text-sm text-slate-700">
                    Recommended yard: <strong>{verdictData.recommended?.yard?.yard_name || '-'}</strong> · Total: <strong>{formatCurrency(verdictData.recommended?.stats?.grandTotal || 0)}</strong>
                  </div>
                  <div><label className="form-label">Approved By</label><select className="fs" value={approveForm.approved_by} onChange={(e) => setApproveForm((p) => ({ ...p, approved_by: e.target.value }))}><option>Fleet Manager - Capt. Anand Patel</option><option>DPA - Mr. Sanjay Mehta</option><option>MD / Owner Representative</option></select></div>
                  <div><label className="form-label">Owner Email (To) <span className="req">*</span></label><input className="fi" type="email" value={approveForm.owner_email} onChange={(e) => setApproveForm((p) => ({ ...p, owner_email: e.target.value }))} />{approveErrors.owner_email && <div className="text-xs text-red-600 mt-1">{approveErrors.owner_email}</div>}</div>
                  <div><label className="form-label">CC Emails</label><input className="fi" value={approveForm.owner_cc} onChange={(e) => setApproveForm((p) => ({ ...p, owner_cc: e.target.value }))} /></div>
                  <div><label className="form-label">Approval Cover Message <span className="req">*</span></label><textarea className="fta" value={approveForm.approval_notes} onChange={(e) => setApproveForm((p) => ({ ...p, approval_notes: e.target.value }))}></textarea>{approveErrors.approval_notes && <div className="text-xs text-red-600 mt-1">{approveErrors.approval_notes}</div>}</div>
                  <div className="rounded-lg border border-slate-200 p-3 text-sm">
                    <label className="flex items-center gap-2"><input type="checkbox" checked={approveForm.attachments_config.comparison_pdf} onChange={(e) => setApproveForm((p) => ({ ...p, attachments_config: { ...p.attachments_config, comparison_pdf: e.target.checked } }))} /> Full Comparison Matrix PDF</label>
                    <label className="flex items-center gap-2"><input type="checkbox" checked={approveForm.attachments_config.verdict_report} onChange={(e) => setApproveForm((p) => ({ ...p, attachments_config: { ...p.attachments_config, verdict_report: e.target.checked } }))} /> Scoring & Verdict Report</label>
                    <label className="flex items-center gap-2"><input type="checkbox" checked={approveForm.attachments_config.yard_quotes} onChange={(e) => setApproveForm((p) => ({ ...p, attachments_config: { ...p.attachments_config, yard_quotes: e.target.checked } }))} /> Individual Yard Quote Docs</label>
                    <label className="flex items-center gap-2"><input type="checkbox" checked={approveForm.attachments_config.dmo_items_list} onChange={(e) => setApproveForm((p) => ({ ...p, attachments_config: { ...p.attachments_config, dmo_items_list: e.target.checked } }))} /> DMO Items List</label>
                  </div>
                </div>
              )}

              {activeModal === 'reject' && (
                <div className="space-y-4">
                  <div className="rounded-lg border border-amber-200 bg-amber-50 px-3 py-2 text-sm text-amber-700">
                    Rejecting will notify selected yards and prepare revised RFQ workflow.
                  </div>
                  <div><label className="form-label">Reason for Rejection</label><select className="fs" value={rejectForm.rejected_reason} onChange={(e) => setRejectForm((p) => ({ ...p, rejected_reason: e.target.value }))}><option>All quotes exceed budget</option><option>Not competitive</option><option>Scope misalignment</option><option>Client changed scope</option><option>Other</option></select></div>
                  <div><label className="form-label">Detailed Rejection Notes <span className="req">*</span></label><textarea className="fta" value={rejectForm.rejected_notes} onChange={(e) => setRejectForm((p) => ({ ...p, rejected_notes: e.target.value }))}></textarea>{rejectErrors.rejected_notes && <div className="text-xs text-red-600 mt-1">{rejectErrors.rejected_notes}</div>}</div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div><label className="form-label">New Quotation Deadline <span className="req">*</span></label><input className="fi" type="date" value={rejectForm.revised_rfq_deadline} onChange={(e) => setRejectForm((p) => ({ ...p, revised_rfq_deadline: e.target.value }))} />{rejectErrors.revised_rfq_deadline && <div className="text-xs text-red-600 mt-1">{rejectErrors.revised_rfq_deadline}</div>}</div>
                    <div><label className="form-label">Revised Budget Target</label><input className="fi" type="number" value={rejectForm.revised_budget_target_usd} onChange={(e) => setRejectForm((p) => ({ ...p, revised_budget_target_usd: e.target.value }))} /></div>
                  </div>
                </div>
              )}
            </div>

            <div className="p-6 border-t flex justify-end gap-3 sticky bottom-0 bg-white shadow-[0_-4px_10px_rgba(0,0,0,0.03)] z-10">
              <button className="btn btn-outline" onClick={closeM}>Cancel</button>
              {activeModal === 'addDmoItem' && <button className="btn btn-primary" onClick={saveDmoItem}>Add DMO Item</button>}
              {(activeModal === 'addYard' || activeModal === 'editYard') && <button className="btn btn-primary" onClick={saveYard}>{activeModal === 'addYard' ? 'Register Dockyard' : 'Update Dockyard'}</button>}
              {activeModal === 'addItemQuote' && <button className="btn btn-primary" onClick={saveQuote}><FileText size={16} /> Save Quote</button>}
              {activeModal === 'approve' && <button className="btn btn-green" onClick={handleApprove}>Confirm Approval & Send</button>}
              {activeModal === 'reject' && <button className="btn btn-red" onClick={handleReject}>Reject & Send Revised RFQ</button>}
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default DmoComparison;
