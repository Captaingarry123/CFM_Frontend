import { useEffect, useRef, useState } from "react";
import AppRoutes from "./portals/routes";
import FormModal from "./components/FormModal";
import RecordDetailsModal from "./components/RecordDetailsModal";
import RichText from "./components/RichText";
import { useAuth } from "../../../contexts/AuthContext";
import { useTheme } from "../shared/hooks/useTheme";
import { useLockViewport } from "../shared/hooks/useLockViewport";
import {
  FORMS,
  ROLE,
  STEPFORM,
  recById,
  recPre,
  isOpen,
  roleAt,
  getStore,
  useSafetyManagerStore,
  submitForm,
  simulate,
  resetDemo,
  runSlaCheck,
  setCurrentUser,
} from "./stores/data";
import "./SafetyManagerPortal.css";

function SafetyManagerPortal() {
  const { user } = useAuth();
  useLockViewport();
  const { theme, toggleTheme } = useTheme("dexcentral-sm-theme");
  useSafetyManagerStore((s) => s.revision);
  const store = getStore();
  const [modal, setModal] = useState(null);
  const [details, setDetails] = useState(null);
  const [toast, setToast] = useState(null);
  const timer = useRef(null);
  const detailsTrigger = useRef(null);

  useEffect(() => {
    document.title = "DexCentral — Safety Manager Portal";
  }, []);

  useEffect(() => {
    const displayName =
      user?.staffName || user?.fullName || user?.contactPerson || user?.email || "Safety Manager";
    const initials =
      displayName
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((part) => part[0]?.toUpperCase() || "")
        .join("") || "SM";
    setCurrentUser({ name: displayName, initials });
  }, [user]);

  useEffect(() => () => clearTimeout(timer.current), []);

  const notify = (message, kind = "ok") => {
    setToast({ message, kind });
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setToast(null), 4200);
  };

  const openForm = (formId, el, recordId) => {
    const f = FORMS[formId];
    if (!f) {
      notify("This form is not configured.", "err");
      return;
    }
    const row = el?.closest("tr");
    if (f.vesselOnly && !recordId && !row) {
      notify(f.title + " is submitted from the vessel. Review it in your Live Inbox.", "err");
      return;
    }
    const cells = row ? Array.from(row.cells, (cell) => (cell.innerText ?? cell.textContent).trim()) : [];
    const rowId = cells[0]?.split("\n")[0];
    const found = recordId ? recById(recordId) : recById(rowId) ||
      (formId === "m-risk" && /^RA-\d{3}$/.test(rowId) ? recById(rowId.replace("RA-", "RA-2026-")) : null);
    const record = found && isOpen(found) && roleAt(found) === ROLE ? found : null;
    let pre = {};
    if (recordId && record && !(formId === "m-risk" && cells.length)) pre = recPre(record);
    else if (f.pre && cells.length) {
      try {
        pre = f.pre(cells) || {};
      } catch {
        pre = {};
      }
    }
    const context = { recordId: record?.id, rowKey: row?.dataset.rowKey };
    const draft = store.ui.drafts[formId + ":" + (context.recordId || context.rowKey || "new")];
    setModal({ formId, pre: { ...pre, ...draft }, context });
  };

  const showTrail = (id, title) => {
    const r = recById(id);
    if (r) setModal({ trail: r, title });
  };

  const showDetails = (record, trigger) => {
    detailsTrigger.current = trigger;
    setDetails(record);
  };

  const closeDetails = () => {
    setDetails(null);
    if (detailsTrigger.current?.isConnected) detailsTrigger.current.focus();
    detailsTrigger.current = null;
  };

  const openRec = (id, el) => {
    const r = recById(id);
    if (!r) return;
    if (!isOpen(r) || roleAt(r) !== ROLE) {
      showTrail(id);
      return;
    }
    const fid = STEPFORM[r.wf]?.[r.idx];
    openForm(FORMS[fid] ? fid : "f-act", el, id);
  };

  const actions = {
    openForm,
    openRec,
    showTrail,
    showDetails,
    openRecordEscalation: (record) => setModal({
      formId: "m-escalate",
      pre: { rel: record.id, vessel: record.vessel, subj: record.id + ": " + record.title, to: "DPA" },
      context: {},
    }),
    notify,
    simulate: (id) => notify(simulate(id)),
    runSlaCheck: () => {
      const count = runSlaCheck();
      notify(count ? `${count} SLA breach(es) auto-escalated` : "No new SLA breaches");
    },
    resetDemo: () => {
      resetDemo();
      notify("Local data cleared");
    },
  };

  return (
    <div className="sm-portal" data-theme={theme}>
      <AppRoutes shell={{ store, actions, theme, toggleTheme }} />
      {modal && (
        <FormModal
          key={modal.formId || modal.trail.id}
          modal={modal}
          actions={actions}
          onClose={() => setModal(null)}
          notify={notify}
          onSubmit={(...args) => {
            if (FORMS[args[0]]?.apiRequired) {
              notify(
                "Nothing was saved. The QHSE workflow API is not configured.",
                "err",
              );
              return;
            }
            const message = submitForm(...args);
            setModal(null);
            notify(message, args[1] === "reject" ? "err" : "ok");
          }}
        />
      )}
      {details && (
        <RecordDetailsModal record={details} onClose={closeDetails} />
      )}
      {toast && (
        <div id="toast" className={"show " + toast.kind} role="status">
          <i
            className={
              "fa-solid " +
              (toast.kind === "err" ? "fa-circle-exclamation" : "fa-circle-check")
            }
          />
          <span>
            <RichText html={toast.message} />
          </span>
        </div>
      )}
    </div>
  );
}

export default SafetyManagerPortal;
