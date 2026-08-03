import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import {
  MEDICAL_EQUIPMENT,
  MEDICAL_DRUGS,
  MEDICAL_CONSUMABLES,
  CONSUMABLE_CATEGORY_ORDER
} from '../../data';
import TechDexModal, { ModalHeader } from '../shared';

const TABS = [
  { id: 'equipment', label: 'Equipment', icon: 'fa-stethoscope' },
  { id: 'drugs', label: 'Drug Inventory', icon: 'fa-capsules' },
  { id: 'consumables', label: 'Consumables', icon: 'fa-box' }
];

const PAGE_SIZE_OPTIONS = [5, 10, 15, 25];
const DEFAULT_PAGE_SIZE = 5;

function stockStatus(stock, min) {
  if (stock <= 0) return { cls: 'med-badge-out', label: 'Out' };
  if (stock < min) return { cls: 'med-badge-low', label: 'Low' };
  return { cls: 'med-badge-ok', label: 'OK' };
}

function equipStatus(status) {
  if (status === 'overdue') return { cls: 'med-badge-out', label: 'Overdue' };
  if (status === 'due' || status === 'low') {
    return { cls: 'med-badge-low', label: status === 'low' ? 'Low' : 'Due' };
  }
  return { cls: 'med-badge-ok', label: 'OK' };
}

function emptyEquipForm() {
  return {
    name: '',
    location: '',
    sfi: '',
    serial: '',
    manufacturer: '',
    model: '',
    intervalDays: '30',
    assigned: '',
    checklist: '',
    notes: ''
  };
}

function todayIso() {
  const today = new Date();
  const y = today.getFullYear();
  const m = String(today.getMonth() + 1).padStart(2, '0');
  const day = String(today.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function addDays(isoDate, days) {
  const d = new Date(`${isoDate}T00:00:00`);
  if (Number.isNaN(d.getTime())) return isoDate;
  d.setDate(d.getDate() + days);
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function groupConsumables(items) {
  const map = {};
  items.forEach((item) => {
    if (!map[item.category]) map[item.category] = [];
    map[item.category].push(item);
  });
  return CONSUMABLE_CATEGORY_ORDER.filter((c) => map[c]?.length).map((category) => ({
    category,
    items: map[category]
  }));
}

function usePager(items, resetKey, defaultSize = DEFAULT_PAGE_SIZE) {
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(defaultSize);

  useEffect(() => {
    setPage(1);
  }, [resetKey, items.length, pageSize]);

  const total = items.length;
  const totalPages = Math.max(1, Math.ceil(total / pageSize) || 1);
  const safePage = Math.min(page, totalPages);
  const start = total === 0 ? 0 : (safePage - 1) * pageSize;
  const end = Math.min(start + pageSize, total);
  const pageItems = useMemo(() => items.slice(start, end), [items, start, end]);

  return {
    page: safePage,
    pageSize,
    setPage,
    setPageSize,
    total,
    totalPages,
    start,
    end,
    pageItems
  };
}

function MedStat({ tone, title, value, sub, subTone }) {
  return (
    <div className={`med-stat med-stat-${tone}`}>
      <div className="med-stat-label">{title}</div>
      <div className="med-stat-value">{value}</div>
      <div className={`med-stat-sub${subTone ? ` ${subTone}` : ''}`}>{sub}</div>
    </div>
  );
}

function MedPager({
  page,
  pageSize,
  total,
  totalPages,
  start,
  end,
  onPage,
  onPageSize,
  unit = 'items',
  sizeOptions = PAGE_SIZE_OPTIONS,
  compact = false
}) {
  if (total === 0) return null;

  return (
    <div className={`med-pager${compact ? ' compact' : ''}`}>
      <div className="med-pager-info">
        Showing <strong>{start + 1}</strong>–<strong>{end}</strong> of <strong>{total}</strong> {unit}
      </div>
      <div className="med-pager-controls">
        <label className="med-pager-size">
          <span className="sr-only">Rows per page</span>
          <select
            value={pageSize}
            onChange={(e) => onPageSize(Number(e.target.value))}
            aria-label="Rows per page"
          >
            {sizeOptions.map((n) => (
              <option key={n} value={n}>
                {n} / page
              </option>
            ))}
          </select>
        </label>
        <button
          type="button"
          className="med-pager-btn"
          disabled={page <= 1}
          onClick={() => onPage(1)}
          aria-label="First page"
        >
          <i className="fa-solid fa-angles-left" aria-hidden />
        </button>
        <button
          type="button"
          className="med-pager-btn"
          disabled={page <= 1}
          onClick={() => onPage(page - 1)}
          aria-label="Previous page"
        >
          <i className="fa-solid fa-chevron-left" aria-hidden />
        </button>
        <span className="med-pager-page">
          Page <strong>{page}</strong> / {totalPages}
        </span>
        <button
          type="button"
          className="med-pager-btn"
          disabled={page >= totalPages}
          onClick={() => onPage(page + 1)}
          aria-label="Next page"
        >
          <i className="fa-solid fa-chevron-right" aria-hidden />
        </button>
        <button
          type="button"
          className="med-pager-btn"
          disabled={page >= totalPages}
          onClick={() => onPage(totalPages)}
          aria-label="Last page"
        >
          <i className="fa-solid fa-angles-right" aria-hidden />
        </button>
      </div>
    </div>
  );
}

/** One category = one independent section/card (never nested with other categories). */
function ConsumableCategoryTable({ category, items, onAdjust }) {
  const pager = usePager(items, category, DEFAULT_PAGE_SIZE);

  return (
    <section className="med-panel med-cat-panel">
      <div className="med-panel-head">
        <h2>
          <i className="fa-solid fa-tags" aria-hidden />
          {category}
        </h2>
        <span className="med-cat-count">{items.length} items</span>
      </div>
      <div className="med-table-wrap">
        <table className="med-table">
          <thead>
            <tr>
              <th>Item</th>
              <th className="c">Stock</th>
              <th className="c">Min</th>
              <th className="c">Unit</th>
              <th className="c">Expiry</th>
              <th className="c">Status</th>
              <th className="r" aria-label="Actions" />
            </tr>
          </thead>
          <tbody>
            {pager.pageItems.map((item) => {
              const st = stockStatus(item.stock, item.min);
              return (
                <tr key={item.id}>
                  <td>
                    <span className="med-name">{item.name}</span>{' '}
                    <span className="med-code inline">{item.id}</span>
                  </td>
                  <td className="c">{item.stock}</td>
                  <td className="c">{item.min}</td>
                  <td className="c">{item.unit}</td>
                  <td className="c">{item.expiry}</td>
                  <td className="c">
                    <span className={`med-badge ${st.cls}`}>{st.label}</span>
                  </td>
                  <td className="r">
                    <button
                      type="button"
                      className="med-icon-btn"
                      title="Adjust stock"
                      onClick={() => onAdjust(item)}
                    >
                      <i className="fa-solid fa-arrows-rotate" aria-hidden />
                    </button>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <MedPager
        page={pager.page}
        pageSize={pager.pageSize}
        total={pager.total}
        totalPages={pager.totalPages}
        start={pager.start}
        end={pager.end}
        onPage={pager.setPage}
        onPageSize={pager.setPageSize}
        unit="items"
      />
    </section>
  );
}

export default function MedicalView() {
  const [tab, setTab] = useState('equipment');
  const [equipment, setEquipment] = useState(() => MEDICAL_EQUIPMENT.map((e) => ({ ...e })));
  const [drugs, setDrugs] = useState(() => MEDICAL_DRUGS.map((d) => ({ ...d })));
  const [consumables, setConsumables] = useState(() => MEDICAL_CONSUMABLES.map((c) => ({ ...c })));

  const [stockModal, setStockModal] = useState(null);
  const [restockQty, setRestockQty] = useState('');
  const [drugPanel, setDrugPanel] = useState(null); // 'receive' | 'issue' | null
  const [receiveForm, setReceiveForm] = useState({
    name: '',
    batch: '',
    qty: '',
    expiry: ''
  });
  const [issueForm, setIssueForm] = useState({
    drugId: '',
    qty: '',
    reason: 'Issued to medical officer',
    authorisedBy: ''
  });
  const [addItemOpen, setAddItemOpen] = useState(false);
  const [addEquipOpen, setAddEquipOpen] = useState(false);
  const [newEquip, setNewEquip] = useState(emptyEquipForm);
  const [inspectEquip, setInspectEquip] = useState(null);
  const [inspectChecks, setInspectChecks] = useState([]);
  const [inspectedBy, setInspectedBy] = useState('');
  const [inspectNotes, setInspectNotes] = useState('');
  const [newItem, setNewItem] = useState({
    name: '',
    category: '',
    stock: '',
    min: '',
    unit: '',
    expiry: ''
  });

  const consGroups = useMemo(() => groupConsumables(consumables), [consumables]);
  const equipPager = usePager(equipment, tab);
  const drugPager = usePager(drugs, tab);

  const attentionCount = equipment.filter((e) => e.status !== 'ok').length;
  const drugStockOk = drugs.every((d) => d.received - d.issued > 0);
  const consumableLow = consumables.filter((c) => c.stock < c.min).length;

  const openInspect = (item) => {
    const checks = (item.checks || []).map((label) => ({ label, checked: true }));
    setInspectChecks(checks);
    setInspectedBy(item.assigned || '');
    setInspectNotes('');
    setInspectEquip(item);
  };

  const closeInspect = () => {
    setInspectEquip(null);
    setInspectChecks([]);
    setInspectNotes('');
  };

  const toggleCheck = (idx) => {
    setInspectChecks((prev) =>
      prev.map((c, i) => (i === idx ? { ...c, checked: !c.checked } : c))
    );
  };

  const completeInspection = () => {
    if (!inspectedBy.trim()) {
      toast.error('Inspected by is required');
      return;
    }
    const unchecked = inspectChecks.filter((c) => !c.checked);
    if (unchecked.length) {
      toast.error('Complete all checklist items before closing');
      return;
    }
    const interval = Number(inspectEquip.intervalDays) || 90;
    setEquipment((prev) =>
      prev.map((e) => {
        if (e.id !== inspectEquip.id) return e;
        return {
          ...e,
          status: 'ok',
          assigned: inspectedBy.trim(),
          nextInsp: addDays(todayIso(), interval),
          lastNotes: inspectNotes.trim()
        };
      })
    );
    toast.success(`Inspection completed · ${inspectEquip.name}`);
    closeInspect();
  };

  const openAddEquip = () => {
    setNewEquip(emptyEquipForm());
    setAddEquipOpen(true);
  };

  const closeAddEquip = () => {
    setAddEquipOpen(false);
    setNewEquip(emptyEquipForm());
  };

  const saveNewEquip = () => {
    if (!newEquip.name.trim()) {
      toast.error('Equipment name is required');
      return;
    }
    if (!newEquip.location.trim()) {
      toast.error('Location is required');
      return;
    }
    const interval = Number(newEquip.intervalDays);
    if (!Number.isFinite(interval) || interval <= 0) {
      toast.error('Enter a valid inspection interval (days)');
      return;
    }
    if (!newEquip.assigned.trim()) {
      toast.error('Assigned to is required');
      return;
    }
    const checks = newEquip.checklist
      .split('\n')
      .map((line) => line.trim())
      .filter(Boolean);
    if (!checks.length) {
      toast.error('Add at least one checklist item');
      return;
    }
    const nextNum = equipment.length + 1;
    const id = `ME-${String(nextNum).padStart(3, '0')}`;
    const modelParts = [newEquip.manufacturer.trim(), newEquip.model.trim()].filter(Boolean);
    setEquipment((prev) => [
      ...prev,
      {
        id,
        name: newEquip.name.trim(),
        model: modelParts.join(' ') || newEquip.model.trim() || '—',
        serial: newEquip.serial.trim() || '—',
        location: newEquip.location.trim(),
        sfi: newEquip.sfi.trim(),
        nextInsp: addDays(todayIso(), interval),
        assigned: newEquip.assigned.trim(),
        status: 'ok',
        checks,
        notes: newEquip.notes.trim(),
        intervalDays: interval
      }
    ]);
    toast.success(`Added ${newEquip.name.trim()}`);
    closeAddEquip();
  };

  const openAdjustStock = (item) => {
    setRestockQty('');
    setStockModal(item);
  };

  const saveRestock = () => {
    const qty = Number(restockQty);
    if (!Number.isFinite(qty) || qty <= 0) {
      toast.error('Enter quantity to add');
      return;
    }
    setConsumables((prev) =>
      prev.map((c) => {
        if (c.id !== stockModal.id) return c;
        return { ...c, stock: c.stock + qty };
      })
    );
    toast.success(`Restocked ${qty} · ${stockModal.name}`);
    setStockModal(null);
    setRestockQty('');
  };

  const openReceivePanel = () => {
    setReceiveForm({ name: '', batch: '', qty: '', expiry: '' });
    setIssueForm({
      drugId: '',
      qty: '',
      reason: 'Issued to medical officer',
      authorisedBy: ''
    });
    setDrugPanel('receive');
  };

  const openIssuePanel = () => {
    setReceiveForm({ name: '', batch: '', qty: '', expiry: '' });
    setIssueForm({
      drugId: '',
      qty: '',
      reason: 'Issued to medical officer',
      authorisedBy: ''
    });
    setDrugPanel('issue');
  };

  const closeDrugPanel = () => setDrugPanel(null);

  const saveReceiveStock = () => {
    if (!receiveForm.name.trim()) {
      toast.error('Drug name is required');
      return;
    }
    if (!receiveForm.batch.trim()) {
      toast.error('Batch number is required');
      return;
    }
    const qty = Number(receiveForm.qty);
    if (!Number.isFinite(qty) || qty <= 0) {
      toast.error('Enter quantity received');
      return;
    }
    if (!receiveForm.expiry) {
      toast.error('Expiry date is required');
      return;
    }
    const existing = drugs.find(
      (d) => d.name.toLowerCase() === receiveForm.name.trim().toLowerCase()
    );
    if (existing) {
      setDrugs((prev) =>
        prev.map((d) =>
          d.id === existing.id
            ? {
                ...d,
                received: d.received + qty,
                batch: receiveForm.batch.trim(),
                expiry: receiveForm.expiry
              }
            : d
        )
      );
    } else {
      const id = `DL-${String(drugs.length + 1).padStart(3, '0')}`;
      setDrugs((prev) => [
        ...prev,
        {
          id,
          name: receiveForm.name.trim(),
          batch: receiveForm.batch.trim(),
          received: qty,
          issued: 0,
          expiry: receiveForm.expiry,
          status: 'ok'
        }
      ]);
    }
    toast.success(`Received ${qty} · ${receiveForm.name.trim()}`);
    closeDrugPanel();
  };

  const saveIssueStock = () => {
    if (!issueForm.drugId) {
      toast.error('Select a drug');
      return;
    }
    const qty = Number(issueForm.qty);
    if (!Number.isFinite(qty) || qty <= 0) {
      toast.error('Enter quantity');
      return;
    }
    const drug = drugs.find((d) => d.id === issueForm.drugId);
    if (!drug) return;
    const balance = drug.received - drug.issued;
    if (qty > balance) {
      toast.error('Issue quantity exceeds balance');
      return;
    }
    setDrugs((prev) =>
      prev.map((d) => (d.id === drug.id ? { ...d, issued: d.issued + qty } : d))
    );
    toast.success(`Issued ${qty} · ${drug.name}`);
    closeDrugPanel();
  };

  const openAddItem = () => {
    setNewItem({ name: '', category: '', stock: '', min: '', unit: '', expiry: '' });
    setAddItemOpen(true);
  };

  const saveNewItem = () => {
    if (!newItem.category) {
      toast.error('Select category');
      return;
    }
    if (!newItem.name.trim()) {
      toast.error('Item name is required');
      return;
    }
    const stock = Number(newItem.stock);
    const min = Number(newItem.min);
    if (!Number.isFinite(stock) || stock < 0) {
      toast.error('Enter stock quantity');
      return;
    }
    if (!Number.isFinite(min) || min < 0) {
      toast.error('Enter min stock level');
      return;
    }
    const id = `MC-${String(consumables.length + 1).padStart(3, '0')}`;
    setConsumables((prev) => [
      ...prev,
      {
        id,
        name: newItem.name.trim(),
        category: newItem.category,
        stock,
        min,
        unit: newItem.unit.trim() || 'pcs',
        expiry: newItem.expiry || '—',
        status: 'ok'
      }
    ]);
    toast.success(`Added ${newItem.name.trim()}`);
    setAddItemOpen(false);
  };

  return (
    <div className="med-page">
      <header className="med-header">
        <div className="med-header-row">
          <span className="med-cross" aria-hidden>
            <i className="fa-solid fa-plus" />
          </span>
          <h1 className="med-title">Medical &amp; Hospitality</h1>
        </div>
        <p className="med-subtitle">
          Equipment inspections · drug inventory · consumables · galley &amp; accommodation compliance
        </p>
      </header>

      <div className="med-stats">
        <MedStat
          tone="red"
          title="Medical Equipment"
          value={`${equipment.length} items`}
          sub={attentionCount ? `${attentionCount} need attention` : 'All OK'}
          subTone={attentionCount ? 'warn' : ''}
        />
        <MedStat
          tone="purple"
          title="Drug Inventory"
          value={`${drugs.length} drugs`}
          sub={drugStockOk ? 'Stock OK' : 'Check balances'}
        />
        <MedStat
          tone="blue"
          title="Consumables"
          value={`${consumables.length} lines`}
          sub={consumableLow ? `${consumableLow} below min` : 'All stocked'}
        />
      </div>

      <nav className="med-tabs" aria-label="Medical sections">
        {TABS.map((t) => (
          <button
            key={t.id}
            type="button"
            className={`med-tab${tab === t.id ? ' on' : ''}`}
            onClick={() => setTab(t.id)}
          >
            <i className={`fa-solid ${t.icon}`} aria-hidden />
            {t.label}
          </button>
        ))}
      </nav>

      {tab === 'equipment' ? (
        <section className="med-panel">
          <div className="med-panel-head">
            <h2>
              <i className="fa-solid fa-heart-pulse" style={{ color: 'var(--rd)' }} aria-hidden />
              Medical Equipment Register
            </h2>
            <div className="med-actions">
              <button type="button" className="med-btn med-btn-navy" onClick={openAddEquip}>
                + Add Equipment
              </button>
            </div>
          </div>
          <div className="med-table-wrap">
            <table className="med-table med-equip-table">
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Equipment</th>
                  <th>Location</th>
                  <th className="c">Next Insp.</th>
                  <th className="c">Assigned</th>
                  <th className="c">Status</th>
                  <th className="r" aria-label="Actions" />
                </tr>
              </thead>
              <tbody>
                {equipPager.pageItems.map((e) => {
                  const st = equipStatus(e.status);
                  return (
                    <tr key={e.id}>
                      <td>
                        <span className="uid">{e.id}</span>
                      </td>
                      <td>
                        <div className="med-name">{e.name}</div>
                        <div className="med-note">
                          {e.model}
                          {e.serial ? ` · S/N ${e.serial}` : ''}
                        </div>
                      </td>
                      <td className="med-muted">{e.location}</td>
                      <td className="c">{e.nextInsp}</td>
                      <td className="c">
                        <span className="med-assigned">{e.assigned}</span>
                      </td>
                      <td className="c">
                        <span className={`med-badge ${st.cls}`}>{st.label}</span>
                      </td>
                      <td className="r">
                        <button
                          type="button"
                          className="med-inspect-btn"
                          onClick={() => openInspect(e)}
                        >
                          <i className="fa-solid fa-clipboard-list" aria-hidden />
                          Inspect
                        </button>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <MedPager
            page={equipPager.page}
            pageSize={equipPager.pageSize}
            total={equipPager.total}
            totalPages={equipPager.totalPages}
            start={equipPager.start}
            end={equipPager.end}
            onPage={equipPager.setPage}
            onPageSize={equipPager.setPageSize}
          />
        </section>
      ) : null}

      {tab === 'drugs' ? (
        <section className="med-panel">
          <div className="med-panel-head">
            <h2>
              <i className="fa-solid fa-capsules med-ico-purple" aria-hidden />
              Drug Inventory
            </h2>
            <div className="med-actions">
              <button type="button" className="med-btn med-btn-purple" onClick={openReceivePanel}>
                + Receive Stock
              </button>
              <button type="button" className="med-btn med-btn-amber" onClick={openIssuePanel}>
                → Issue / Adjust
              </button>
            </div>
          </div>

          <div className="med-table-wrap">
            <table className="med-table">
              <thead>
                <tr>
                  <th>Drug</th>
                  <th>Batch</th>
                  <th className="c">Received</th>
                  <th className="c">Issued</th>
                  <th className="c">Balance</th>
                  <th className="c">Expiry</th>
                  <th className="c">Status</th>
                </tr>
              </thead>
              <tbody>
                {drugPager.pageItems.map((d) => {
                  const balance = d.received - d.issued;
                  const st =
                    balance <= 0
                      ? { cls: 'med-badge-out', label: 'Out' }
                      : { cls: 'med-badge-ok', label: 'OK' };
                  return (
                    <tr key={d.id}>
                      <td>
                        <div className="med-name">{d.name}</div>
                        <div className="med-code">{d.id}</div>
                      </td>
                      <td>{d.batch}</td>
                      <td className="c">{d.received}</td>
                      <td className="c med-issued">{d.issued}</td>
                      <td className="c">
                        <strong>{balance}</strong>
                      </td>
                      <td className="c">{d.expiry}</td>
                      <td className="c">
                        <span className={`med-badge ${st.cls}`}>{st.label}</span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
          <MedPager
            page={drugPager.page}
            pageSize={drugPager.pageSize}
            total={drugPager.total}
            totalPages={drugPager.totalPages}
            start={drugPager.start}
            end={drugPager.end}
            onPage={drugPager.setPage}
            onPageSize={drugPager.setPageSize}
          />
        </section>
      ) : null}

      {tab === 'consumables' ? (
        <div className="med-cat-stack">
          <div className="med-toolbar">
            <h2>
              <i className="fa-solid fa-briefcase-medical med-ico-blue" aria-hidden />
              Medical Consumables &amp; Supplies
            </h2>
            <button type="button" className="med-btn med-btn-navy" onClick={openAddItem}>
              + Add Item
            </button>
          </div>
          {consGroups.map((group) => (
            <ConsumableCategoryTable
              key={group.category}
              category={group.category}
              items={group.items}
              onAdjust={openAdjustStock}
            />
          ))}
        </div>
      ) : null}

      <TechDexModal open={drugPanel === 'receive'} onClose={closeDrugPanel} maxWidth={640}>
        <ModalHeader icon="fa-plus" title="Receive New Drug Stock" onClose={closeDrugPanel} />
        <div className="modal-b med-modal-body">
          <div className="med-form-grid">
            <div className="med-form-group">
              <label>
                Drug name <span className="req">*</span>
              </label>
              <input
                type="text"
                value={receiveForm.name}
                onChange={(e) => setReceiveForm((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Paracetamol 500mg"
              />
            </div>
            <div className="med-form-group">
              <label>
                Batch number <span className="req">*</span>
              </label>
              <input
                type="text"
                value={receiveForm.batch}
                onChange={(e) => setReceiveForm((f) => ({ ...f, batch: e.target.value }))}
                placeholder="e.g. PCM-2026-B1"
              />
            </div>
            <div className="med-form-group">
              <label>
                Quantity received <span className="req">*</span>
              </label>
              <input
                type="number"
                min="1"
                value={receiveForm.qty}
                onChange={(e) => setReceiveForm((f) => ({ ...f, qty: e.target.value }))}
                placeholder="e.g. 200"
              />
            </div>
            <div className="med-form-group">
              <label>
                Expiry date <span className="req">*</span>
              </label>
              <input
                type="date"
                value={receiveForm.expiry}
                onChange={(e) => setReceiveForm((f) => ({ ...f, expiry: e.target.value }))}
              />
            </div>
          </div>
          <div className="med-form-actions">
            <button type="button" className="med-btn med-btn-purple" onClick={saveReceiveStock}>
              <i className="fa-solid fa-check" aria-hidden /> Receive Stock
            </button>
            <button type="button" className="med-btn-outline" onClick={closeDrugPanel}>
              Cancel
            </button>
          </div>
        </div>
      </TechDexModal>

      <TechDexModal open={drugPanel === 'issue'} onClose={closeDrugPanel} maxWidth={640}>
        <ModalHeader icon="fa-arrow-right-to-bracket" title="Issue / Adjust Stock" onClose={closeDrugPanel} />
        <div className="modal-b med-modal-body">
          <div className="med-form-grid">
            <div className="med-form-group">
              <label>
                Select drug <span className="req">*</span>
              </label>
              <select
                value={issueForm.drugId}
                onChange={(e) => setIssueForm((f) => ({ ...f, drugId: e.target.value }))}
              >
                <option value="">— Select —</option>
                {drugs.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.id})
                  </option>
                ))}
              </select>
            </div>
            <div className="med-form-group">
              <label>
                Quantity <span className="req">*</span>
              </label>
              <input
                type="number"
                min="1"
                value={issueForm.qty}
                onChange={(e) => setIssueForm((f) => ({ ...f, qty: e.target.value }))}
                placeholder="e.g. 10"
              />
            </div>
            <div className="med-form-group">
              <label>Reason</label>
              <select
                value={issueForm.reason}
                onChange={(e) => setIssueForm((f) => ({ ...f, reason: e.target.value }))}
              >
                <option>Issued to medical officer</option>
                <option>Crew treatment</option>
                <option>Stock adjustment / write-off</option>
                <option>Expired disposal</option>
                <option>Transfer to other vessel</option>
              </select>
            </div>
            <div className="med-form-group">
              <label>Authorised by</label>
              <input
                type="text"
                value={issueForm.authorisedBy}
                onChange={(e) => setIssueForm((f) => ({ ...f, authorisedBy: e.target.value }))}
                placeholder="e.g. Master"
              />
            </div>
          </div>
          <div className="med-form-actions">
            <button type="button" className="med-btn med-btn-amber" onClick={saveIssueStock}>
              <i className="fa-solid fa-check" aria-hidden /> Confirm
            </button>
            <button type="button" className="med-btn-outline" onClick={closeDrugPanel}>
              Cancel
            </button>
          </div>
        </div>
      </TechDexModal>

      <TechDexModal open={addItemOpen} onClose={() => setAddItemOpen(false)} maxWidth={640}>
        <ModalHeader icon="fa-plus" title="Add Consumable Item" onClose={() => setAddItemOpen(false)} />
        <div className="modal-b med-modal-body">
          <div className="med-form-grid">
            <div className="med-form-group">
              <label>
                Category <span className="req">*</span>
              </label>
              <select
                value={newItem.category}
                onChange={(e) => setNewItem((n) => ({ ...n, category: e.target.value }))}
              >
                <option value="">— Select —</option>
                {CONSUMABLE_CATEGORY_ORDER.map((c) => (
                  <option key={c} value={c}>
                    {c}
                  </option>
                ))}
              </select>
            </div>
            <div className="med-form-group">
              <label>
                Item name <span className="req">*</span>
              </label>
              <input
                type="text"
                value={newItem.name}
                onChange={(e) => setNewItem((n) => ({ ...n, name: e.target.value }))}
                placeholder="e.g. Sterile gauze pads"
              />
            </div>
            <div className="med-form-group">
              <label>
                Stock quantity <span className="req">*</span>
              </label>
              <input
                type="number"
                min="0"
                value={newItem.stock}
                onChange={(e) => setNewItem((n) => ({ ...n, stock: e.target.value }))}
                placeholder="e.g. 100"
              />
            </div>
            <div className="med-form-group">
              <label>
                Min stock level <span className="req">*</span>
              </label>
              <input
                type="number"
                min="0"
                value={newItem.min}
                onChange={(e) => setNewItem((n) => ({ ...n, min: e.target.value }))}
                placeholder="e.g. 30"
              />
            </div>
            <div className="med-form-group">
              <label>Unit</label>
              <input
                type="text"
                value={newItem.unit}
                onChange={(e) => setNewItem((n) => ({ ...n, unit: e.target.value }))}
                placeholder="e.g. pcs, boxes, bottles"
              />
            </div>
            <div className="med-form-group">
              <label>Expiry date</label>
              <input
                type="date"
                value={newItem.expiry}
                onChange={(e) => setNewItem((n) => ({ ...n, expiry: e.target.value }))}
              />
            </div>
          </div>
          <div className="med-form-actions">
            <button type="button" className="med-btn med-btn-navy" onClick={saveNewItem}>
              <i className="fa-solid fa-check" aria-hidden /> Add Item
            </button>
            <button type="button" className="med-btn-outline" onClick={() => setAddItemOpen(false)}>
              Cancel
            </button>
          </div>
        </div>
      </TechDexModal>

      <TechDexModal open={!!stockModal} onClose={() => setStockModal(null)} maxWidth={440}>
        <ModalHeader icon="fa-boxes-stacked" title="Restock Item" onClose={() => setStockModal(null)} />
        <div className="modal-b med-modal-body">
          <p className="med-inspect-meta">
            Restock <strong>{stockModal?.name}</strong>
            <br />
            Current: {stockModal?.stock} {stockModal?.unit || 'pcs'}
          </p>
          <div className="med-form-grid">
            <div className="med-form-group med-form-full">
              <label>Enter quantity to add</label>
              <input
                type="number"
                min="1"
                value={restockQty}
                onChange={(e) => setRestockQty(e.target.value)}
                placeholder="e.g. 20"
                autoFocus
              />
            </div>
          </div>
          <div className="med-form-actions">
            <button type="button" className="med-btn med-btn-navy" onClick={saveRestock}>
              <i className="fa-solid fa-check" aria-hidden /> OK
            </button>
            <button type="button" className="med-btn-outline" onClick={() => setStockModal(null)}>
              Cancel
            </button>
          </div>
        </div>
      </TechDexModal>

      <TechDexModal open={addEquipOpen} onClose={closeAddEquip} maxWidth={720}>
        <ModalHeader icon="fa-plus" title="Add Medical Equipment" onClose={closeAddEquip} />
        <div className="modal-b med-modal-body">
          <div className="med-form-grid">
            <div className="med-form-group">
              <label>
                Equipment name <span className="req">*</span>
              </label>
              <input
                type="text"
                value={newEquip.name}
                onChange={(e) => setNewEquip((f) => ({ ...f, name: e.target.value }))}
                placeholder="e.g. Defibrillator AED"
              />
            </div>
            <div className="med-form-group">
              <label>
                Location <span className="req">*</span>
              </label>
              <input
                type="text"
                value={newEquip.location}
                onChange={(e) => setNewEquip((f) => ({ ...f, location: e.target.value }))}
                placeholder="e.g. Bridge deck"
              />
            </div>
            <div className="med-form-group">
              <label>SFI code</label>
              <input
                type="text"
                value={newEquip.sfi}
                onChange={(e) => setNewEquip((f) => ({ ...f, sfi: e.target.value }))}
                placeholder="e.g. 814.01"
              />
            </div>
            <div className="med-form-group">
              <label>Serial number</label>
              <input
                type="text"
                value={newEquip.serial}
                onChange={(e) => setNewEquip((f) => ({ ...f, serial: e.target.value }))}
                placeholder="e.g. AED-2024-001"
              />
            </div>
            <div className="med-form-group">
              <label>Manufacturer</label>
              <input
                type="text"
                value={newEquip.manufacturer}
                onChange={(e) => setNewEquip((f) => ({ ...f, manufacturer: e.target.value }))}
                placeholder="e.g. Philips"
              />
            </div>
            <div className="med-form-group">
              <label>Model</label>
              <input
                type="text"
                value={newEquip.model}
                onChange={(e) => setNewEquip((f) => ({ ...f, model: e.target.value }))}
                placeholder="e.g. HeartStart FRx"
              />
            </div>
            <div className="med-form-group">
              <label>
                Inspection interval (days) <span className="req">*</span>
              </label>
              <input
                type="number"
                min="1"
                value={newEquip.intervalDays}
                onChange={(e) => setNewEquip((f) => ({ ...f, intervalDays: e.target.value }))}
                placeholder="e.g. 30"
              />
            </div>
            <div className="med-form-group">
              <label>
                Assigned to <span className="req">*</span>
              </label>
              <input
                type="text"
                value={newEquip.assigned}
                onChange={(e) => setNewEquip((f) => ({ ...f, assigned: e.target.value }))}
                placeholder="e.g. 2/O"
              />
            </div>
            <div className="med-form-group med-form-full">
              <label>
                Checklist items (one per line) <span className="req">*</span>
              </label>
              <textarea
                rows={5}
                value={newEquip.checklist}
                onChange={(e) => setNewEquip((f) => ({ ...f, checklist: e.target.value }))}
                placeholder={'Battery level OK\nPads within expiry\nCase intact\nIndicator light green'}
              />
            </div>
            <div className="med-form-group med-form-full">
              <label>Notes</label>
              <input
                type="text"
                value={newEquip.notes}
                onChange={(e) => setNewEquip((f) => ({ ...f, notes: e.target.value }))}
                placeholder="Initial notes"
              />
            </div>
          </div>
          <div className="med-form-actions">
            <button type="button" className="med-btn med-btn-navy" onClick={saveNewEquip}>
              <i className="fa-solid fa-check" aria-hidden /> Add Equipment
            </button>
            <button type="button" className="med-btn-outline" onClick={closeAddEquip}>
              Cancel
            </button>
          </div>
        </div>
      </TechDexModal>

      <TechDexModal open={!!inspectEquip} onClose={closeInspect} maxWidth={560}>
        <ModalHeader
          icon="fa-clipboard-check"
          title={inspectEquip ? `Inspection Checklist — ${inspectEquip.name}` : 'Inspection Checklist'}
          onClose={closeInspect}
        />
        <div className="modal-b med-modal-body">
          {inspectEquip ? (
            <>
              <p className="med-inspect-meta">
                {inspectEquip.model}
                {inspectEquip.location ? ` · Location: ${inspectEquip.location}` : ''}
                {inspectEquip.serial ? ` · S/N: ${inspectEquip.serial}` : ''}
              </p>
              <div className="med-checklist">
                {inspectChecks.map((c, idx) => (
                  <label key={c.label} className="med-check-row">
                    <input
                      type="checkbox"
                      checked={c.checked}
                      onChange={() => toggleCheck(idx)}
                    />
                    <span>{c.label}</span>
                  </label>
                ))}
              </div>
              <div className="med-form-grid" style={{ marginTop: 14 }}>
                <div className="med-form-group">
                  <label>
                    Inspected by <span className="req">*</span>
                  </label>
                  <input
                    type="text"
                    value={inspectedBy}
                    onChange={(e) => setInspectedBy(e.target.value)}
                    placeholder="e.g. 2/O"
                  />
                </div>
                <div className="med-form-group">
                  <label>Notes / findings</label>
                  <input
                    type="text"
                    value={inspectNotes}
                    onChange={(e) => setInspectNotes(e.target.value)}
                    placeholder="Any observations..."
                  />
                </div>
              </div>
              <div className="med-form-actions">
                <button type="button" className="med-btn med-btn-green" onClick={completeInspection}>
                  <i className="fa-solid fa-check" aria-hidden /> Complete Inspection
                </button>
                <button type="button" className="med-btn-outline" onClick={closeInspect}>
                  Cancel
                </button>
              </div>
            </>
          ) : null}
        </div>
      </TechDexModal>
    </div>
  );
}
