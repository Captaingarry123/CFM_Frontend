import React, { useEffect, useRef } from "react";

export function showRecordDetails(actions, event, record) {
  actions.showDetails(
    {
      title: record.id + " — Record Details",
      historicalTable: record.historicalTable,
      fields: Object.entries(record.fields).map(([label, value]) => ({
        label: record.historicalTable ? label : label.toUpperCase(),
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
        className={"modal show " + (record.historicalTable ? "historical-record-modal" : "risk-record-modal")}
        role="dialog"
        aria-modal="true"
        aria-labelledby="record-details-title"
      >
        <div className="mhdr">
          <h3 id="record-details-title">
            {record.historicalTable && <i className="fa-solid fa-file-lines" aria-hidden="true" />}
            {record.title}
          </h3>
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
        {record.historicalTable ? (
          <div className="mbody">
            <div className="tw">
              <table><tbody>
                {record.fields.map(({ label, value }) => (
                  <tr key={label}><td>{label}</td><td>{value || "—"}</td></tr>
                ))}
              </tbody></table>
            </div>
            <div className="al al-i">
              <i className="fa-solid fa-circle-info" aria-hidden="true" />
              <span>Historical record — it is not in a live workflow, so there is no audit trail to show. In production this opens the full record.</span>
            </div>
          </div>
        ) : (
          <div className="mbody risk-record-body">
            {record.fields.map(({ label, value }) => (
              <div className="risk-record-field" key={label}>
                <span>{label}</span>
                <strong>{value || "—"}</strong>
              </div>
            ))}
          </div>
        )}
        <div className="mfoot">
          {record.historicalTable ? (
            <div className="route"><i className="fa-solid fa-eye" aria-hidden="true" /> Read only</div>
          ) : <span className="risk-record-readonly">Read only</span>}
          <button type="button" className="tbtn" onClick={onClose}>
            Close
          </button>
        </div>
      </div>
    </div>
  );
}
