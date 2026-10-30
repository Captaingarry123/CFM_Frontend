import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { VESSELS } from '../shared/MarineSuperintendentPortalData';

const validatePscForm = (form) => {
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

const LogPscInspectionButton = () => {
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
    if (!validatePscForm(formRef.current)) return;
    toast.success('PSC record logged');
    setShow(false);
  };

  const handleClear = () => {
    formRef.current?.reset();
    formRef.current?.querySelectorAll('.fg.error').forEach((fg) => fg.classList.remove('error'));
  };

  return (
    <>
      <button type="button" className="btn btn-p btn-sm tabs-action-btn" onClick={() => setShow(true)}>
        + Log PSC Inspection
      </button>
      {show
        && createPortal(
          <div className="rv-modal-overlay" role="presentation" onClick={() => setShow(false)}>
            <div
              className="om-form-modal ms-psc-entry-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Log New PSC Inspection"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="rv-modal-head">
                <h4>Log New PSC Inspection</h4>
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
                id="frm-ms-psc"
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
                    <label>Inspection Date *</label>
                    <input type="date" required />
                    <div className="err-msg">Inspection date is required</div>
                  </div>
                </div>
                <div className="ms-review-grid-2">
                  <div className="fg">
                    <label>Port *</label>
                    <input required placeholder="Port name" />
                    <div className="err-msg">Port is required</div>
                  </div>
                  <div className="fg">
                    <label>Authority *</label>
                    <input required placeholder="PSC authority" />
                    <div className="err-msg">Authority is required</div>
                  </div>
                </div>
                <div className="ms-review-grid-2">
                  <div className="fg">
                    <label>No. of Deficiencies</label>
                    <input type="number" defaultValue="0" min="0" />
                  </div>
                  <div className="fg">
                    <label>Detention?</label>
                    <select defaultValue="No">
                      <option>No</option>
                      <option>Yes</option>
                    </select>
                  </div>
                </div>
                <div className="fg">
                  <label>Remarks</label>
                  <textarea rows={2} placeholder="PSC inspection notes..." />
                </div>
                <div className="om-form-modal-actions">
                  <button type="button" className="btn btn-ops" onClick={handleSubmit}>
                    Log PSC Result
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

export default LogPscInspectionButton;
