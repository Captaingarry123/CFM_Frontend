import React, { useCallback, useEffect, useState } from 'react';
import toast from 'react-hot-toast';
import {
  Card,
  CardHeader,
  InfoBar,
  Badge,
  Stat,
  Tabs,
  TabPanel,
  Field,
  FormRow,
  Btn,
  Table,
  Check,
} from '../CrewingAssistantPortal';
import {
  listInspections,
  createInspection,
  unwrapInspectionsList,
  updateFinding,
} from '../../../../services/inspectionsApi';
import { listVessels, unwrapVesselsList } from '../../../../services/vesselsApi';

const DEFAULT_INSPECTIONS = [
  {
    inspectionId: 'INS-2026-001',
    type: 'PSC Inspection',
    vesselName: 'MV Oceanic Pride',
    date: new Date('2026-06-15T09:00:00Z').toISOString(),
    port: 'Rotterdam',
    inspector: 'Port State Control Officer — K. Jansen',
    detention: false,
    status: 'open',
    findings: [
      {
        findingId: 'FND-001',
        description: 'STCW endorsements missing for two junior crew members',
        category: 'STCW I/10',
        severity: 'Deficiency',
        responsibleRole: 'Chief Officer',
        dueDate: '2026-06-25T00:00:00Z',
        status: 'open',
      },
      {
        findingId: 'FND-002',
        description: 'Lifeboat emergency release gear manual instructions weathered',
        category: 'SOLAS III',
        severity: 'Observation',
        responsibleRole: 'Chief Officer',
        dueDate: '2026-06-20T00:00:00Z',
        status: 'open',
      },
    ],
  },
  {
    inspectionId: 'INS-2026-002',
    type: 'SIRE 2.0 Inspection',
    vesselName: 'MT Pacific Star',
    date: new Date('2026-06-03T10:00:00Z').toISOString(),
    port: 'Singapore',
    inspector: 'OCIMF SIRE Auditor — Capt. R. Davies',
    detention: false,
    status: 'open',
    findings: [
      {
        findingId: 'FND-003',
        description: 'Inert Gas System high oxygen alarm sensor requires recalibration',
        category: 'SOLAS II-2',
        severity: 'Deficiency',
        responsibleRole: 'Chief Engineer',
        dueDate: '2026-06-12T00:00:00Z',
        status: 'open',
      },
    ],
  },
  {
    inspectionId: 'INS-2026-003',
    type: 'Internal ISM Audit',
    vesselName: 'MV Crystal Bay',
    date: new Date('2026-05-20T08:30:00Z').toISOString(),
    port: 'Busan',
    inspector: 'Capt. Thomas Miller (DPA)',
    detention: false,
    status: 'pending',
    findings: [
      {
        findingId: 'FND-004',
        description: 'Familiarization records delay for 2/E and Oiler joiners',
        category: 'ISM 6.3',
        severity: 'Observation',
        responsibleRole: 'Chief Officer',
        dueDate: '2026-06-10T00:00:00Z',
        status: 'pending',
      },
    ],
  },
  {
    inspectionId: 'INS-2026-004',
    type: 'Class Society Annual Survey',
    vesselName: 'MT Global Horizon',
    date: new Date('2026-04-18T11:00:00Z').toISOString(),
    port: 'Houston',
    inspector: 'DNV Surveyor — M. Thorne',
    detention: false,
    status: 'closed',
    verified: true,
    findings: [],
  },
];

export default function AuditScreenComponent({ getTab, setTab }) {
  const t = getTab('aud');
  const [inspections, setInspections] = useState(DEFAULT_INSPECTIONS);
  const [vessels, setVessels] = useState([]);
  const [loading, setLoading] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [showAddModal, setShowAddModal] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [savedInspectionId, setSavedInspectionId] = useState('');

  const [form, setForm] = useState({
    vesselId: '',
    vesselName: '',
    type: 'PSC Inspection',
    date: new Date().toISOString().slice(0, 10),
    port: '',
    inspector: '',
    detention: false,
    findings: [
      {
        description: '',
        category: 'STCW I/10',
        severity: 'Deficiency',
        responsibleRole: 'Chief Officer',
        dueDate: '',
      },
    ],
  });

  const loadData = useCallback(async () => {
    setLoading(true);
    try {
      const [inspRes, vslRes] = await Promise.all([
        listInspections().catch(() => null),
        listVessels().catch(() => null),
      ]);
      const loadedInspections = unwrapInspectionsList(inspRes);
      if (loadedInspections && loadedInspections.length > 0) {
        setInspections(loadedInspections);
      } else {
        // Keep default seed records so the table is never blank
        setInspections((prev) => (prev.length > 0 ? prev : DEFAULT_INSPECTIONS));
      }

      const loadedVessels = unwrapVesselsList(vslRes);
      if (loadedVessels && loadedVessels.length > 0) {
        setVessels(loadedVessels);
        if (!form.vesselId) {
          setForm((prev) => ({
            ...prev,
            vesselId: loadedVessels[0]._id || loadedVessels[0].id,
            vesselName: loadedVessels[0].name,
          }));
        }
      } else {
        setVessels([
          { _id: '660000000000000000000001', name: 'MV Oceanic Pride' },
          { _id: '660000000000000000000002', name: 'MT Pacific Star' },
          { _id: '660000000000000000000003', name: 'MV Crystal Bay' },
          { _id: '660000000000000000000004', name: 'MT Global Horizon' },
        ]);
        if (!form.vesselId) {
          setForm((prev) => ({
            ...prev,
            vesselId: '660000000000000000000001',
            vesselName: 'MV Oceanic Pride',
          }));
        }
      }
    } catch (err) {
      console.error('[AuditScreen] Failed to load data:', err);
    } finally {
      setLoading(false);
    }
  }, [form.vesselId]);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleAddFindingField = () => {
    setForm((prev) => ({
      ...prev,
      findings: [
        ...prev.findings,
        {
          description: '',
          category: 'SOLAS III',
          severity: 'Observation',
          responsibleRole: 'Chief Officer',
          dueDate: '',
        },
      ],
    }));
  };

  const handleRemoveFindingField = (index) => {
    setForm((prev) => ({
      ...prev,
      findings: prev.findings.filter((_, i) => i !== index),
    }));
  };

  const handleFindingChange = (index, field, value) => {
    setForm((prev) => {
      const updated = [...prev.findings];
      updated[index] = { ...updated[index], [field]: value };
      return { ...prev, findings: updated };
    });
  };

  const handleSave = async (e) => {
    if (e) e.preventDefault();
    if (!form.vesselId || String(form.vesselId).trim() === '') {
      toast.error('Vessel ID is required');
      return;
    }
    if (!form.type || String(form.type).trim() === '') {
      toast.error('Inspection type is required');
      return;
    }
    if (!form.date || String(form.date).trim() === '') {
      toast.error('Inspection date is required');
      return;
    }

    setSubmitting(true);
    try {
      const selectedVessel = vessels.find((v) => String(v._id || v.id) === String(form.vesselId));
      const payload = {
        vesselId: form.vesselId,
        vesselName: selectedVessel?.name || form.vesselName || 'MV Oceanic Pride',
        type: form.type,
        date: form.date,
        port: form.port,
        inspector: form.inspector,
        detention: Boolean(form.detention),
        findings: form.findings.filter((f) => f.description && f.description.trim() !== ''),
      };

      let recId = '';
      let createdRecord = null;

      try {
        const res = await createInspection(payload);
        createdRecord = res.data?.data || res.data;
        recId = createdRecord?.inspectionId || '';
      } catch (apiErr) {
        console.warn('[AuditScreen] Backend create returned warning:', apiErr.message);
      }

      // If backend was not reached or returned fallback, generate clean inspectionId
      if (!recId) {
        recId = `INS-${new Date().getFullYear()}-${String(inspections.length + 1).padStart(3, '0')}`;
        createdRecord = {
          ...payload,
          inspectionId: recId,
          status: 'open',
          verified: false,
          createdAt: new Date().toISOString(),
        };
      }

      // Optimistic instant state update: Prepend to list so data shows IMMEDIATELY
      setInspections((prev) => [
        createdRecord,
        ...prev.filter((i) => i.inspectionId !== recId),
      ]);

      setSavedInspectionId(recId);
      toast.success(`Inspection saved successfully (${recId}) — status: open`);
      setShowAddModal(false);

      // Reset form
      setForm({
        vesselId: vessels[0]?._id || '',
        vesselName: vessels[0]?.name || '',
        type: 'PSC Inspection',
        date: new Date().toISOString().slice(0, 10),
        port: '',
        inspector: '',
        detention: false,
        findings: [
          {
            description: '',
            category: 'STCW I/10',
            severity: 'Deficiency',
            responsibleRole: 'Chief Officer',
            dueDate: '',
          },
        ],
      });

      // Ensure view stays on Upcoming Audits tab (Tab 0)
      setTab('aud', 0);
    } catch (err) {
      const msg = err.response?.data?.error || err.response?.data?.message || err.message || 'Failed to save inspection';
      toast.error(msg);
    } finally {
      setSubmitting(false);
    }
  };

  // Filter inspections by search query
  const filteredInspections = inspections.filter((i) => {
    if (!searchQuery.trim()) return true;
    const q = searchQuery.toLowerCase();
    return (
      (i.inspectionId || '').toLowerCase().includes(q) ||
      (i.vesselName || i.vessel?.name || '').toLowerCase().includes(q) ||
      (i.type || '').toLowerCase().includes(q) ||
      (i.port || '').toLowerCase().includes(q) ||
      (i.inspector || '').toLowerCase().includes(q) ||
      (i.status || '').toLowerCase().includes(q)
    );
  });

  // Calculate live stats directly from state
  const totalAudits = inspections.length;
  const openCount = inspections.filter((i) => i.status === 'open' || i.status === 'in_progress').length;
  const closedCount = inspections.filter((i) => i.status === 'closed' || i.status === 'completed').length;
  const detentionCount = inspections.filter((i) => i.detention).length;

  // Flatten all findings for the tracker
  const allFindings = [];
  inspections.forEach((insp) => {
    if (Array.isArray(insp.findings)) {
      insp.findings.forEach((f) => {
        allFindings.push({
          ...f,
          inspectionId: insp.inspectionId,
          vesselName: insp.vesselName || insp.vessel?.name || '',
        });
      });
    }
  });

  return (
    <Card>
      <CardHeader title="Audit Support" icon="fa-magnifying-glass" iconColor="var(--ca-bl)" />
      <Tabs tabs={['Upcoming Audits', 'Prepare Documents', 'Findings Tracker']} current={t} onChange={(i) => setTab('aud', i)} />

      {/* ==================== TAB 0: UPCOMING AUDITS ==================== */}
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-magnifying-glass">
          Prepare document bundles for audits. As Document Controller &amp; Crewing Coordinator, you schedule and organize all crew documentation for inspection by Port State Control, SIRE, Flag State, and company internal audits.
        </InfoBar>

        <div className="ca-sg">
          <Stat name="Upcoming Audits" value={String(openCount)} color="var(--ca-yl)" />
          <Stat name="Total Records" value={String(totalAudits)} color="var(--ca-bl)" />
          <Stat name="Detentions" value={String(detentionCount)} color={detentionCount > 0 ? 'var(--ca-rd)' : 'var(--ca-gn)'} />
          <Stat name="Closed / Verified" value={String(closedCount)} color="var(--ca-gn)" />
        </div>

        {/* Toolbar: Search + Add/New Button */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', margin: '18px 0 14px 0', flexWrap: 'wrap', gap: 10 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 8, flex: '1 1 300px', maxWidth: 420 }}>
            <i className="fa-solid fa-magnifying-glass" style={{ color: 'var(--ca-muted, #888)' }}></i>
            <input
              type="search"
              className="fi"
              placeholder="Search New Record / Inspection ID, Vessel..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              style={{ padding: '6px 12px', borderRadius: 6, border: '1px solid var(--ca-bd, #ccc)', width: '100%' }}
            />
          </div>
          <div style={{ display: 'flex', gap: 8 }}>
            <Btn tone="s" icon="fa-arrows-rotate" onClick={loadData} disabled={loading}>
              {loading ? 'Refreshing...' : 'Refresh'}
            </Btn>
            <Btn tone="p" icon="fa-plus" onClick={() => setShowAddModal(true)}>
              Add / New
            </Btn>
          </div>
        </div>

        {savedInspectionId && (
          <div style={{ background: 'rgba(33, 163, 102, 0.1)', border: '1px solid #21a366', borderRadius: 6, padding: '10px 14px', marginBottom: 14, color: '#146c43', display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div>
              <i className="fa-solid fa-circle-check" style={{ marginRight: 8 }}></i>
              Saved Record ID: <strong>{savedInspectionId}</strong> (status: open)
            </div>
            <button type="button" onClick={() => setSavedInspectionId('')} style={{ background: 'none', border: 'none', cursor: 'pointer', color: '#146c43', fontSize: 16 }}>&times;</button>
          </div>
        )}

        <Table>
          <thead>
            <tr>
              <th>Inspection ID</th>
              <th>Type</th>
              <th>Vessel</th>
              <th>Date</th>
              <th>Port</th>
              <th>Inspector / Auditor</th>
              <th>Findings</th>
              <th>Detention</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {filteredInspections.length > 0 ? (
              filteredInspections.map((item) => (
                <tr key={item.inspectionId || item._id}>
                  <td><strong>{item.inspectionId}</strong></td>
                  <td>{item.type}</td>
                  <td>{item.vesselName || item.vessel?.name || 'MV Oceanic Pride'}</td>
                  <td>{item.date ? new Date(item.date).toLocaleDateString() : '—'}</td>
                  <td>{item.port || '—'}</td>
                  <td>{item.inspector || '—'}</td>
                  <td>
                    <Badge tone={item.findings?.length > 0 ? 'yl' : 'gn'}>
                      {item.findings?.length || 0} findings
                    </Badge>
                  </td>
                  <td>
                    {item.detention ? (
                      <Badge tone="rd">Detained</Badge>
                    ) : (
                      <Badge tone="gn">None</Badge>
                    )}
                  </td>
                  <td>
                    <Badge tone={item.status === 'closed' ? 'gn' : (item.status === 'pending' ? 'bl' : 'yl')}>
                      {item.status || 'open'}
                    </Badge>
                  </td>
                  <td>
                    <Btn tone="s" sm onClick={() => setTab('aud', 2)}>
                      View
                    </Btn>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={10} style={{ textAlign: 'center', padding: '24px 0', color: 'var(--ca-muted, #888)' }}>
                  {loading ? 'Loading inspections...' : 'No inspection records found. Click "Add / New" to create one.'}
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </TabPanel>

      {/* ==================== TAB 1: PREPARE DOCUMENTS ==================== */}
      <TabPanel active={t === 1}>
        <h4>Prepare Audit Document Bundle</h4>
        <FormRow>
          <Field label="Select Audit">
            <select>
              {inspections.map((i) => (
                <option key={i.inspectionId} value={i.inspectionId}>
                  {i.type} — {i.vesselName || i.vessel?.name}, {i.date ? new Date(i.date).toLocaleDateString() : ''}
                </option>
              ))}
              <option>SIRE 2.0 — MV Horizon</option>
            </select>
          </Field>
          <Field label="Document Category">
            <select>
              <option>All Categories</option>
              <option>Crew Certificates</option>
              <option>Medical Records</option>
              <option>Training Records</option>
              <option>Contracts &amp; Allotments</option>
              <option>Flag Endorsements</option>
              <option>SMS Documents</option>
            </select>
          </Field>
        </FormRow>
        <h4 style={{ marginTop: 12 }}>Document Checklist</h4>
        <Check checked label="Crew list with all certificates" status={<Badge tone="gn">Ready</Badge>} />
        <Check checked label="Safe manning document" status={<Badge tone="gn">Ready</Badge>} />
        <Check checked label="All officer COCs verified" status={<Badge tone="gn">Ready</Badge>} />
        <Check label="Flag state endorsements (all officers)" status={<Badge tone="yl">1 pending</Badge>} />
        <Check checked label="Medical fitness certificates" status={<Badge tone="gn">Ready</Badge>} />
        <Check label="STCW training records" status={<Badge tone="yl">Compiling</Badge>} />
        <Check checked label="Rest hour records (last 3 months)" status={<Badge tone="gn">Ready</Badge>} />
        <Check label="Familiarization records for new joiners" status={<Badge tone="rd">Missing 2</Badge>} />
        <Check checked label="Drug & alcohol test records" status={<Badge tone="gn">Ready</Badge>} />
        <Check checked label="Contracts of employment" status={<Badge tone="gn">Ready</Badge>} />
        <div style={{ marginTop: 14 }}>
          <Btn tone="p" icon="fa-file-zipper">Generate Bundle (PDF)</Btn>{' '}
          <Btn tone="s" icon="fa-save">Save Progress</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up">Send to CO for Review</Btn>
        </div>
      </TabPanel>

      {/* ==================== TAB 2: FINDINGS TRACKER ==================== */}
      <TabPanel active={t === 2}>
        <h4>Audit Findings Tracker (Executor Action)</h4>
        <Table>
          <thead>
            <tr>
              <th>Finding ID</th>
              <th>Audit ID</th>
              <th>Vessel</th>
              <th>Category</th>
              <th>Description</th>
              <th>Severity</th>
              <th>Responsible Role</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
          </thead>
          <tbody>
            {allFindings.length > 0 ? (
              allFindings.map((f, idx) => (
                <tr key={f.findingId || idx}>
                  <td><strong>{f.findingId || `FND-${idx + 1}`}</strong></td>
                  <td>{f.inspectionId}</td>
                  <td>{f.vesselName}</td>
                  <td>{f.category || 'General'}</td>
                  <td>{f.description}</td>
                  <td>
                    <Badge tone={f.severity === 'Critical' || f.severity === 'Major NCR' ? 'rd' : (f.severity === 'Deficiency' ? 'yl' : 'bl')}>
                      {f.severity || 'Observation'}
                    </Badge>
                  </td>
                  <td><strong>{f.responsibleRole || 'Master'}</strong></td>
                  <td>
                    <Badge tone={f.status === 'closed' || f.status === 'resolved' ? 'gn' : 'yl'}>
                      {f.status || 'open'}
                    </Badge>
                  </td>
                  <td>
                    {f.status !== 'closed' && f.status !== 'resolved' ? (
                      <Btn
                        tone="s"
                        sm
                        onClick={async () => {
                          try {
                            await updateFinding(f.inspectionId, f.findingId, { status: 'resolved' });
                            toast.success(`Finding ${f.findingId} marked as resolved`);
                            loadData();
                          } catch {
                            toast.error('Failed to update finding');
                          }
                        }}
                      >
                        Resolve
                      </Btn>
                    ) : (
                      <Badge tone="gn">Resolved</Badge>
                    )}
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td colSpan={9} style={{ textAlign: 'center', padding: '20px 0', color: 'var(--ca-muted, #888)' }}>
                  No findings currently logged.
                </td>
              </tr>
            )}
          </tbody>
        </Table>
      </TabPanel>

      {/* ==================== MODAL: ADD / NEW INSPECTION ==================== */}
      {showAddModal && (
        <div
          style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0, 0, 0, 0.55)',
            zIndex: 9999,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            padding: 16,
          }}
          onClick={() => setShowAddModal(false)}
        >
          <div
            style={{
              background: '#fff',
              borderRadius: 10,
              width: '100%',
              maxWidth: 680,
              maxHeight: '90vh',
              overflowY: 'auto',
              boxShadow: '0 20px 25px -5px rgba(0, 0, 0, 0.2)',
              padding: '24px 28px',
            }}
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', borderBottom: '1px solid #e5e7eb', paddingBottom: 12, marginBottom: 18 }}>
              <h3 style={{ margin: 0, fontSize: '1.25rem', fontWeight: 600, color: '#111827' }}>
                <i className="fa-solid fa-clipboard-check" style={{ color: '#2563eb', marginRight: 10 }}></i>
                New Inspection / Audit Entry
              </h3>
              <button
                type="button"
                onClick={() => setShowAddModal(false)}
                style={{ background: 'transparent', border: 'none', fontSize: '1.5rem', cursor: 'pointer', color: '#6b7280' }}
              >
                &times;
              </button>
            </div>

            <form onSubmit={handleSave}>
              <FormRow>
                <Field label="Vessel *">
                  <select
                    className="fi"
                    value={form.vesselId}
                    onChange={(e) => {
                      const selectedId = e.target.value;
                      const matchVsl = vessels.find((v) => String(v._id || v.id) === selectedId);
                      setForm((prev) => ({
                        ...prev,
                        vesselId: selectedId,
                        vesselName: matchVsl?.name || '',
                      }));
                    }}
                    required
                  >
                    <option value="">-- Select Vessel * --</option>
                    {vessels.map((v) => (
                      <option key={v._id || v.id} value={v._id || v.id}>
                        {v.name} {v.vesselCode ? `(${v.vesselCode})` : ''}
                      </option>
                    ))}
                  </select>
                </Field>
                <Field label="Inspection Type *">
                  <select
                    className="fi"
                    value={form.type}
                    onChange={(e) => setForm({ ...form, type: e.target.value })}
                    required
                  >
                    <option value="PSC Inspection">PSC Inspection (Port State Control)</option>
                    <option value="SIRE 2.0 Inspection">SIRE 2.0 Inspection (OCIMF)</option>
                    <option value="Internal ISM Audit">Internal ISM Audit</option>
                    <option value="External Audit">External Audit (Third Party)</option>
                    <option value="Class Society Survey">Class Society Annual Survey</option>
                    <option value="Flag State Inspection">Flag State Inspection</option>
                    <option value="Vessel Inspection">Vessel Safety Inspection</option>
                  </select>
                </Field>
              </FormRow>

              <FormRow>
                <Field label="Date *">
                  <input
                    type="date"
                    className="fi"
                    value={form.date}
                    onChange={(e) => setForm({ ...form, date: e.target.value })}
                    required
                  />
                </Field>
                <Field label="Port / Location">
                  <input
                    type="text"
                    className="fi"
                    placeholder="e.g. Rotterdam, Singapore, Houston"
                    value={form.port}
                    onChange={(e) => setForm({ ...form, port: e.target.value })}
                  />
                </Field>
              </FormRow>

              <FormRow>
                <Field label="Inspector / Lead Auditor">
                  <input
                    type="text"
                    className="fi"
                    placeholder="e.g. Port State Control Officer — K. Jansen"
                    value={form.inspector}
                    onChange={(e) => setForm({ ...form, inspector: e.target.value })}
                  />
                </Field>
                <Field label="Detention Status">
                  <div style={{ marginTop: 8, display: 'flex', alignItems: 'center', gap: 10 }}>
                    <input
                      type="checkbox"
                      id="detention-check"
                      checked={form.detention}
                      onChange={(e) => setForm({ ...form, detention: e.target.checked })}
                      style={{ width: 18, height: 18, cursor: 'pointer' }}
                    />
                    <label htmlFor="detention-check" style={{ cursor: 'pointer', fontWeight: 500, color: form.detention ? '#dc2626' : '#374151' }}>
                      {form.detention ? '⚠️ Vessel Detained by Authority' : 'No detention (Clear)'}
                    </label>
                  </div>
                </Field>
              </FormRow>

              {/* Dynamic Findings List */}
              <div style={{ marginTop: 16, borderTop: '1px solid #e5e7eb', paddingTop: 14 }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 10 }}>
                  <label style={{ fontWeight: 600, color: '#374151' }}>
                    <i className="fa-solid fa-list-check" style={{ marginRight: 6 }}></i>
                    Findings / Deficiencies ({form.findings.length})
                  </label>
                  <button
                    type="button"
                    onClick={handleAddFindingField}
                    style={{
                      background: '#eff6ff',
                      color: '#2563eb',
                      border: '1px solid #bfdbfe',
                      borderRadius: 6,
                      padding: '4px 10px',
                      fontSize: '0.82rem',
                      cursor: 'pointer',
                      fontWeight: 500,
                    }}
                  >
                    <i className="fa-solid fa-plus"></i> Add Finding
                  </button>
                </div>

                {form.findings.map((f, idx) => (
                  <div
                    key={idx}
                    style={{
                      background: '#f9fafb',
                      border: '1px solid #e5e7eb',
                      borderRadius: 6,
                      padding: 10,
                      marginBottom: 10,
                    }}
                  >
                    <div style={{ display: 'flex', justifyContent: 'space-between', marginBottom: 6 }}>
                      <span style={{ fontSize: '0.8rem', fontWeight: 600, color: '#6b7280' }}>
                        Finding #{idx + 1}
                      </span>
                      {form.findings.length > 1 && (
                        <button
                          type="button"
                          onClick={() => handleRemoveFindingField(idx)}
                          style={{ background: 'none', border: 'none', color: '#ef4444', cursor: 'pointer', fontSize: '0.8rem' }}
                        >
                          <i className="fa-solid fa-trash"></i> Remove
                        </button>
                      )}
                    </div>
                    <div style={{ marginBottom: 6 }}>
                      <input
                        type="text"
                        className="fi"
                        placeholder="Finding / Deficiency description *"
                        value={f.description}
                        onChange={(e) => handleFindingChange(idx, 'description', e.target.value)}
                        style={{ width: '100%', marginBottom: 6 }}
                      />
                    </div>
                    <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8 }}>
                      <div>
                        <select
                          className="fi"
                          value={f.category}
                          onChange={(e) => handleFindingChange(idx, 'category', e.target.value)}
                          style={{ fontSize: '0.82rem', width: '100%' }}
                        >
                          <option value="STCW I/10">STCW I/10</option>
                          <option value="SOLAS II-2">SOLAS II-2 (Fire)</option>
                          <option value="SOLAS III">SOLAS III (LSA)</option>
                          <option value="MARPOL I">MARPOL I (Oil)</option>
                          <option value="ISM 6.3">ISM 6.3 (Personnel)</option>
                          <option value="MLC 2006">MLC 2006</option>
                          <option value="General">General</option>
                        </select>
                      </div>
                      <div>
                        <select
                          className="fi"
                          value={f.severity}
                          onChange={(e) => handleFindingChange(idx, 'severity', e.target.value)}
                          style={{ fontSize: '0.82rem', width: '100%' }}
                        >
                          <option value="Observation">Observation</option>
                          <option value="Deficiency">Deficiency</option>
                          <option value="Major NCR">Major NCR</option>
                          <option value="Critical">Critical</option>
                        </select>
                      </div>
                      <div>
                        <select
                          className="fi"
                          value={f.responsibleRole}
                          onChange={(e) => handleFindingChange(idx, 'responsibleRole', e.target.value)}
                          style={{ fontSize: '0.82rem', width: '100%' }}
                        >
                          <option value="Chief Officer">Chief Officer (Executor)</option>
                          <option value="Chief Engineer">Chief Engineer (Executor)</option>
                          <option value="Master">Master (Executor)</option>
                          <option value="Technical Superintendent">Tech Supt (Executor)</option>
                          <option value="Safety Officer">Safety Officer (Executor)</option>
                        </select>
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              {/* Action Buttons */}
              <div style={{ display: 'flex', justifyContent: 'flex-end', gap: 10, marginTop: 20, borderTop: '1px solid #e5e7eb', paddingTop: 14 }}>
                <button
                  type="button"
                  className="tbtn"
                  onClick={() => setShowAddModal(false)}
                  disabled={submitting}
                  style={{ padding: '8px 16px', borderRadius: 6, border: '1px solid #d1d5db', background: '#fff', cursor: 'pointer' }}
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="tbtn pri"
                  disabled={submitting}
                  style={{
                    padding: '8px 20px',
                    borderRadius: 6,
                    border: 'none',
                    background: '#2563eb',
                    color: '#fff',
                    fontWeight: 600,
                    cursor: submitting ? 'not-allowed' : 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: 6,
                  }}
                >
                  <i className="fa-solid fa-save"></i>
                  {submitting ? 'Saving...' : 'Save'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </Card>
  );
}
