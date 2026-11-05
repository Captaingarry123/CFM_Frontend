import React, { useEffect, useRef } from "react";

export function showRecordDetails(actions, event, record) {
  actions.showDetails(
    {
      title: record.id + " — Record Details",
      fields: Object.entries(record.fields).map(([label, value]) => ({
        label: label.toUpperCase(),
        value,
      })),
    },
    event.currentTarget,
  );
}

export default function RecordDetailsModal({ record, onClose }) {
  const closeButtonRef = useRef(null);

  useEffect(() => {
    closeButtonRef.current?.focus();
    const handleKeyDown = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", handleKeyDown);
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return (
    <div
      className="modal-overlay open"
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <div
        className="modal show risk-record-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="record-details-title"
      >
        <div className="mhdr">
          <h3 id="record-details-title">{record.title}</h3>
          <button
            ref={closeButtonRef}
            type="button"
            className="tbtn"
            aria-label="Close record details"
            onClick={onClose}
          >
            <i className="fa-solid fa-times" />
          </button>
        </div>
        <div className="mbody risk-record-body">
          {record.fields.map(({ label, value }) => (
            <div className="risk-record-field" key={label}>
              <span>{label}</span>
              <strong>{value || "—"}</strong>
            </div>
          ))}
        </div>
        <div className="mfoot">
          <span className="risk-record-readonly">Read only</span>
          <button type="button" className="tbtn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
