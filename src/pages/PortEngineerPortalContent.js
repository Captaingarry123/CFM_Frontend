import React, { useEffect, useMemo, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { buildContentMap } from './PortEngineerPortalData';

export const VESSELS = [
  { name: 'MV Pacific Dawn', type: 'Product Tanker', dwt: '47,000', class: "Lloyd's Register", flag: 'Marshall Islands', imo: '9812301', built: 2016 },
  { name: 'MV Atlantic Star', type: 'Product Tanker', dwt: '50,000', class: 'Bureau Veritas', flag: 'Liberia', imo: '9812342', built: 2018 },
  { name: 'MV Nordic Spirit', type: 'Crude Tanker', dwt: '110,000', class: 'DNV', flag: 'Panama', imo: '9812378', built: 2015 },
  { name: 'MV Gulf Pioneer', type: 'Crude Tanker', dwt: '105,000', class: 'DNV', flag: 'Marshall Islands', imo: '9812399', built: 2017 },
];

/** Marker only — HtmlPanel wires Action column + modal */
const reviewPanel = ({ id, title, item, finding, details }) => {
  const payload = encodeURIComponent(JSON.stringify({
    id: id || `pe-rv-${Math.random().toString(36).slice(2, 9)}`,
    title: title || 'Review',
    item: item || '',
    finding: finding || '',
    details: details || [],
  }));
  return `<div class="pe-review-marker" data-pe-review="${payload}" hidden></div>`;
};

const historyTable = (entries) => {
  let h = '<div class="card"><div class="card-t"><i class="fa-solid fa-clipboard-list pe-card-icon" aria-hidden="true"></i> Action History & Audit Trail</div><table><thead><tr><th>Date</th><th>Action</th><th>Vessel</th><th>Details</th><th>Directed To</th><th>Status</th></tr></thead><tbody>';
  entries.forEach((e) => {
    h += `<tr><td>${e[0]}</td><td><span class="badge badge-pur">${e[1]}</span></td><td>${e[2]}</td><td>${e[3]}</td><td>${e[4]}</td><td><span class="badge badge-grn">${e[5]}</span></td></tr>`;
  });
  h += '</tbody></table></div>';
  return h;
};

const vesselCards = () =>
  `<div style="display:grid;grid-template-columns:1fr 1fr;gap:14px;margin-bottom:18px">${VESSELS.map(
    (v) =>
      `<div class="vsl-card"><strong>${v.name}</strong><div style="font-size:12px;color:var(--txt-m);margin-top:4px">${v.type} | ${v.dwt} DWT | ${v.class}</div><div style="font-size:12px;color:var(--txt-l);margin-top:2px">Flag: ${v.flag} | IMO: ${v.imo} | Built: ${v.built}</div></div>`
  ).join('')}</div>`;

const RAW_MAP = buildContentMap({ reviewPanel, historyTable, vesselCards });

/** Find nearest preceding table for a review marker (skip history cards) */
const findPrecedingDataTable = (marker) => {
  let node = marker.previousElementSibling;
  while (node) {
    const titleEl = node.querySelector?.('.card-t');
    const titleText = (titleEl?.textContent || '').toLowerCase();
    if (titleText.includes('action history') || titleText.includes('audit trail')) {
      node = node.previousElementSibling;
      continue;
    }
    const table = node.tagName === 'TABLE' ? node : node.querySelector?.('table');
    if (table) return table;
    node = node.previousElementSibling;
  }
  return null;
};

const injectActionColumn = (doc, table, reviewId) => {
  const theadRow = table.querySelector('thead tr');
  if (theadRow && !theadRow.querySelector('[data-pe-action-col]')) {
    const th = doc.createElement('th');
    th.setAttribute('data-pe-action-col', '1');
    th.textContent = 'Action';
    theadRow.appendChild(th);
  }
  table.querySelectorAll('tbody tr').forEach((tr) => {
    if (tr.querySelector('[data-pe-action-col]')) return;
    const td = doc.createElement('td');
    td.setAttribute('data-pe-action-col', '1');
    td.className = 'col-action';
    const btn = doc.createElement('button');
    btn.type = 'button';
    btn.className = 'btn-review';
    btn.setAttribute('data-pe-open-review', reviewId);
    btn.textContent = 'Action';
    td.appendChild(btn);
    tr.appendChild(td);
  });
};

/** Convert review markers → Action buttons on preceding table; extract review payloads */
export const processPeHtml = (html) => {
  if (!html || typeof html !== 'string') return { bodyHtml: '', reviews: {} };
  const doc = new DOMParser().parseFromString(`<div id="pe-root">${html}</div>`, 'text/html');
  const root = doc.getElementById('pe-root');
  if (!root) return { bodyHtml: html, reviews: {} };

  const reviews = {};
  root.querySelectorAll('.pe-review-marker').forEach((marker) => {
    let data;
    try {
      data = JSON.parse(decodeURIComponent(marker.getAttribute('data-pe-review') || ''));
    } catch {
      marker.remove();
      return;
    }
    if (!data?.id) {
      marker.remove();
      return;
    }
    reviews[data.id] = data;
    const table = findPrecedingDataTable(marker);
    if (table) injectActionColumn(doc, table, data.id);
    marker.remove();
  });

  return { bodyHtml: root.innerHTML, reviews };
};

const ACTION_OPTIONS = [
  { value: 'close', label: 'Close — No Further Action' },
  { value: 'submit-ts', label: 'Submit to Tech Superintendent for Approval' },
  { value: 'request-parts', label: 'Request Parts / Spares' },
  { value: 'assign-workshop', label: 'Assign to Workshop' },
  { value: 'instruct-ce', label: 'Instruct Chief Engineer (Vessel)' },
  { value: 'instruct-2e', label: 'Instruct 2nd Engineer (Vessel)' },
  { value: 'request-survey', label: 'Request Class Survey' },
  { value: 'request-service-eng', label: 'Request Service Engineer' },
  { value: 'escalate-ts', label: 'Escalate to Tech Superintendent' },
  { value: 'escalate-td', label: 'Escalate to Tech Director' },
  { value: 'coord-class', label: 'Coordinate with Class Surveyor' },
  { value: 'coord-vendor', label: 'Coordinate with Vendor' },
  { value: 'hold', label: 'Place on Hold' },
  { value: 'return', label: 'Return for Correction' },
];

const cellText = (el) => (el?.textContent || '').replace(/\s+/g, ' ').trim();

const isIdHeader = (h) =>
  /id|no\.?|#|ref/i.test(String(h || '').trim());

/** Only override Item/Reference with the clicked row's ID column value */
const withRowId = (btn, baseReview = {}) => {
  const tr = btn.closest('tr');
  const table = btn.closest('table');
  let rowId = '';

  if (tr && table) {
    const headers = [...table.querySelectorAll('thead th')].map((th) => cellText(th));
    const cells = [...tr.querySelectorAll(':scope > td')];
    const idIdx = headers.findIndex((h) => h && !/^action$/i.test(h) && isIdHeader(h));
    const idx = idIdx >= 0 ? idIdx : 0;
    const cell = cells[idx];
    if (cell && !cell.hasAttribute('data-pe-action-col')) {
      rowId = cellText(cell);
    }
  }

  // Fallback: first token of static item (e.g. "TSK-2601 — ...")
  if (!rowId && baseReview.item) {
    rowId = String(baseReview.item).split(/\s*[—\-–]\s*/)[0].trim();
  }

  return {
    ...baseReview,
    item: rowId || baseReview.item || '—',
  };
};

const PeReviewModal = ({ data, onClose }) => {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose(); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  const details = Array.isArray(data.details) ? data.details : [];

  return createPortal(
    <div className="rv-modal-overlay" role="presentation" onClick={onClose}>
      <div
        className="rv-panel rv-modal pe-review-modal"
        role="dialog"
        aria-modal="true"
        aria-label={data.title}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="rv-modal-head">
          <h4>
            <i className="fa-solid fa-wrench pe-card-icon" aria-hidden="true" />
            {' '}
            {data.title}
          </h4>
          <button type="button" className="rv-modal-close" onClick={onClose} aria-label="Close">×</button>
        </div>

        <div className="rp-grid">
          <div className="rp-item"><strong>Item / Reference</strong>{data.item}</div>
          <div className="rp-item"><strong>Finding / Issue</strong>{data.finding}</div>
          {details.map((d) => (
            <div className="rp-item" key={`${d[0]}-${d[1]}`}>
              <strong>{d[0]}</strong>
              {d[1]}
            </div>
          ))}
        </div>

        <div className="rv-note-label">Action Decision</div>
        <select className="rv-select" defaultValue="">
          <option value="">— Select Action —</option>
          {ACTION_OPTIONS.map((o) => (
            <option key={o.value} value={o.value}>{o.label}</option>
          ))}
        </select>

        <div className="rv-note-label" style={{ marginTop: 6 }}>Assign Follow-up To</div>
        <select className="rv-select" defaultValue="">
          <option value="">— Select —</option>
          <optgroup label="Vessel Engineers">
            <option>Chief Engineer</option>
            <option>2nd Engineer</option>
            <option>Electrical Officer</option>
          </optgroup>
          <optgroup label="Workshop & Suppliers">
            <option>Ship Workshop</option>
            <option>External Vendor</option>
            <option>Service Engineer</option>
          </optgroup>
          <optgroup label="Class & Surveys">
            <option>Class Surveyor</option>
            <option>Flag State Inspector</option>
            <option>PSC Inspector</option>
          </optgroup>
          <optgroup label="Escalation">
            <option>Tech Superintendent</option>
            <option>Tech Director</option>
          </optgroup>
        </select>

        <div className="rv-note-label" style={{ marginTop: 6 }}>Technical Notes</div>
        <textarea
          className="rv-note"
          placeholder="Enter technical observations, instructions, or corrective actions..."
        />

        <div className="rv-actions">
          <button
            type="button"
            className="rv-btn rv-save"
            onClick={() => {
              toast.success('Action submitted for review');
              onClose();
            }}
          >
            Submit Action
          </button>
          <button
            type="button"
            className="rv-btn rv-instruct"
            onClick={() => {
              toast.success('Draft saved');
              onClose();
            }}
          >
            Save Draft
          </button>
          <button type="button" className="rv-btn rv-cancel" onClick={onClose}>Cancel</button>
        </div>
      </div>
    </div>,
    document.body
  );
};

const HtmlPanel = ({ html }) => {
  const { bodyHtml, reviews } = useMemo(() => processPeHtml(html), [html]);
  const [openReview, setOpenReview] = useState(null);

  return (
    <>
      <div
        className="pe-html-panel"
        dangerouslySetInnerHTML={{ __html: bodyHtml }}
        onClick={(e) => {
          const openBtn = e.target.closest('[data-pe-open-review]');
          if (openBtn) {
            e.preventDefault();
            const reviewId = openBtn.getAttribute('data-pe-open-review');
            const base = reviews[reviewId] || { id: reviewId, title: 'Review & Action' };
            setOpenReview(withRowId(openBtn, base));
            return;
          }
          const actionBtn = e.target.closest('[data-pe-action]');
          if (!actionBtn) return;
          e.preventDefault();
          if (actionBtn.getAttribute('data-pe-action') === 'submit') {
            toast.success('Action submitted for review');
          } else {
            toast.success('Draft saved');
          }
        }}
      />
      {openReview && (
        <PeReviewModal data={openReview} onClose={() => setOpenReview(null)} />
      )}
    </>
  );
};

export const CONTENT_MAP = Object.fromEntries(
  Object.entries(RAW_MAP).map(([modId, tabs]) => [
    modId,
    Object.fromEntries(
      Object.entries(tabs).map(([tabName, html]) => [
        tabName,
        () => <HtmlPanel html={typeof html === 'string' ? html : ''} />,
      ])
    ),
  ])
);

export const AccessBanner = ({ mod }) => {
  if (mod.access === 'VIEW') {
    return (
      <div className="view-banner">
        VIEW ONLY — {mod.name} is managed by Tech Superintendent. Port Engineer has read-only access.
      </div>
    );
  }
  if (mod.access === 'LIM' || mod.access === 'LIMITED') {
    return (
      <div className="lim-banner">
        LIMITED — {mod.name} shows summary-level data only. Detailed reports require Tech Superintendent access.
      </div>
    );
  }
  return null;
};

const validateForm = (formId, successMessage = 'Form submitted successfully') => {
  const form = document.getElementById(formId);
  if (!form) {
    toast.success(successMessage);
    return true;
  }
  let valid = true;
  let firstInvalid = null;
  form.querySelectorAll('[required]').forEach((el) => {
    const fg = el.closest('.fg');
    if (!el.value || !String(el.value).trim()) {
      valid = false;
      if (fg) fg.classList.add('error');
      if (!firstInvalid) firstInvalid = el;
    } else if (fg) {
      fg.classList.remove('error');
    }
  });
  if (!valid) {
    firstInvalid?.focus?.();
    firstInvalid?.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
    return false;
  }
  toast.success(successMessage);
  return true;
};

export const CreateJobOrderButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShow(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [show]);

  const handleSubmit = () => {
    if (validateForm('form-pe-job-order', 'Job order created and submitted')) setShow(false);
  };

  return (
    <>
      <button type="button" className="btn btn-p btn-sm tabs-action-btn" onClick={() => setShow(true)}>
        + Create Job
      </button>
      {show && createPortal(
        <div
          className="rv-modal-overlay"
          role="presentation"
          onClick={() => setShow(false)}
        >
          <div
            className="om-form-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Create New Job Order"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>Create New Job Order</h4>
              <button type="button" className="rv-modal-close" onClick={() => setShow(false)} aria-label="Close">×</button>
            </div>
            <form
              id="form-pe-job-order"
              className="om-form-modal-body"
              onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
            >
              <div className="form-grid">
                <div className="fg">
                  <label>Vessel *</label>
                  <select required defaultValue="">
                    <option value="">— Select Vessel —</option>
                    {VESSELS.map((v) => <option key={v.imo} value={v.name}>{v.name}</option>)}
                  </select>
                  <div className="err-msg">Please select a vessel</div>
                </div>
                <div className="fg">
                  <label>Equipment / Component *</label>
                  <select required defaultValue="">
                    <option value="">— Select Equipment —</option>
                    <option>Main Engine</option>
                    <option>Aux Engine #1</option>
                    <option>Aux Engine #2</option>
                    <option>Aux Boiler</option>
                    <option>Cargo Pump</option>
                    <option>Steering Gear</option>
                    <option>Emergency Generator</option>
                    <option>Purifier</option>
                    <option>Deck Crane</option>
                  </select>
                  <div className="err-msg">Please select equipment</div>
                </div>
                <div className="fg">
                  <label>Job Type *</label>
                  <select required defaultValue="Planned Maintenance">
                    <option>Planned Maintenance</option>
                    <option>Corrective Maintenance</option>
                    <option>Emergency Repair</option>
                    <option>Condition-Based</option>
                    <option>Class Requirement</option>
                  </select>
                  <div className="err-msg">Job type is required</div>
                </div>
                <div className="fg">
                  <label>Priority *</label>
                  <select required defaultValue="High">
                    <option>Low</option>
                    <option>Medium</option>
                    <option>High</option>
                    <option>Critical</option>
                  </select>
                  <div className="err-msg">Priority is required</div>
                </div>
                <div className="fg">
                  <label>Estimated Hours *</label>
                  <input type="number" required placeholder="e.g. 24" />
                  <div className="err-msg">Estimated hours required</div>
                </div>
                <div className="fg">
                  <label>Target Completion Date *</label>
                  <input type="date" required defaultValue="2026-08-15" />
                  <div className="err-msg">Target date is required</div>
                </div>
              </div>
              <div className="fg">
                <label>Job Description *</label>
                <textarea required placeholder="Detailed description of work to be carried out..." />
                <div className="err-msg">Description is required</div>
              </div>
              <div className="fg">
                <label>Parts Required</label>
                <textarea placeholder="List required spare parts, materials, and consumables..." />
              </div>
              <div className="form-grid">
                <div className="fg">
                  <label>Special Tools Required</label>
                  <input type="text" placeholder="e.g. Hydraulic torque wrench, alignment laser" />
                </div>
                <div className="fg">
                  <label>Service Engineer Required</label>
                  <select defaultValue="No">
                    <option>No</option>
                    <option>Yes — OEM</option>
                    <option>Yes — Third Party</option>
                  </select>
                </div>
              </div>
              <div className="fg">
                <label>Safety Precautions</label>
                <textarea placeholder="Risk assessment, permits required, isolation procedures..." />
              </div>
              <div className="om-form-modal-actions">
                <button type="button" className="btn btn-ops" onClick={handleSubmit}>Create Job Order</button>
                <button type="button" className="btn btn-o" onClick={() => { toast.success('Draft saved'); setShow(false); }}>Save as Draft</button>
                <button type="button" className="btn btn-o" onClick={() => setShow(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export const CreatePurchaseRequisitionButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShow(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [show]);

  const handleSubmit = () => {
    if (validateForm('form-pe-purchase-req', 'PR submitted to Tech Superintendent')) setShow(false);
  };

  return (
    <>
      <button type="button" className="btn btn-p btn-sm tabs-action-btn" onClick={() => setShow(true)}>
        + Create PR
      </button>
      {show && createPortal(
        <div
          className="rv-modal-overlay"
          role="presentation"
          onClick={() => setShow(false)}
        >
          <div
            className="om-form-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Create New Purchase Requisition"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>Create New Purchase Requisition</h4>
              <button type="button" className="rv-modal-close" onClick={() => setShow(false)} aria-label="Close">×</button>
            </div>
            <form
              id="form-pe-purchase-req"
              className="om-form-modal-body"
              onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
            >
              <div className="form-grid">
                <div className="fg">
                  <label>Vessel *</label>
                  <select required defaultValue="">
                    <option value="">— Select Vessel —</option>
                    {VESSELS.map((v) => <option key={v.imo} value={v.name}>{v.name}</option>)}
                  </select>
                  <div className="err-msg">Please select a vessel</div>
                </div>
                <div className="fg">
                  <label>Category *</label>
                  <select required defaultValue="Engine Spares">
                    <option>Engine Spares</option>
                    <option>Deck Spares</option>
                    <option>Electrical</option>
                    <option>Safety Equipment</option>
                    <option>Tools</option>
                    <option>Consumables</option>
                    <option>Lubes</option>
                    <option>Chemicals</option>
                  </select>
                  <div className="err-msg">Category is required</div>
                </div>
                <div className="fg">
                  <label>Priority *</label>
                  <select required defaultValue="Routine">
                    <option>Routine</option>
                    <option>Urgent</option>
                    <option>Emergency</option>
                  </select>
                  <div className="err-msg">Priority is required</div>
                </div>
                <div className="fg">
                  <label>Required By Date *</label>
                  <input type="date" required defaultValue="2026-08-20" />
                  <div className="err-msg">Required by date is required</div>
                </div>
                <div className="fg">
                  <label>Estimated Amount (USD) *</label>
                  <input type="number" required placeholder="e.g. 5000" />
                  <div className="err-msg">Estimated amount is required</div>
                </div>
                <div className="fg">
                  <label>Linked Job Order</label>
                  <input type="text" placeholder="e.g. JO-3342" />
                </div>
              </div>
              <div className="fg">
                <label>Item Description *</label>
                <textarea required placeholder="Part name, part number, maker, model, quantity..." />
                <div className="err-msg">Item description is required</div>
              </div>
              <div className="fg">
                <label>Justification *</label>
                <textarea required placeholder="Reason for purchase, operational necessity..." />
                <div className="err-msg">Justification is required</div>
              </div>
              <div className="om-form-modal-actions">
                <button type="button" className="btn btn-ops" onClick={handleSubmit}>Submit PR</button>
                <button type="button" className="btn btn-o" onClick={() => { toast.success('Draft saved'); setShow(false); }}>Save Draft</button>
                <button type="button" className="btn btn-o" onClick={() => setShow(false)}>Cancel</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export const CreateOrbEntryButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShow(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [show]);

  const handleSubmit = () => {
    if (validateForm('form-pe-orb-entry', 'ORB entry submitted')) setShow(false);
  };

  return (
    <>
      <button type="button" className="btn btn-p btn-sm tabs-action-btn" onClick={() => setShow(true)}>
        + New ORB Entry
      </button>
      {show && createPortal(
        <div
          className="rv-modal-overlay"
          role="presentation"
          onClick={() => setShow(false)}
        >
          <div
            className="om-form-modal"
            role="dialog"
            aria-modal="true"
            aria-label="New Oil Record Book Entry"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>New Oil Record Book Entry</h4>
              <button type="button" className="rv-modal-close" onClick={() => setShow(false)} aria-label="Close">×</button>
            </div>
            <form
              id="form-pe-orb-entry"
              className="om-form-modal-body"
              onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
            >
              <div className="fg">
                <label>Vessel *</label>
                <select required defaultValue="">
                  <option value="">— Select Vessel —</option>
                  {VESSELS.map((v) => <option key={v.imo} value={v.name}>{v.name}</option>)}
                </select>
                <div className="err-msg">Please select a vessel</div>
              </div>
              <div className="fg">
                <label>ORB Part *</label>
                <select required defaultValue="Part I — Machinery Space Operations">
                  <option>Part I — Machinery Space Operations</option>
                  <option>Part II — Cargo/Ballast Operations</option>
                </select>
                <div className="err-msg">ORB part is required</div>
              </div>
              <div className="fg">
                <label>Operation Code *</label>
                <select required defaultValue="A — Ballasting/cleaning of fuel oil tanks">
                  <option>A — Ballasting/cleaning of fuel oil tanks</option>
                  <option>B — Discharge of dirty ballast</option>
                  <option>C — Collection/disposal of oil residues</option>
                  <option>D — Non-automatic discharge overboard</option>
                  <option>E — Automatic discharge overboard (OWS)</option>
                </select>
                <div className="err-msg">Operation code is required</div>
              </div>
              <div className="fg">
                <label>Date of Operation *</label>
                <input type="date" required defaultValue="2026-08-04" />
                <div className="err-msg">Date of operation is required</div>
              </div>
              <div className="fg">
                <label>Details of Operation *</label>
                <textarea required placeholder="Describe the operation: quantity, tank numbers, OWS readings..." />
                <div className="err-msg">Details of operation are required</div>
              </div>
              <div className="om-form-modal-actions">
                <button type="button" className="btn btn-ops" onClick={handleSubmit}>Submit ORB Entry</button>
                <button type="button" className="btn btn-o" onClick={() => { toast.success('Draft saved'); setShow(false); }}>Save Draft</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};

export const CreateNcrButton = () => {
  const [show, setShow] = useState(false);

  useEffect(() => {
    if (!show) return undefined;
    const onKey = (e) => { if (e.key === 'Escape') setShow(false); };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [show]);

  const handleSubmit = () => {
    if (validateForm('form-pe-ncr', 'NCR submitted to Tech Superintendent')) setShow(false);
  };

  return (
    <>
      <button type="button" className="btn btn-p btn-sm tabs-action-btn" onClick={() => setShow(true)}>
        + Raise NCR
      </button>
      {show && createPortal(
        <div
          className="rv-modal-overlay"
          role="presentation"
          onClick={() => setShow(false)}
        >
          <div
            className="om-form-modal"
            role="dialog"
            aria-modal="true"
            aria-label="Raise New Non-Conformity Report"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="rv-modal-head">
              <h4>Raise New Non-Conformity Report</h4>
              <button type="button" className="rv-modal-close" onClick={() => setShow(false)} aria-label="Close">×</button>
            </div>
            <form
              id="form-pe-ncr"
              className="om-form-modal-body"
              onSubmit={(e) => { e.preventDefault(); handleSubmit(); }}
            >
              <div className="fg">
                <label>Vessel *</label>
                <select required defaultValue="">
                  <option value="">— Select Vessel —</option>
                  {VESSELS.map((v) => <option key={v.imo} value={v.name}>{v.name}</option>)}
                </select>
                <div className="err-msg">Please select a vessel</div>
              </div>
              <div className="fg">
                <label>NCR Category *</label>
                <select required defaultValue="ISM Non-Conformity">
                  <option>ISM Non-Conformity</option>
                  <option>Major Non-Conformity</option>
                  <option>Observation</option>
                  <option>Corrective Action Request</option>
                </select>
                <div className="err-msg">NCR category is required</div>
              </div>
              <div className="fg">
                <label>ISM Element *</label>
                <select required defaultValue="1 — General">
                  <option>1 — General</option>
                  <option>5 — Master&apos;s Responsibility</option>
                  <option>6 — Resources &amp; Personnel</option>
                  <option>7 — Shipboard Operations</option>
                  <option>8 — Emergency Preparedness</option>
                  <option>9 — Reports &amp; Analysis</option>
                  <option>10 — Maintenance</option>
                  <option>11 — Documentation</option>
                  <option>12 — Verification &amp; Audit</option>
                </select>
                <div className="err-msg">ISM element is required</div>
              </div>
              <div className="fg">
                <label>Source *</label>
                <select required defaultValue="Internal Audit">
                  <option>Internal Audit</option>
                  <option>External Audit</option>
                  <option>PSC Inspection</option>
                  <option>Vetting Observation</option>
                  <option>Incident Investigation</option>
                  <option>Self-Report</option>
                </select>
                <div className="err-msg">Source is required</div>
              </div>
              <div className="fg">
                <label>Non-Conformity Description *</label>
                <textarea required placeholder="Describe the non-conformity in detail..." />
                <div className="err-msg">Description is required</div>
              </div>
              <div className="fg">
                <label>Objective Evidence</label>
                <textarea placeholder="Evidence supporting the finding..." />
              </div>
              <div className="om-form-modal-actions">
                <button type="button" className="btn btn-ops" onClick={handleSubmit}>Submit NCR</button>
                <button type="button" className="btn btn-o" onClick={() => { toast.success('Draft saved'); setShow(false); }}>Save Draft</button>
              </div>
            </form>
          </div>
        </div>,
        document.body
      )}
    </>
  );
};
