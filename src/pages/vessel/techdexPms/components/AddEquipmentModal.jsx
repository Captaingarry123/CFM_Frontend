import React, { useEffect, useMemo, useRef, useState } from 'react';
import toast from 'react-hot-toast';
import { useTechDexPms } from '../context/TechDexPmsContext';
import TechDexModal, { ModalFooter, ModalHeader } from './shared';

function normalizeSfiCode(code) {
  return String(code || '').trim();
}

function LockedField({ label, text }) {
  return (
    <div className="fg full">
      <label>{label}</label>
      <div className="tdp-field-locked" aria-disabled="true">
        {text}
      </div>
    </div>
  );
}

function nextItemSuffixForSubgroup(subCode, existingItemCodes) {
  const base = String(subCode || '').trim();
  if (!base) return '01';

  let maxN = 0;
  for (const c of existingItemCodes) {
    const s = String(c);
    const m = s.match(new RegExp(`^${base.replace(/[.*+?^${}()|[\\]\\\\]/g, '\\\\$&')}\\.(\\d+)$`));
    if (!m) continue;
    const n = parseInt(m[1], 10);
    if (Number.isFinite(n) && n > maxN) maxN = n;
  }
  const next = maxN + 1;
  return String(next).padStart(2, '0');
}

export default function AddEquipmentModal() {
  const { addEquipModalOpen, closeAddEquip, sfiData, setSfiData, sfiIndexes, setTreeSearch } = useTechDexPms();

  // Wizard selections
  const [gCode, setGCode] = useState('');
  const [mCode, setMCode] = useState('');
  const [sCode, setSCode] = useState('');
  const [parentItemCode, setParentItemCode] = useState('');

  // New equipment details
  const [componentCode, setComponentCode] = useState('');
  const [name, setName] = useState('');
  const [iso, setIso] = useState('');
  const [uid, setUid] = useState('');
  const codeTouchedRef = useRef(false);

  const groupOptions = useMemo(() => {
    const groups = (sfiData || [])
      .filter((r) => r[0] === 'G')
      .map((r) => ({ code: String(r[1]), uid: r[2], name: r[3] }))
      .sort((a, b) => a.code.localeCompare(b.code));
    return groups;
  }, [sfiData]);

  const majorOptions = useMemo(() => {
    const list = gCode ? sfiIndexes?.majByG?.[String(gCode).charAt(0)] || [] : [];
    return list
      .map((r) => ({ code: String(r[1]), uid: r[2], name: r[3] }))
      .sort((a, b) => a.code.localeCompare(b.code));
  }, [gCode, sfiIndexes]);

  const subOptions = useMemo(() => {
    const list = mCode ? sfiIndexes?.subByM?.[String(mCode)] || [] : [];
    return list
      .map((r) => ({ code: String(r[1]), uid: r[2], name: r[3], iso: r[4] || '' }))
      .sort((a, b) => a.code.localeCompare(b.code));
  }, [mCode, sfiIndexes]);

  const itemOptions = useMemo(() => {
    const list = sCode ? sfiIndexes?.itByS?.[String(sCode)] || [] : [];
    return list
      .map((r) => ({ code: String(r[1]), uid: r[2], name: r[3], iso: r[4] || '' }))
      .sort((a, b) => a.code.localeCompare(b.code));
  }, [sCode, sfiIndexes]);

  const isoHints = useMemo(() => {
    // From dataset ISO values + some common tags
    const set = new Set((sfiIndexes?.sfiIndex || []).map((e) => (e.iso || '').trim()).filter(Boolean));
    ['ROT – Rotating Equipment', 'STA – Static Equipment', 'GEN – General Equipment'].forEach((x) => set.add(x));
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [sfiIndexes]);

  const selectedGroup = useMemo(() => groupOptions.find((g) => g.code === gCode) || null, [groupOptions, gCode]);
  const selectedMajor = useMemo(() => majorOptions.find((m) => m.code === mCode) || null, [majorOptions, mCode]);
  const selectedSub = useMemo(() => subOptions.find((s) => s.code === sCode) || null, [subOptions, sCode]);

  const parentPath = useMemo(() => {
    const parts = [];
    if (selectedGroup) parts.push(`${selectedGroup.code} — ${selectedGroup.name}`);
    if (selectedMajor) parts.push(`${selectedMajor.code} — ${selectedMajor.name}`);
    if (selectedSub) parts.push(`${selectedSub.code} — ${selectedSub.name}`);
    return parts.join('  ›  ');
  }, [selectedGroup, selectedMajor, selectedSub]);

  const suggestedNextCode = useMemo(() => {
    if (!sCode) return '';
    const existing = itemOptions.map((i) => i.code);
    const suffix = nextItemSuffixForSubgroup(sCode, existing);
    return `${sCode}.${suffix}`;
  }, [sCode, itemOptions]);

  useEffect(() => {
    // Reset cascade when higher level changes
    setMCode('');
    setSCode('');
    setParentItemCode('');
  }, [gCode]);

  useEffect(() => {
    setSCode('');
    setParentItemCode('');
  }, [mCode]);

  useEffect(() => {
    setParentItemCode('');
    // Auto-fill code unless user edited it
    if (!codeTouchedRef.current) setComponentCode(suggestedNextCode);
  }, [suggestedNextCode]);

  const submit = () => {
    if (!addEquipModalOpen) return;
    const finalName = String(name || '').trim();
    const finalCode = normalizeSfiCode(componentCode);
    const finalUid = String(uid || '').trim();

    if (!gCode) {
      toast.error('Select Primary Group.');
      return;
    }
    if (!mCode) {
      toast.error('Select Major Group.');
      return;
    }
    if (!sCode) {
      toast.error('Select Sub-Group (Parent).');
      return;
    }
    if (!/^\d+(\.\d+)?$/.test(finalCode)) {
      toast.error('Component code must look like 342.02');
      return;
    }
    if (!finalCode.startsWith(`${sCode}.`)) {
      toast.error(`Component code must be under ${sCode} (e.g. ${sCode}.01)`);
      return;
    }
    if (!finalName) {
      toast.error('Enter equipment name.');
      return;
    }

    const exists = (sfiData || []).some((r) => String(r[1]) === finalCode);
    if (exists) {
      toast.error(`SFI ${finalCode} already exists.`);
      return;
    }

    const newUid = finalUid || `CDX/USR/${Date.now().toString().slice(-8)}`;
    const newRow = ['I', finalCode, newUid, finalName, iso || ''];

    setSfiData((prev) => [...prev, newRow]);
    setTreeSearch(finalCode);
    toast.success(`Added equipment ${finalCode}`);

    // Reset for next time
    setName('');
    setUid('');
    setIso('');
    codeTouchedRef.current = false;
    closeAddEquip();
  };

  if (!addEquipModalOpen) return null;

  return (
    <TechDexModal open onClose={closeAddEquip} maxWidth={720}>
      <ModalHeader icon="fa-circle-plus" title="Add New Equipment" onClose={closeAddEquip} />
      <div className="modal-b">
        <div className="alertbox ab-info">
          <i className="fa-solid fa-circle-info" aria-hidden />
          <div>
            Select the parent location in the SFI tree where you want to add the new equipment. Each level narrows down the location.
          </div>
        </div>

        {parentPath ? (
          <div className="alertbox ab-warn" style={{ marginTop: -4 }}>
            <i className="fa-solid fa-diagram-project" aria-hidden />
            <div>
              <b>Parent Path:</b> {parentPath}
            </div>
          </div>
        ) : null}

        <div className="fgrid">
          <div className="fg">
            <label>
              Step 1: Select Primary Group <span className="req">*</span>
            </label>
            <select
              className="sel"
              value={gCode}
              onChange={(e) => {
                codeTouchedRef.current = false;
                setGCode(e.target.value);
              }}
            >
              <option value="">Select…</option>
              {groupOptions.map((g) => (
                <option key={g.uid} value={g.code}>
                  {g.code} — {g.name}
                </option>
              ))}
            </select>
          </div>

          <div className="fg">
            <label>
              Step 2: Select Major Group <span className="req">*</span>
            </label>
            <select
              className="sel"
              value={mCode}
              onChange={(e) => {
                codeTouchedRef.current = false;
                setMCode(e.target.value);
              }}
              disabled={!gCode}
            >
              <option value="">{gCode ? 'Select…' : 'Select primary group first'}</option>
              {majorOptions.map((m) => (
                <option key={m.uid} value={m.code}>
                  {m.code} — {m.name}
                </option>
              ))}
            </select>
          </div>

          {!mCode ? (
            <LockedField label="Step 3: Select Sub-Group (Parent)" text="Select major group first" />
          ) : (
            <div className="fg full">
              <label>Step 3: Select Sub-Group (Parent)</label>
              <select
                value={sCode}
                onChange={(e) => {
                  codeTouchedRef.current = false;
                  setSCode(e.target.value);
                }}
              >
                <option value="">Select…</option>
                {subOptions.map((s) => (
                  <option key={s.uid} value={s.code}>
                    {s.code} — {s.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          {!sCode ? (
            <LockedField
              label="Step 4: Select Item (optional — to add below an existing item)"
              text="Select sub-group first"
            />
          ) : (
            <div className="fg full">
              <label>Step 4: Select Item (optional — to add below an existing item)</label>
              <select value={parentItemCode} onChange={(e) => setParentItemCode(e.target.value)}>
                <option value="">{`— Add as new item under ${sCode} —`}</option>
                {itemOptions.map((i) => (
                  <option key={i.uid} value={i.code}>
                    {i.code} — {i.name}
                  </option>
                ))}
              </select>
            </div>
          )}

          <div className="fg full" style={{ marginTop: 2 }}>
            <div style={{ fontSize: 14, fontWeight: 800, color: 'var(--brand)', display: 'flex', alignItems: 'center', gap: 8 }}>
              <i className="fa-solid fa-cube" aria-hidden />
              New Equipment Details
            </div>
          </div>

          <div className="fg">
            <label>
              New Component Code <span className="req">*</span>
            </label>
            <input
              placeholder={suggestedNextCode || 'e.g. 342.02'}
              value={componentCode}
              onChange={(e) => {
                codeTouchedRef.current = true;
                setComponentCode(e.target.value);
              }}
              disabled={!sCode}
            />
          </div>

          <div className="fg">
            <label>
              Equipment Name <span className="req">*</span>
            </label>
            <input placeholder="e.g. FO Transfer Pump No.2" value={name} onChange={(e) => setName(e.target.value)} />
          </div>

          <div className="fg full">
            <label>Equipment Category / ISO Tag</label>
            <input
              list="tdp-iso-hints"
              placeholder="e.g. ROT – Rotating Equipment, STA – Static"
              value={iso}
              onChange={(e) => setIso(e.target.value)}
            />
            <datalist id="tdp-iso-hints">
              {isoHints.map((x) => (
                <option key={x} value={x} />
              ))}
            </datalist>
          </div>

          <div className="fg full">
            <label>Equipment UID (optional)</label>
            <input placeholder="Auto-generated if empty" value={uid} onChange={(e) => setUid(e.target.value)} />
          </div>
        </div>
      </div>

      <ModalFooter>
        <button type="button" className="btn-line" onClick={closeAddEquip}>
          Cancel
        </button>
        <button type="button" className="btn-ok" onClick={submit}>
          <i className="fa-solid fa-floppy-disk" aria-hidden /> Save
        </button>
      </ModalFooter>
    </TechDexModal>
  );
}

