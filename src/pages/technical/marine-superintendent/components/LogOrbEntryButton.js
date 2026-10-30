import React, { useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import { VESSELS } from '../shared/MarineSuperintendentPortalData';

const validateOrbForm = (form) => {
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

const LogOrbEntryButton = () => {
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
    if (!validateOrbForm(formRef.current)) return;
    toast.success('ORB entry logged');
    setShow(false);
  };

  const handleClear = () => {
    formRef.current?.reset();
    formRef.current?.querySelectorAll('.fg.error').forEach((fg) => fg.classList.remove('error'));
  };

  return (
    <>
      <button type="button" className="btn btn-p btn-sm tabs-action-btn" onClick={() => setShow(true)}>
        + Log ORB Entry
      </button>
      {show
        && createPortal(
          <div className="rv-modal-overlay" role="presentation" onClick={() => setShow(false)}>
            <div
              className="om-form-modal ms-orb-entry-modal"
              role="dialog"
              aria-modal="true"
              aria-label="Log ORB Entry"
              onClick={(event) => event.stopPropagation()}
            >
              <div className="rv-modal-head">
                <h4>Log ORB Entry</h4>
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
                id="frm-ms-orb"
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
                      <option value="">Select</option>
                      {VESSELS.map((vessel) => (
                        <option key={vessel.imo} value={vessel.name}>
                          {vessel.name}
                        </option>
                      ))}
                    </select>
                    <div className="err-msg">Please select a vessel</div>
                  </div>
                  <div className="fg">
                    <label>ORB Part *</label>
                    <select required defaultValue="Part I — Machinery">
                      <option>Part I — Machinery</option>
                      <option>Part II — Cargo/Ballast</option>
                    </select>
                    <div className="err-msg">ORB part is required</div>
                  </div>
                </div>
                <div className="ms-review-grid-2">
                  <div className="fg">
                    <label>Operation *</label>
                    <input required placeholder="Operation type" />
                    <div className="err-msg">Operation is required</div>
                  </div>
                  <div className="fg">
                    <label>Quantity (m³) *</label>
                    <input type="number" required min="0" step="0.01" />
                    <div className="err-msg">Quantity is required</div>
                  </div>
                </div>
                <div className="om-form-modal-actions">
                  <button type="button" className="btn btn-ops" onClick={handleSubmit}>
                    Log Entry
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

export default LogOrbEntryButton;
