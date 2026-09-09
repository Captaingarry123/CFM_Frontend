import React, { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import toast from 'react-hot-toast';
import {
  fetchCrewChangesForTab,
  formatStatusLabel,
  saveHandoverNotes,
  vesselNameOf,
} from '../services/crewChangeWiring';
import { getCrewChange } from '../services/crewChangesApi';

function findPortalHost() {
  if (typeof document === 'undefined') return null;
  return (
    document.querySelector('.crewing-co-portal') ||
    document.querySelector('.crewing-supt-portal') ||
    document.querySelector('.cm-portal-dom-root') ||
    document.querySelector('.cm-portal-app') ||
    document.querySelector('.crew-portal') ||
    document.body
  );
}

/**
 * Popup form for handover notes — saves live via PATCH /api/crew-changes/:id
 */
export default function HandoverNotesModal({ open, onClose, onSaved, preselectedId = '' }) {
  const [portalHost, setPortalHost] = useState(null);
  const [options, setOptions] = useState([]);
  const [crewChangeId, setCrewChangeId] = useState('');
  const [handoverNotes, setHandoverNotes] = useState('');
  const [specialEquipmentTraining, setSpecialEquipmentTraining] = useState('');
  const [loading, setLoading] = useState(false);
  const [busy, setBusy] = useState(false);

  const loadOptions = useCallback(async () => {
    setLoading(true);
    try {
      const [upcoming, history] = await Promise.all([
        fetchCrewChangesForTab('upcoming'),
        fetchCrewChangesForTab('completed'),
      ]);
      const byId = new Map();
      [...upcoming, ...history].forEach((item) => {
        if (item?._id) byId.set(String(item._id), item);
      });
      setOptions([...byId.values()]);
    } catch (err) {
      console.error('[HandoverNotesModal] load failed', err);
      toast.error('Failed to load crew changes');
      setOptions([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    if (!open) {
      setPortalHost(null);
      return undefined;
    }
    setPortalHost(findPortalHost());
    loadOptions();
    return undefined;
  }, [open, loadOptions]);

  useEffect(() => {
    if (!open) {
      setCrewChangeId('');
      setHandoverNotes('');
      setSpecialEquipmentTraining('');
      return undefined;
    }
    if (preselectedId) setCrewChangeId(String(preselectedId));
    return undefined;
  }, [open, preselectedId]);

  useEffect(() => {
    if (!open || !crewChangeId) return undefined;
    let cancelled = false;
    const loadItem = async () => {
      try {
        const res = await getCrewChange(crewChangeId);
        const item = res?.data?.data || res?.data;
        if (cancelled || !item) return;
        setHandoverNotes(item.handoverNotes || item.notes || '');
        setSpecialEquipmentTraining(item.specialEquipmentTraining || '');
      } catch (err) {
        if (!cancelled) {
          console.error('[HandoverNotesModal] get item failed', err);
        }
      }
    };
    loadItem();
    return () => {
      cancelled = true;
    };
  }, [open, crewChangeId]);

  if (!open || !portalHost) return null;

  const handleSave = async () => {
    if (!crewChangeId) {
      toast.error('Select a crew change first.');
      return;
    }
    setBusy(true);
    try {
      await saveHandoverNotes({
        crewChangeId,
        handoverNotes,
        specialEquipmentTraining,
      });
      onSaved?.();
      onClose?.();
    } catch (err) {
      toast.error(err?.response?.data?.message || err.message || 'Save failed');
    } finally {
      setBusy(false);
    }
  };

  return createPortal(
    <div
      className="co-modal-overlay open"
      role="dialog"
      aria-modal="true"
      style={{
        display: 'flex',
        position: 'fixed',
        inset: 0,
        zIndex: 10050,
        alignItems: 'center',
        justifyContent: 'center',
        padding: 20,
        background: 'rgba(4,12,24,.72)',
        backdropFilter: 'blur(6px)',
      }}
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose?.();
      }}
    >
      <div
        className="co-modal-panel"
        style={{ width: '100%', maxWidth: 620, maxHeight: 'min(88vh, 780px)' }}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="co-modal-content">
          <div className="co-modal-header">
            <h3>
              <i className="fa-solid fa-clipboard-list" style={{ color: 'var(--brand)' }} /> Handover Notes
            </h3>
            <button type="button" className="co-modal-close" aria-label="Close" onClick={onClose}>
              <i className="fa-solid fa-xmark" />
            </button>
          </div>
          <div className="co-modal-body">
            <div className="form-row">
              <div className="fi" style={{ flex: 1 }}>
                <label>Crew Change</label>
                <select
                  className="fi"
                  value={crewChangeId}
                  onChange={(e) => setCrewChangeId(e.target.value)}
                  disabled={loading || busy}
                >
                  <option value="">-- Select Crew Change --</option>
                  {options.map((item) => (
                    <option key={item._id} value={item._id}>
                      {item.referenceCode || item._id} — {vesselNameOf(item)} (
                      {formatStatusLabel(item.status)})
                    </option>
                  ))}
                </select>
              </div>
            </div>
            <div className="form-row">
              <div className="fi" style={{ flex: 1 }}>
                <label>Off-Signer Handover Notes</label>
                <textarea
                  className="fi"
                  rows={5}
                  value={handoverNotes}
                  onChange={(e) => setHandoverNotes(e.target.value)}
                  placeholder="Key items for incoming crew: current cargo operations, pending maintenance, port schedule..."
                  disabled={busy}
                />
              </div>
            </div>
            <div className="form-row">
              <div className="fi" style={{ flex: 1 }}>
                <label>Special Equipment / Training</label>
                <textarea
                  className="fi"
                  rows={4}
                  value={specialEquipmentTraining}
                  onChange={(e) => setSpecialEquipmentTraining(e.target.value)}
                  placeholder="Equipment familiarization needed, specific vessel systems..."
                  disabled={busy}
                />
              </div>
            </div>
          </div>
          <div className="co-modal-footer">
            <button type="button" className="tbtn pri" disabled={busy} onClick={handleSave}>
              <i className="fa-solid fa-floppy-disk" /> Save Handover Notes
            </button>
            <button type="button" className="tbtn co-modal-cancel" disabled={busy} onClick={onClose}>
              Cancel
            </button>
          </div>
        </div>
      </div>
    </div>,
    portalHost
  );
}
