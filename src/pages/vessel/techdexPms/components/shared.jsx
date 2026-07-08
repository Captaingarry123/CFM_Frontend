import React from 'react';

export default function TechDexModal({ open, onClose, children, maxWidth = 680 }) {
  if (!open) return null;

  return (
    <div className="modal on" role="dialog" aria-modal="true">
      <button type="button" className="modal-ov" aria-label="Close modal" onClick={onClose} />
      <div className="modal-box" style={{ maxWidth }}>
        {children}
      </div>
    </div>
  );
}

export function ModalHeader({ icon, title, onClose }) {
  return (
    <div className="modal-h">
      <h3>
        {icon ? <i className={`fa-solid ${icon}`} aria-hidden /> : null} {title}
      </h3>
      <button type="button" className="modal-x" onClick={onClose} aria-label="Close">
        &times;
      </button>
    </div>
  );
}

export function ModalFooter({ children }) {
  return <div className="modal-f">{children}</div>;
}

export function KpiCard({ tone = '', title, value, sub }) {
  return (
    <div className={`kpi-card ${tone}`}>
      <h4>{title}</h4>
      <div className="value">{value}</div>
      <div className="sub">{sub}</div>
    </div>
  );
}

export function SectionTitle({ icon, title, sub }) {
  return (
    <div className="section-title">
      {icon ? <i className={`fa-solid ${icon}`} aria-hidden /> : null}
      {title}
      {sub ? <span className="sub">{sub}</span> : null}
    </div>
  );
}
