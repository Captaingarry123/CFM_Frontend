import { useId, useState } from "react";

export default function Alert({ icon = "fa-circle-info", children, collapsible = false }) {
  const [expanded, setExpanded] = useState(false);
  const panelId = useId();
  if (!collapsible) {
    return <section className="al al-i"><i className={`fa-solid ${icon}`} aria-hidden="true" /><div className="alert-content">{children}</div></section>;
  }
  const disclosureLabel = expanded ? "Less information" : "More information";
  const disclosureButton = (
    <button
      type="button"
      className="more-information"
      aria-label={disclosureLabel}
      title={disclosureLabel}
      aria-expanded={expanded}
      aria-controls={panelId}
      onClick={() => setExpanded((value) => !value)}
    >
      <i className={`fa-solid ${expanded ? "fa-chevron-up" : "fa-chevron-down"}`} aria-hidden="true" />
    </button>
  );
  return expanded ? (
    <section className="al al-i al-disclosure">
      <i className={`fa-solid ${icon} alert-icon`} aria-hidden="true" />
      <div id={panelId} className="alert-details">{children}</div>
      {disclosureButton}
    </section>
  ) : (
    <div className="alert-disclosure-collapsed">{disclosureButton}</div>
  );
}
