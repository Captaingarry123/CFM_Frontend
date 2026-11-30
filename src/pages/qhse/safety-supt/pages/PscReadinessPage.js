import { useEffect, useState } from "react";
import { useFormModal } from "../stores/FormModalContext";
import ScreenHeader from "../../shared/components/ScreenHeader";
import { escalationStorageKey, useEscalationStore } from "../shared/services/escalationService";
import { historicalChecks, readinessResult } from "../shared/services/pscReadinessService";

const columns = ["Ref", "Vessel", "Port", "MOU", "ETA", "Result"];
function fields(record) {
  const [result, tone] = readinessResult(record.det);
  return [<strong>{record.id}</strong>, record.vessel, record.port, record.mou, record.eta,
    <span className={`b b-${tone}`}>{result}</span>];
}

export default function PscReadinessPage() {
  const { openForm } = useFormModal();
  const { native, refresh } = useEscalationStore();
  const [viewed, setViewed] = useState(null);
  const close = () => setViewed(null);
  useEffect(() => {
    refresh();
    const sync = (event) => { if (!event.key || event.key === escalationStorageKey) refresh(); };
    window.addEventListener("storage", sync);
    return () => window.removeEventListener("storage", sync);
  }, [refresh]);
  const draft = native.ssuptReadinessDraft;
  const records = [...(native.ssuptReadinessChecks || []), ...historicalChecks];
  return (
    <div className="screen active psc-readiness">
      <ScreenHeader
        title="Pre-PSC Readiness (Safety)"
        sub="Safety readiness checks before high-risk port calls — shared with the PSC Coordinator"
      >
        <button
          type="button"
          className="tbtn pri"
          onClick={() => openForm("f-pscprep")}
        >
          <i className="fa-solid fa-plus" aria-hidden="true" /> Readiness Check
        </button>
      </ScreenHeader>
      <div className="tw">
        <table id="tbl-psc">
          <thead><tr>{[...columns, "Action"].map((label) => <th key={label} scope="col">{label}</th>)}</tr></thead>
          <tbody>
            {draft && <tr>{fields(draft).slice(0, 5).map((value, index) => <td key={columns[index]}>{value || "—"}</td>)}
              <td><span className="b b-gray">Draft</span></td>
              <td><button type="button" className="tbtn sm" onClick={() => openForm("f-pscprep")}>Resume Draft</button></td>
            </tr>}
            {records.map((record) => <tr key={record.id}>
              {fields(record).map((value, index) => <td key={columns[index]}>{value || "—"}</td>)}
              <td><button type="button" className="tbtn sm" aria-label={`View ${record.id}`} onClick={() => setViewed(record)}>View</button></td>
            </tr>)}
          </tbody>
        </table>
      </div>
      {viewed && <div className="modal-overlay open" onClick={close}>
        <section className="modal show psc-reference-modal psc-details-modal" role="dialog" aria-modal="true" aria-labelledby="psc-details"
          onClick={(event) => event.stopPropagation()} onKeyDown={(event) => { if (event.key === "Escape") close(); }}>
          <div className="mhdr">
            <h3 id="psc-details"><i className="fa-solid fa-file-lines" aria-hidden="true" /> {viewed.id} — Record Details</h3>
            <button type="button" className="tbtn" aria-label="Close" onClick={close}><i className="fa-solid fa-times" aria-hidden="true" /></button>
          </div>
          <div className="mbody">
            <div className="tw"><table className="psc-details-table"><tbody>
              {[...fields(viewed), ...(viewed.checks ? [viewed.profile, viewed.actions] : [])].map((value, index) => {
                const label = [...columns, "Ship risk profile", "Actions before arrival"][index];
                return <tr key={label}><th scope="row">{label}</th><td>{value || "—"}</td></tr>;
              })}
            </tbody></table></div>
            {!viewed.checks && <div className="al al-i psc-history-note">
              <i className="fa-solid fa-circle-info" aria-hidden="true" />
              <div>Historical record — it is not in a live workflow, so there is no audit trail to show. In production this opens the full record.</div>
            </div>}
            {viewed.checks && <div className="tw mt-3"><table className="ct">
              <thead><tr>{["Check item", "Result", "Remarks"].map((label) => <th scope="col" key={label}>{label}</th>)}</tr></thead>
              <tbody>{viewed.checks.map(([label, result, remarks]) => <tr key={label}><td>{label}</td><td>{result}</td><td>{remarks || "—"}</td></tr>)}</tbody>
            </table></div>}
          </div>
          <div className="mfoot"><span className="route mr-auto"><i className="fa-solid fa-eye" aria-hidden="true" /> Read only</span>
            <button autoFocus type="button" className="tbtn" onClick={close}>Close</button>
          </div>
        </section>
      </div>}
    </div>
  );
}
