/**
 * STEP 20 — Shared Travel, Visa & Logistics screen
 *
 * Used by: Officer, Coordinator (write),
 * Crew Manager, Crew Superintendent, Senior Officer, Master (read)
 *
 * Overview / Visa & Documents / OTB / Transit / Ticket / Hotel / Itinerary Builder
 *   → GET /api/travel
 * Active Travel → GET /api/travel?status=active
 * Pending Approvals → GET /api/travel?status=pending
 * Budget Allocation → GET /api/travel?page=&limit=
 * History → GET /api/travel?includeHistory=true
 * New Booking / Entry Permits / Application / SkyNav / Issued Itineraries
 *   → POST /api/travel
 */
import React, { useCallback, useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import ScreenTabs from '../shared/ScreenTabs';
import useLiveSocketRefresh from '../../hooks/useLiveSocketRefresh';
import { TRAVEL_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS } from '../../services/socket';
import LiveSocketBadge from '../common/LiveSocketBadge';
import {
  loadTravel,
  createTravelRecord,
  submitTravelBooking,
  bookTravelFlight,
  formatDate,
  statusTone,
  statusLabel,
  routeOf,
  costOf,
} from '../../services/travelWiring';

const FULL_SECTIONS = [
  { id: 'overview', label: 'Overview' },
  { id: 'booking', label: 'New Booking' },
  { id: 'active', label: 'Active Travel' },
  { id: 'visa', label: 'Visa & Documents' },
  { id: 'immigration', label: 'Immigration & Visas' },
  { id: 'approvals', label: 'Travel Approvals' },
  { id: 'skynav', label: 'SkyNav Book Flight' },
  { id: 'itinerary', label: 'Crew Itinerary Builder' },
  { id: 'issued', label: 'Issued Itineraries' },
  { id: 'history', label: 'History' },
];

/** Same tabs as Crewing Assistant → Travel Coordination. */
const ASSISTANT_SECTIONS = [
  { id: 'active', label: 'Active Bookings' },
  { id: 'booking', label: 'Book Travel' },
  { id: 'itinerary', label: 'Crew Itinerary Builder' },
  { id: 'issued', label: 'Issued Itineraries' },
  { id: 'history', label: 'History' },
];

const emptyLogistics = {
  crewChangeId: '',
  crewMemberId: '',
  direction: 'joining',
  departure: '',
  arrival: '',
  bookingRef: '',
  carrier: '',
  costUSD: '',
  visaStatus: '',
};

const emptyVisa = {
  crewMember: '',
  destinationCountry: '',
  visaTypeLabel: 'Transit Visa',
  entryDate: '',
  durationOfStay: '',
  bookingDetails: '',
};

const emptyItinerary = {
  crewMember: '',
  travelDate: '',
  from: '',
  to: '',
  itineraryType: 'Joining — Home to Vessel/Platform',
  vesselName: '',
  bookingDetails: '',
  pickupAddress: '',
  pickupDate: '',
  pickupTime: '',
  pickupArrangedBy: 'Company — Will send vehicle',
  driverName: '',
  driverContact: '',
  vehicleNumber: '',
  leg1Airline: 'Air India',
  leg1FlightNo: '',
  leg1Pnr: '',
  leg1DepAirport: '',
  leg1DepDate: '',
  leg1DepTime: '',
  leg1ArrAirport: '',
  destPickupBy: 'Port Agent',
  portAgentName: '',
  portAgentContact: '',
  meetingPoint: '',
  accommodationRequired: 'Yes — Hotel',
  accommodationName: '',
  boardingDate: '',
  boardingTime: '',
  specialInstructions: '',
};

function Badge({ tone = 'gy', children }) {
  const colors = {
    gn: { bg: 'rgba(34,197,94,.15)', color: '#16a34a' },
    yl: { bg: 'rgba(234,179,8,.15)', color: '#ca8a04' },
    rd: { bg: 'rgba(239,68,68,.15)', color: '#dc2626' },
    bl: { bg: 'rgba(59,130,246,.15)', color: '#2563eb' },
    gy: { bg: 'rgba(148,163,184,.2)', color: 'var(--text2, #64748b)' },
  };
  const c = colors[tone] || colors.gy;
  return (
    <span
      style={{
        display: 'inline-block',
        padding: '2px 8px',
        borderRadius: 4,
        fontSize: 11,
        fontWeight: 600,
        background: c.bg,
        color: c.color,
      }}
    >
      {children}
    </span>
  );
}

function Btn({ tone = 's', icon, disabled, onClick, children }) {
  const styles = {
    p: { background: 'var(--brand, #2563eb)', color: '#fff', border: 'none' },
    s: { background: 'transparent', color: 'inherit', border: '1px solid var(--border, #cbd5e1)' },
  };
  const s = styles[tone] || styles.s;
  return (
    <button
      type="button"
      disabled={disabled}
      onClick={onClick}
      style={{
        ...s,
        padding: '8px 14px',
        borderRadius: 6,
        fontSize: 13,
        fontWeight: 600,
        cursor: disabled ? 'not-allowed' : 'pointer',
        opacity: disabled ? 0.55 : 1,
        display: 'inline-flex',
        alignItems: 'center',
        gap: 6,
      }}
    >
      {icon ? <i className={`fa-solid ${icon}`} /> : null}
      {children}
    </button>
  );
}

function Stat({ name, value, color }) {
  return (
    <div
      style={{
        flex: '1 1 140px',
        minWidth: 140,
        padding: '12px 14px',
        borderRadius: 8,
        border: '1px solid var(--border, #e2e8f0)',
        background: 'var(--card2, var(--card, #fff))',
        color: 'var(--text, inherit)',
      }}
    >
      <div style={{ fontSize: 11, color: 'var(--text2, #94a3b8)', fontWeight: 600 }}>{name}</div>
      <div style={{ fontSize: 22, fontWeight: 700, color: color || 'var(--text, inherit)', marginTop: 4 }}>{value}</div>
    </div>
  );
}

function Field({ label, children }) {
  return (
    <label style={{ display: 'flex', flexDirection: 'column', gap: 6, flex: '1 1 180px', minWidth: 160, fontSize: 12, fontWeight: 600, color: 'var(--text, inherit)' }}>
      {label}
      {children}
    </label>
  );
}

function inputStyle() {
  return {
    padding: '8px 10px',
    borderRadius: 6,
    border: '1px solid var(--border, #cbd5e1)',
    background: 'var(--card, #fff)',
    color: 'inherit',
    fontSize: 13,
    fontWeight: 400,
  };
}

function Table({ columns, rows, empty = 'No travel records' }) {
  return (
    <div className="tw" style={{ overflowX: 'auto' }}>
      <table style={{ width: '100%', borderCollapse: 'collapse', fontSize: 13, color: 'var(--text, inherit)' }}>
        <thead>
          <tr>
            {columns.map((col) => (
              <th
                key={col}
                style={{
                  textAlign: 'left',
                  padding: '8px 10px',
                  borderBottom: '1px solid var(--border, #e2e8f0)',
                  color: 'var(--text2, inherit)',
                  background: 'transparent',
                }}
              >
                {col}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.length ? (
            rows.map((row, i) => (
              <tr key={row.key || i}>
                {row.cells.map((cell, j) => (
                  <td
                    key={j}
                    style={{
                      padding: '8px 10px',
                      borderBottom: '1px solid var(--border, #e2e8f0)',
                      color: 'var(--text, inherit)',
                    }}
                  >
                    {cell}
                  </td>
                ))}
              </tr>
            ))
          ) : (
            <tr>
              <td colSpan={columns.length} style={{ padding: 16, color: 'var(--text2, inherit)' }}>
                {empty}
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

function itinerarySummary(form) {
  return [
    form.leg1Airline && form.leg1FlightNo ? `${form.leg1Airline} ${form.leg1FlightNo}` : '',
    form.leg1Pnr ? `PNR ${form.leg1Pnr}` : '',
    form.pickupAddress ? `Pickup: ${form.pickupAddress}` : '',
    form.portAgentName ? `Agent: ${form.portAgentName}` : '',
    form.accommodationName ? `Stay: ${form.accommodationName}` : '',
    form.bookingDetails,
  ].filter(Boolean).join(' · ');
}

function StepBox({ icon, title, children }) {
  return (
    <div
      style={{
        marginBottom: 12,
        padding: '14px 16px',
        borderRadius: 8,
        border: '1px solid var(--border, #e2e8f0)',
        background: 'var(--card2, var(--card, #fff))',
      }}
    >
      <h4 style={{ margin: '0 0 12px', display: 'flex', alignItems: 'center', gap: 8, fontSize: 13 }}>
        <i className={`fa-solid ${icon}`} style={{ color: 'var(--brand, #2563eb)' }} />
        {title}
      </h4>
      {children}
    </div>
  );
}

function travelRows(list = []) {
  return list.map((row) => ({
    key: row.id,
    cells: [
      row.travelCode || row.itineraryNo || '—',
      row.crewMember || '—',
      routeOf(row),
      formatDate(row.travelDate),
      row.bookingDetails || row.visaTypeLabel || row.itineraryType || '—',
      costOf(row),
      <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
    ],
  }));
}

export default function TravelLogisticsScreen({
  title = 'Travel, Visa & Logistics',
  subtitle = 'Travel bookings, approvals, and logistics across connected portals.',
  canWrite = false,
  initialSection,
  embedded = false,
  preset = 'full',
}) {
  const sections = preset === 'assistant' ? ASSISTANT_SECTIONS : FULL_SECTIONS;
  const [section, setSection] = useState(initialSection || sections[0]?.id || 'overview');
  const [immTab, setImmTab] = useState('otb');
  const [approvalTab, setApprovalTab] = useState('pending');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [bookingForm, setBookingForm] = useState(emptyLogistics);
  const [visaForm, setVisaForm] = useState(emptyVisa);
  const [search, setSearch] = useState('');
  const [itinForm, setItinForm] = useState(emptyItinerary);

  const queryForSection = useCallback((id, approval = approvalTab, term = search) => {
    const params = {};
    if (id === 'active') params.status = 'active';
    if (id === 'history') {
      params.status = 'completed';
      params.includeHistory = true;
    }
    if (id === 'approvals' || id === 'approvals-budget') {
      if (approval === 'pending') params.status = 'pending';
      if (approval === 'budget') {
        params.page = 1;
        params.limit = 20;
      }
    }
    if (term) params.q = term;
    return params;
  }, [approvalTab, search]);

  const refresh = useCallback(async (id = section, approval = approvalTab) => {
    setLoading(true);
    try {
      const payload = await loadTravel(queryForSection(id, approval));
      setData(payload);
    } catch (err) {
      console.error('[Travel] load failed', err);
      toast.error(err.response?.data?.error || err.message || 'Failed to load travel');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [section, approvalTab, queryForSection]);

  useEffect(() => {
    refresh(section);
  }, [section, refresh]);

  const silentRefresh = useCallback(async () => {
    try {
      const payload = await loadTravel(queryForSection(section, approvalTab));
      setData(payload);
    } catch (err) {
      console.error('[Travel] silent refresh failed', err);
    }
  }, [section, approvalTab, queryForSection]);

  useLiveSocketRefresh(silentRefresh, TRAVEL_REFRESH_EVENTS, LIVE_REFRESH_DEBOUNCE_MS);

  useEffect(() => {
    const next = sections.some((s) => s.id === initialSection)
      ? initialSection
      : (sections[0]?.id || 'overview');
    setSection(next);
  }, [initialSection, sections]);

  const stats = data?.overview?.stats || {};
  const bookings = data?.overview?.bookings || data?.records || [];
  const active = (data?.active && data.active.length) ? data.active : bookings;
  const pending = data?.pending || [];
  const visas = data?.visas || data?.documents || [];
  const visaDocuments = visas.length ? visas : (data?.records || bookings);
  const otb = data?.otbLetters || [];
  const transit = data?.transitVisas || [];
  const permits = data?.entryPermits || [];
  const applications = data?.applications || [];
  const tickets = data?.ticketApprovals || pending;
  const hotels = data?.hotelApprovals || [];
  const budgetItems = data?.budget?.items || [];
  const itineraries = data?.itineraryBuilder?.records || data?.issuedItineraries || [];
  const issued = data?.issuedItineraries || [];
  const history = (data?.records && data.records.length) ? data.records : (data?.history || []);
  const skynav = data?.skynav || [];

  const handleSave = async (payload, successMessage) => {
    if (!canWrite) {
      toast.error('Not authorized to write Travel (403)');
      return;
    }
    setSaving(true);
    try {
      const saved = await createTravelRecord(payload);
      toast.success(saved?.message || successMessage || 'Travel record created');
      await refresh(section);
      return saved;
    } catch (err) {
      const status = err.response?.status;
      toast.error(
        status === 403
          ? 'Not authorized to write Travel (403)'
          : (err.response?.data?.error || err.message || 'Save failed')
      );
      return null;
    } finally {
      setSaving(false);
    }
  };

  const handleSubmitApproval = async (travelId) => {
    if (!canWrite || !travelId) return;
    setSaving(true);
    try {
      await submitTravelBooking(travelId);
      toast.success('Submitted for approval');
      await refresh(section);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Submit failed');
    } finally {
      setSaving(false);
    }
  };

  const handleBookFlight = async (travelId) => {
    if (!canWrite || !travelId) return;
    setSaving(true);
    try {
      const saved = await bookTravelFlight(travelId);
      toast.success(saved?.travel?.bookingRef ? `Booked ${saved.travel.bookingRef}` : 'Flight booked');
      await refresh(section);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Booking failed');
    } finally {
      setSaving(false);
    }
  };

  const visaSlice = useMemo(() => {
    if (immTab === 'otb') return otb;
    if (immTab === 'transit') return transit;
    if (immTab === 'permit') return permits;
    return applications;
  }, [immTab, otb, transit, permits, applications]);

  return (
    <div id="s-travel-logistics" style={{ padding: embedded ? 0 : '4px 0 24px', color: 'var(--text, inherit)' }}>
      {!embedded && (
        <div style={{ marginBottom: 14 }}>
          <h2 style={{ margin: 0, color: 'var(--text, inherit)' }}>{title}</h2>
          {subtitle ? (
            <div style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginTop: 4 }}>{subtitle}</div>
          ) : null}
        </div>
      )}

      <ScreenTabs
        tabs={sections}
        current={section}
        onChange={setSection}
        actions={<LiveSocketBadge compact />}
      />
      <div style={{ margin: '8px 0 12px' }}>
        <input
          style={inputStyle()}
          value={search}
          placeholder="Search travel id, crew change, crew, or booking reference"
          onChange={(e) => setSearch(e.target.value)}
        />
      </div>

      {loading && !data ? (
        <div className="card" style={{ padding: 20 }}>Loading travel records…</div>
      ) : (
        <>
          {section === 'overview' && (
            <div className="card">
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 16 }}>
                <Stat name="Active" value={stats.active || 0} color="var(--brand, #2563eb)" />
                <Stat name="Pending" value={stats.pending || 0} color="#ca8a04" />
                <Stat name="Visas" value={stats.visas || 0} />
                <Stat name="Itineraries" value={stats.itineraries || 0} />
              </div>
              <h3>Travel Overview</h3>
              <Table
                columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Booking details', 'Cost', 'Status']}
                rows={travelRows(bookings)}
                empty="No travel records yet"
              />
              {canWrite && bookings.filter((row) => row.status === 'pending' || row.status === 'rejected').map((row) => (
                <div key={row.id} style={{ marginTop: 8 }}>
                  <Btn tone="p" icon="fa-paper-plane" disabled={saving} onClick={() => handleSubmitApproval(row.id)}>
                    Submit for Approval · {row.travelCode || row.id}
                  </Btn>
                </div>
              ))}
              {canWrite && bookings.filter((row) => row.status === 'approved').map((row) => (
                <div key={`book-${row.id}`} style={{ marginTop: 8 }}>
                  <Btn tone="p" icon="fa-plane" disabled={saving} onClick={() => handleBookFlight(row.id)}>
                    Book Flight via SkyNav · {row.travelCode || row.id}
                  </Btn>
                </div>
              ))}
            </div>
          )}

          {section === 'booking' && (
            <div className="card">
              <h3>{preset === 'assistant' ? 'Book Travel' : 'New Booking'}</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>
                Save a booking against a crew change. Status stays pending until the server applies the approval rule.
              </p>
              <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
                <Field label="Crew change *">
                  <input style={inputStyle()} value={bookingForm.crewChangeId} onChange={(e) => setBookingForm((p) => ({ ...p, crewChangeId: e.target.value }))} placeholder="Crew change id" />
                </Field>
                <Field label="Crew member *">
                  <input style={inputStyle()} value={bookingForm.crewMemberId} onChange={(e) => setBookingForm((p) => ({ ...p, crewMemberId: e.target.value }))} placeholder="Crew member id" />
                </Field>
                <Field label="Direction *">
                  <select style={inputStyle()} value={bookingForm.direction} onChange={(e) => setBookingForm((p) => ({ ...p, direction: e.target.value }))}>
                    <option value="joining">Joining</option>
                    <option value="repatriation">Repatriation</option>
                    <option value="transfer">Transfer</option>
                    <option value="shore">Shore</option>
                  </select>
                </Field>
                <Field label="Departure *">
                  <input style={inputStyle()} value={bookingForm.departure} onChange={(e) => setBookingForm((p) => ({ ...p, departure: e.target.value }))} placeholder="Origin city / airport" />
                </Field>
                <Field label="Arrival *">
                  <input style={inputStyle()} value={bookingForm.arrival} onChange={(e) => setBookingForm((p) => ({ ...p, arrival: e.target.value }))} placeholder="Destination city / airport" />
                </Field>
                <Field label="Booking reference">
                  <input style={inputStyle()} value={bookingForm.bookingRef} onChange={(e) => setBookingForm((p) => ({ ...p, bookingRef: e.target.value }))} placeholder="Optional" />
                </Field>
                <Field label="Carrier">
                  <input style={inputStyle()} value={bookingForm.carrier} onChange={(e) => setBookingForm((p) => ({ ...p, carrier: e.target.value }))} placeholder="Airline" />
                </Field>
                <Field label="Cost USD">
                  <input style={inputStyle()} value={bookingForm.costUSD} onChange={(e) => setBookingForm((p) => ({ ...p, costUSD: e.target.value }))} placeholder="Amount" />
                </Field>
                <Field label="Visa status">
                  <select style={inputStyle()} value={bookingForm.visaStatus} onChange={(e) => setBookingForm((p) => ({ ...p, visaStatus: e.target.value }))}>
                    <option value="">—</option>
                    <option value="not_required">Not required</option>
                    <option value="pending">Pending</option>
                    <option value="submitted">Submitted</option>
                    <option value="approved">Approved</option>
                    <option value="issued">Issued</option>
                    <option value="rejected">Rejected</option>
                  </select>
                </Field>
              </div>
              {canWrite ? (
                <Btn
                  tone="p"
                  icon="fa-save"
                  disabled={saving}
                  onClick={async () => {
                    const saved = await handleSave({
                      kind: 'booking',
                      crewChangeId: bookingForm.crewChangeId,
                      crewMemberId: bookingForm.crewMemberId,
                      direction: bookingForm.direction,
                      departure: bookingForm.departure,
                      arrival: bookingForm.arrival,
                      ...(bookingForm.bookingRef ? { bookingRef: bookingForm.bookingRef } : {}),
                      ...(bookingForm.carrier ? { carrier: bookingForm.carrier } : {}),
                      ...(bookingForm.costUSD !== '' ? { costUSD: Number(bookingForm.costUSD) } : {}),
                      ...(bookingForm.visaStatus ? { visaStatus: bookingForm.visaStatus } : {}),
                    }, 'Travel record created');
                    if (saved?.travelId || saved?.travel?.id) setBookingForm(emptyLogistics);
                  }}
                >
                  Save
                </Btn>
              ) : (
                <p style={{ fontSize: 13, color: 'var(--text2, #64748b)' }}>Read-only. Crewing Officer creates bookings.</p>
              )}
            </div>
          )}

          {section === 'active' && (
            <div className="card">
              <h3>{preset === 'assistant' ? 'Active Bookings' : 'Active Travel'}</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>
                {preset === 'assistant'
                  ? 'Active flight, hotel, and transfer bookings for joining and leaving crew.'
                  : 'Currently active flight, hotel, and transfer bookings.'}
              </p>
              <Table
                columns={preset === 'assistant'
                  ? ['Ref', 'Crew Member', 'Route', 'Travel Date', 'Details', 'Status']
                  : ['Ref', 'Crew Member', 'Route', 'Travel date', 'Booking details', 'Cost', 'Status']}
                rows={preset === 'assistant'
                  ? active.map((row) => ({
                    key: row.id,
                    cells: [
                      row.travelCode || row.itineraryNo || '—',
                      row.crewMember || '—',
                      routeOf(row),
                      formatDate(row.travelDate),
                      row.bookingDetails || row.itineraryType || '—',
                      <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                    ],
                  }))
                  : travelRows(active)}
                empty="No active bookings"
              />
            </div>
          )}

          {section === 'visa' && (
            <div className="card">
              <h3>Visa & Documents</h3>
                            <Table
                columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Visa / details', 'Cost', 'Status']}
                rows={travelRows(visaDocuments)}
                empty="No visa records"
              />
            </div>
          )}

          {section === 'immigration' && (
            <div className="card">
              <h3>Immigration & Visas</h3>
              <ScreenTabs
                size="sm"
                tabs={[
                  { id: 'otb', label: 'OTB Letters' },
                  { id: 'transit', label: 'Transit Visas' },
                  { id: 'permit', label: 'Entry Permits' },
                  { id: 'application', label: 'New Application Form' },
                ]}
                current={immTab}
                onChange={(id) => {
                  setImmTab(id);
                  if (id === 'permit') {
                    setVisaForm((p) => ({ ...p, visaTypeLabel: 'Entry Permit' }));
                  }
                  if (id === 'application') {
                    setVisaForm((p) => ({ ...p, visaTypeLabel: 'Transit Visa' }));
                  }
                }}
              />
              <Table
                columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Details', 'Cost', 'Status']}
                rows={travelRows(visaSlice)}
                empty="No immigration records"
              />
              {(immTab === 'permit' || immTab === 'application') && canWrite && (
                <div style={{ marginTop: 16 }}>
                  <h4>{immTab === 'permit' ? 'Create Entry Permit' : 'New Application Form'}</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
                    <Field label="Crew Member">
                      <input style={inputStyle()} value={visaForm.crewMember} onChange={(e) => setVisaForm((p) => ({ ...p, crewMember: e.target.value }))} />
                    </Field>
                    <Field label="Destination country">
                      <input style={inputStyle()} value={visaForm.destinationCountry} onChange={(e) => setVisaForm((p) => ({ ...p, destinationCountry: e.target.value }))} />
                    </Field>
                    <Field label="Visa type">
                      <input style={inputStyle()} value={visaForm.visaTypeLabel} onChange={(e) => setVisaForm((p) => ({ ...p, visaTypeLabel: e.target.value }))} />
                    </Field>
                    <Field label="Entry date">
                      <input type="date" style={inputStyle()} value={visaForm.entryDate} onChange={(e) => setVisaForm((p) => ({ ...p, entryDate: e.target.value }))} />
                    </Field>
                    <Field label="Booking details">
                      <input style={inputStyle()} value={visaForm.bookingDetails} onChange={(e) => setVisaForm((p) => ({ ...p, bookingDetails: e.target.value }))} />
                    </Field>
                  </div>
                  <Btn
                    tone="p"
                    icon="fa-save"
                    disabled={saving}
                    onClick={() => handleSave(
                      {
                        kind: immTab === 'permit' ? 'entry_permit' : 'application',
                        action: immTab === 'permit' ? 'entry_permit' : 'application',
                        ...visaForm,
                      },
                      immTab === 'permit' ? 'Travel record updated' : 'Travel record created'
                    )}
                  >
                    {immTab === 'permit' ? 'Save Entry Permit' : 'Save Application'}
                  </Btn>
                </div>
              )}
            </div>
          )}

          {section === 'approvals' && (
            <div className="card">
              <h3>Travel Approvals</h3>
              <ScreenTabs
                size="sm"
                tabs={[
                  { id: 'pending', label: 'Pending Approvals' },
                  { id: 'tickets', label: 'Ticket Approvals' },
                  { id: 'hotels', label: 'Hotel Approvals' },
                  { id: 'budget', label: 'Budget Allocation' },
                ]}
                current={approvalTab}
                onChange={(id) => {
                  setApprovalTab(id);
                  refresh('approvals', id);
                }}
              />
              {approvalTab === 'pending' && (
                <>
                                    <Table columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Details', 'Cost', 'Status']} rows={travelRows(pending)} empty="No pending approvals" />
                </>
              )}
              {approvalTab === 'tickets' && (
                <>
                                    <Table columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Details', 'Cost', 'Status']} rows={travelRows(tickets)} empty="No ticket approvals" />
                </>
              )}
              {approvalTab === 'hotels' && (
                <>
                                    <Table columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Details', 'Cost', 'Status']} rows={travelRows(hotels)} empty="No hotel approvals" />
                </>
              )}
              {approvalTab === 'budget' && (
                <>
                                    <Table
                    columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Details', 'Allocated', 'Status']}
                    rows={(budgetItems || []).map((row) => ({
                      key: row.id,
                      cells: [
                        row.travelCode || '—',
                        row.crewMember || '—',
                        routeOf(row),
                        formatDate(row.travelDate),
                        row.bookingDetails || '—',
                        costOf(row),
                        <Badge key="st" tone={statusTone(row.status)}>{statusLabel(row.status)}</Badge>,
                      ],
                    }))}
                    empty="No budget rows"
                  />
                </>
              )}
            </div>
          )}

          {section === 'skynav' && (
            <div className="card">
              <h3>SkyNav Book Flight</h3>
              <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>
                Booking reference, carrier, and cost are saved by the server after SkyNav confirms the booking.
              </p>
              <Table columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Details', 'Cost', 'Status']} rows={travelRows(skynav)} empty="No SkyNav bookings" />
              {canWrite && bookings.filter((row) => row.status === 'approved' && !row.externalRef).map((row) => (
                <div key={row.id} style={{ marginTop: 8 }}>
                  <Btn tone="p" icon="fa-plane-departure" disabled={saving} onClick={() => handleBookFlight(row.id)}>
                    Book Flight via SkyNav · {row.crewMember || row.travelCode}
                  </Btn>
                </div>
              ))}
            </div>
          )}

          {section === 'itinerary' && (
            <div className="card">
              <h3>Crew Itinerary Builder</h3>
              {preset === 'assistant' ? (
                <>
                  <p style={{ color: 'var(--text2, #64748b)', fontSize: 13, marginBottom: 14 }}>
                    <strong>Door-to-Door Itinerary:</strong> Build a complete travel itinerary for crew — from home pickup to vessel/platform arrival. Once issued, the itinerary is visible on the Crew Self-Service Portal and shared with the Port Agent Portal for arrival coordination.
                  </p>
                  <StepBox icon="fa-user" title="Step 1 — Crew & Assignment Details">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                      <Field label="Crew Member">
                        <input style={inputStyle()} value={itinForm.crewMember} onChange={(e) => setItinForm((p) => ({ ...p, crewMember: e.target.value }))} placeholder="Crew name" />
                      </Field>
                      <Field label="Itinerary Type">
                        <select style={inputStyle()} value={itinForm.itineraryType} onChange={(e) => setItinForm((p) => ({ ...p, itineraryType: e.target.value }))}>
                          <option>Joining — Home to Vessel/Platform</option>
                          <option>Leaving — Vessel/Platform to Home</option>
                          <option>Emergency Repatriation</option>
                          <option>Medical Sign-off Travel</option>
                        </select>
                      </Field>
                      <Field label="Vessel / Platform">
                        <input style={inputStyle()} value={itinForm.vesselName} onChange={(e) => setItinForm((p) => ({ ...p, vesselName: e.target.value }))} placeholder="Vessel or platform" />
                      </Field>
                    </div>
                  </StepBox>
                  <StepBox icon="fa-house" title="Step 2 — Home Pickup">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                      <Field label="Pickup Address">
                        <textarea style={{ ...inputStyle(), minHeight: 64 }} placeholder="Full home address for pickup..." value={itinForm.pickupAddress} onChange={(e) => setItinForm((p) => ({ ...p, pickupAddress: e.target.value }))} />
                      </Field>
                      <Field label="Pickup Date">
                        <input type="date" style={inputStyle()} value={itinForm.pickupDate} onChange={(e) => setItinForm((p) => ({ ...p, pickupDate: e.target.value }))} />
                      </Field>
                      <Field label="Pickup Time">
                        <input type="time" style={inputStyle()} value={itinForm.pickupTime} onChange={(e) => setItinForm((p) => ({ ...p, pickupTime: e.target.value }))} />
                      </Field>
                      <Field label="Pickup Arranged By">
                        <select style={inputStyle()} value={itinForm.pickupArrangedBy} onChange={(e) => setItinForm((p) => ({ ...p, pickupArrangedBy: e.target.value }))}>
                          <option>Company — Will send vehicle</option>
                          <option>Manning Agent</option>
                          <option>Local Agent</option>
                          <option>Self-arrange / Taxi</option>
                          <option>Family drop</option>
                        </select>
                      </Field>
                      <Field label="Driver Name">
                        <input style={inputStyle()} value={itinForm.driverName} onChange={(e) => setItinForm((p) => ({ ...p, driverName: e.target.value }))} />
                      </Field>
                      <Field label="Driver Contact">
                        <input style={inputStyle()} value={itinForm.driverContact} onChange={(e) => setItinForm((p) => ({ ...p, driverContact: e.target.value }))} placeholder="+91 xxxxx xxxxx" />
                      </Field>
                      <Field label="Vehicle Number / Type">
                        <input style={inputStyle()} value={itinForm.vehicleNumber} onChange={(e) => setItinForm((p) => ({ ...p, vehicleNumber: e.target.value }))} placeholder="e.g. MH-02-AB-1234 / Sedan" />
                      </Field>
                    </div>
                  </StepBox>
                  <StepBox icon="fa-plane" title="Step 3 — Flight / Travel Details">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                      <Field label="Airline">
                        <select style={inputStyle()} value={itinForm.leg1Airline} onChange={(e) => setItinForm((p) => ({ ...p, leg1Airline: e.target.value }))}>
                          <option>Air India</option>
                          <option>Emirates</option>
                          <option>Singapore Airlines</option>
                          <option>IndiGo</option>
                          <option>Qatar Airways</option>
                          <option>Other</option>
                        </select>
                      </Field>
                      <Field label="Flight Number">
                        <input style={inputStyle()} value={itinForm.leg1FlightNo} onChange={(e) => setItinForm((p) => ({ ...p, leg1FlightNo: e.target.value }))} placeholder="e.g. AI-456" />
                      </Field>
                      <Field label="PNR / Booking Ref">
                        <input style={inputStyle()} value={itinForm.leg1Pnr} onChange={(e) => setItinForm((p) => ({ ...p, leg1Pnr: e.target.value }))} placeholder="e.g. ABC123" />
                      </Field>
                      <Field label="Departure Airport">
                        <input style={inputStyle()} value={itinForm.leg1DepAirport} onChange={(e) => setItinForm((p) => ({ ...p, leg1DepAirport: e.target.value }))} placeholder="e.g. Mumbai (BOM)" />
                      </Field>
                      <Field label="Departure Date">
                        <input type="date" style={inputStyle()} value={itinForm.leg1DepDate} onChange={(e) => setItinForm((p) => ({ ...p, leg1DepDate: e.target.value }))} />
                      </Field>
                      <Field label="Departure Time">
                        <input type="time" style={inputStyle()} value={itinForm.leg1DepTime} onChange={(e) => setItinForm((p) => ({ ...p, leg1DepTime: e.target.value }))} />
                      </Field>
                      <Field label="Arrival Airport">
                        <input style={inputStyle()} value={itinForm.leg1ArrAirport} onChange={(e) => setItinForm((p) => ({ ...p, leg1ArrAirport: e.target.value }))} placeholder="e.g. Singapore (SIN)" />
                      </Field>
                    </div>
                  </StepBox>
                  <StepBox icon="fa-map-location-dot" title="Step 4 — Arrival & Pickup at Destination">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                      <Field label="Pickup Arranged By">
                        <select style={inputStyle()} value={itinForm.destPickupBy} onChange={(e) => setItinForm((p) => ({ ...p, destPickupBy: e.target.value }))}>
                          <option>Port Agent</option>
                          <option>Company Driver</option>
                          <option>Hotel Shuttle</option>
                          <option>Self-arrange / Taxi</option>
                        </select>
                      </Field>
                      <Field label="Port Agent Name">
                        <input style={inputStyle()} value={itinForm.portAgentName} onChange={(e) => setItinForm((p) => ({ ...p, portAgentName: e.target.value }))} />
                      </Field>
                      <Field label="Port Agent Contact">
                        <input style={inputStyle()} value={itinForm.portAgentContact} onChange={(e) => setItinForm((p) => ({ ...p, portAgentContact: e.target.value }))} />
                      </Field>
                      <Field label="Meeting Point">
                        <input style={inputStyle()} value={itinForm.meetingPoint} onChange={(e) => setItinForm((p) => ({ ...p, meetingPoint: e.target.value }))} placeholder="e.g. Arrival Hall, Gate 3" />
                      </Field>
                    </div>
                  </StepBox>
                  <StepBox icon="fa-building" title="Step 5 — Accommodation">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                      <Field label="Accommodation Required">
                        <select style={inputStyle()} value={itinForm.accommodationRequired} onChange={(e) => setItinForm((p) => ({ ...p, accommodationRequired: e.target.value }))}>
                          <option>Yes — Company Shore House</option>
                          <option>Yes — Hotel</option>
                          <option>No — Direct to vessel</option>
                        </select>
                      </Field>
                      <Field label="Accommodation Name">
                        <input style={inputStyle()} value={itinForm.accommodationName} onChange={(e) => setItinForm((p) => ({ ...p, accommodationName: e.target.value }))} placeholder="Shore house / hotel name" />
                      </Field>
                    </div>
                  </StepBox>
                  <StepBox icon="fa-ship" title="Step 6 — Final Leg to Vessel / Platform">
                    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12 }}>
                      <Field label="Expected Boarding Date">
                        <input type="date" style={inputStyle()} value={itinForm.boardingDate} onChange={(e) => setItinForm((p) => ({ ...p, boardingDate: e.target.value }))} />
                      </Field>
                      <Field label="Expected Boarding Time">
                        <input type="time" style={inputStyle()} value={itinForm.boardingTime} onChange={(e) => setItinForm((p) => ({ ...p, boardingTime: e.target.value }))} />
                      </Field>
                      <Field label="Special Instructions">
                        <textarea style={{ ...inputStyle(), minHeight: 64 }} placeholder="Min documents, uniform, baggage notes..." value={itinForm.specialInstructions} onChange={(e) => setItinForm((p) => ({ ...p, specialInstructions: e.target.value }))} />
                      </Field>
                    </div>
                  </StepBox>
                  {canWrite ? (
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginTop: 8 }}>
                      <Btn
                        tone="p"
                        icon="fa-paper-plane"
                        disabled={saving}
                        onClick={() => handleSave({
                          kind: 'itinerary',
                          crewMember: itinForm.crewMember,
                          itineraryType: itinForm.itineraryType,
                          vesselName: itinForm.vesselName,
                          travelDate: itinForm.pickupDate || itinForm.leg1DepDate || itinForm.boardingDate,
                          from: itinForm.leg1DepAirport || itinForm.from,
                          to: itinForm.leg1ArrAirport || itinForm.vesselName,
                          airline: itinForm.leg1Airline,
                          pnr: itinForm.leg1Pnr,
                          hotelRequired: itinForm.accommodationRequired,
                          hotelName: itinForm.accommodationName,
                          transfer: itinForm.destPickupBy,
                          bookingDetails: itinerarySummary(itinForm),
                          notes: itinForm.specialInstructions,
                        }, 'Itinerary issued')}
                      >
                        Issue Itinerary
                      </Btn>
                      <Btn
                        icon="fa-floppy-disk"
                        disabled={saving}
                        onClick={() => handleSave({
                          kind: 'itinerary',
                          status: 'draft',
                          crewMember: itinForm.crewMember,
                          itineraryType: itinForm.itineraryType,
                          vesselName: itinForm.vesselName,
                          travelDate: itinForm.pickupDate || itinForm.leg1DepDate,
                          from: itinForm.leg1DepAirport,
                          to: itinForm.leg1ArrAirport || itinForm.vesselName,
                          bookingDetails: itinerarySummary(itinForm),
                          notes: itinForm.specialInstructions,
                        }, 'Draft saved')}
                      >
                        Save Draft
                      </Btn>
                    </div>
                  ) : (
                    <p style={{ fontSize: 13, color: 'var(--text2, #64748b)' }}>Read-only itinerary builder.</p>
                  )}
                </>
              ) : (
                <>
                  <p style={{ color: 'var(--text2, #64748b)', fontSize: 13 }}>View travel records shared across management portals.</p>
                  <Table columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Details', 'Cost', 'Status']} rows={travelRows(itineraries)} empty="No itineraries yet" />
                </>
              )}
            </div>
          )}

          {section === 'issued' && (
            <div className="card">
              <h3>Issued Itineraries</h3>
              <Table columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Details', 'Cost', 'Status']} rows={travelRows(issued)} empty="No issued itineraries" />
              {canWrite && (
                <div style={{ marginTop: 16 }}>
                  <h4>Issue itinerary</h4>
                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: 12, margin: '12px 0' }}>
                    <Field label="Crew Member">
                      <input style={inputStyle()} value={itinForm.crewMember} onChange={(e) => setItinForm((p) => ({ ...p, crewMember: e.target.value }))} />
                    </Field>
                    <Field label="Travel date">
                      <input type="date" style={inputStyle()} value={itinForm.travelDate} onChange={(e) => setItinForm((p) => ({ ...p, travelDate: e.target.value }))} />
                    </Field>
                    <Field label="From">
                      <input style={inputStyle()} value={itinForm.from} onChange={(e) => setItinForm((p) => ({ ...p, from: e.target.value }))} />
                    </Field>
                    <Field label="To">
                      <input style={inputStyle()} value={itinForm.to} onChange={(e) => setItinForm((p) => ({ ...p, to: e.target.value }))} />
                    </Field>
                    <Field label="Vessel">
                      <input style={inputStyle()} value={itinForm.vesselName} onChange={(e) => setItinForm((p) => ({ ...p, vesselName: e.target.value }))} />
                    </Field>
                    <Field label="Booking details">
                      <input style={inputStyle()} value={itinForm.bookingDetails} onChange={(e) => setItinForm((p) => ({ ...p, bookingDetails: e.target.value }))} />
                    </Field>
                  </div>
                  <Btn
                    tone="p"
                    icon="fa-paper-plane"
                    disabled={saving}
                    onClick={() => handleSave({ kind: 'itinerary', ...itinForm }, 'Travel record created')}
                  >
                    Issue Itinerary
                  </Btn>
                </div>
              )}
            </div>
          )}

          {section === 'history' && (
            <div className="card">
              <h3>History</h3>
                            <Table
                columns={['Ref', 'Crew Member', 'Route', 'Travel date', 'Details', 'Cost', 'Status']}
                rows={travelRows(history)}
                empty="No travel history"
              />
            </div>
          )}
        </>
      )}
    </div>
  );
}
