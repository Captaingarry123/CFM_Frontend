import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { VESSELS } from '../shared/MarineSuperintendentPortalData';

const NCR_CATEGORIES = [
  'ISM',
  'ISPS',
  'MARPOL',
  'Deck',
  'Navigation',
  'Safety Equipment',
  'PSC',
  'Vetting',
  'Training',
];

const validateNcrForm = (form) => {
  if (!form) return false;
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
    return false;
  }
  return true;
};

const RaiseNcrButton = () => {
  const [show, setShow] = useState(false);
  const formRef = useRef(null);

  useEffect(() => {
    if (!show) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') setShow(false);
    };
    document.addEventListener('keydown', onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = prev;
    };
  }, [show]);

  const handleSubmit = () => {
    if (!validateNcrForm(formRef.current)) return;
    toast.success('NCR raised');
    setShow(false);
  };

  const handleClear = () => {
    formRef.current?.reset();
    formRef.current?.querySelectorAll('.fg.error').forEach((fg) => fg.classList.remove('error'));
  };

  return (
    <>
      <button type="button" className="btn btn-p btn-sm tabs-action-btn" onClick={() => setShow(true)}>
        + Raise NCR
      </button>
      {show
        && createPortal(
          <div className="rv-modal-overlay" role="presentation" onClick={() => setShow(false)}>
            <div
              className="om-form-modal ms-ncr-entry-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Raise New NCR"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="rv-modal-head">
                <h4>Raise New NCR</h4>
                <button
                  type="button"
                  className="rv-modal-close"
                  onClick={() => setShow(false)}
                  aria-label="Close"
                >
                  ×
                </button>
              </div>
              <form
                ref={formRef}
                id="frm-ms-ncr"
                className="om-form-modal-body"
                onSubmit={(event) => {
                  event.preventDefault();
                  handleSubmit();
                }}
              >
                <div className="ms-review-grid-2">
                  <div className="fg">
                    <label>Vessel *</label>
                    <select required defaultValue="">
                      <option value="">Select Vessel</option>
                      {VESSELS.map((vessel) => (
                        <option key={vessel.imo} value={vessel.name}>
                          {vessel.name}
                        </option>
                      ))}
                    </select>
                    <div className="err-msg">Please select a vessel</div>
                  </div>
                  <div className="fg">
                    <label>Category *</label>
                    <select required defaultValue="">
                      <option value="">Select</option>
                      {NCR_CATEGORIES.map((category) => (
                        <option key={category} value={category}>
                          {category}
                        </option>
                      ))}
                    </select>
                    <div className="err-msg">Category is required</div>
                  </div>
                </div>
                <div className="fg">
                  <label>Description *</label>
                  <textarea rows={2} required placeholder="Describe the non-conformity..." />
                  <div className="err-msg">Description is required</div>
                </div>
                <div className="ms-review-grid-2">
                  <div className="fg">
                    <label>Severity *</label>
                    <select required defaultValue="Major">
                      <option>Major</option>
                      <option>Minor</option>
                      <option>Observation</option>
                    </select>
                    <div className="err-msg">Severity is required</div>
                  </div>
                  <div className="fg">
                    <label>Due Date *</label>
                    <input type="date" required />
                    <div className="err-msg">Due date is required</div>
                  </div>
                </div>
                <div className="om-form-modal-actions">
                  <button type="button" className="btn btn-ops" onClick={handleSubmit}>
                    Raise NCR
                  </button>
                  <button type="button" className="btn btn-o" onClick={handleClear}>
                    Clear
                  </button>
                </div>
              </form>
            </div>
          </div>,
          document.body
        )}
    </>
  );
};

export default RaiseNcrButton;
