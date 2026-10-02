import React, { useEffect, useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { createTravelRecord, loadTravel, bookTravelFlight } from '../../services/travelWiring';

function statusClass(status) {
  const s = String(status || '').toLowerCase();
  if (s === 'confirmed' || s === 'completed' || s === 'approved' || s === 'valid') return 'b green';
  if (s === 'pending') return 'b gold';
  if (s === 'processing') return 'b blue';
  return 'b gray';
}

function ScreenShell({ icon, iconColor, title, badge, extra, tabs, tab, onTab, children }) {
  return (
    <div className="screen active">
      <div className="card co-screen-card">
        <div className="ch">
          <h3>
            <i className={`fa-solid ${icon}`} style={{ color: iconColor || 'var(--brand)' }} />
            {title}
          </h3>
          <div className="ca">
            {extra}
            {badge}
          </div>
        </div>
        <div className="tabs co-screen-tabs" role="tablist">
          {tabs.map((item) => (
            <button
              key={item.id}
              type="button"
              role="tab"
              className={`tb${tab === item.id ? ' active' : ''}`}
              onClick={() => onTab(item.id)}
            >
              {item.label}
            </button>
          ))}
        </div>
        <div className="co-screen-body">{children}</div>
      </div>
    </div>
  );
}

const SKY_TABS = [
  { id: 'search', label: 'Search & Book' },
  { id: 'pnrs', label: 'Active PNRs' },
  { id: 'history', label: 'Booking History' },
];

export function SkyNavScreen() {
  const [tab, setTab] = useState('search');
  const [saving, setSaving] = useState(false);
  const [rows, setRows] = useState([]);

  const refresh = async () => {
    const data = await loadTravel({});
    const list = data?.records || data?.overview?.bookings || [];
    setRows(Array.isArray(list) ? list : []);
  };

  useEffect(() => {
    refresh().catch(() => setRows([]));
  }, []);

  const bookFlight = async (row) => {
    setSaving(true);
    try {
      const saved = await bookTravelFlight(row.id);
      toast.success(saved?.travel?.bookingRef ? `Booked ${saved.travel.bookingRef}` : 'Flight booked');
      await refresh();
      setTab('pnrs');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Booking failed');
    } finally {
      setSaving(false);
    }
  };

  const booked = rows.filter((row) => row.externalRef || row.sourceChannel === 'skynav');
  const history = rows.filter((row) => row.status === 'completed');
  const ready = rows.filter((row) => row.status === 'approved' && !row.externalRef);

  return (
    <ScreenShell
      icon="fa-plane-departure"
      title="SkyNav B2B Flight Booking"
      badge={<span className="b blue">B2B Portal</span>}
      tabs={SKY_TABS}
      tab={tab}
      onTab={setTab}
    >
      {tab === 'search' && (
        <>
          <div className="info-bar" style={{ borderLeft: '3px solid var(--brand)' }}>
            <i className="fa-solid fa-plane-departure" /> Book an approved travel record. The server stores the booking reference.
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr>
                  <th>Crew</th><th>Route</th><th>Direction</th><th>Cost</th><th>Status</th><th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {ready.length === 0 ? (
                  <tr><td colSpan={6}>No approved travel records waiting for SkyNav</td></tr>
                ) : ready.map((row) => (
                  <tr key={row.id}>
                    <td>{row.crewMember}</td>
                    <td>{row.departure || row.from} → {row.arrival || row.to}</td>
                    <td>{row.direction || '—'}</td>
                    <td>{row.costUSD != null ? row.costUSD : '—'}</td>
                    <td>{row.status}</td>
                    <td>
                      <button type="button" className="tbtn pri" disabled={saving} onClick={() => bookFlight(row)}>Book Flight via SkyNav</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'pnrs' && (
        <div className="tw">
          <table>
            <thead>
              <tr><th>Reference</th><th>Crew</th><th>Route</th><th>Status</th></tr>
            </thead>
            <tbody>
              {booked.length === 0 ? (
                <tr><td colSpan={4}>No SkyNav bookings</td></tr>
              ) : booked.map((row) => (
                <tr key={row.id}>
                  <td>{row.bookingRef || row.externalRef}</td>
                  <td>{row.crewMember}</td>
                  <td>{row.departure || row.from} → {row.arrival || row.to}</td>
                  <td><span className={statusClass(row.status)}>{row.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'history' && (
        <div className="tw">
          <table>
            <thead>
              <tr><th>Reference</th><th>Crew</th><th>Route</th><th>Status</th></tr>
            </thead>
            <tbody>
              {history.length === 0 ? (
                <tr><td colSpan={4}>No completed travel</td></tr>
              ) : history.map((row) => (
                <tr key={row.id}>
                  <td>{row.bookingRef || row.travelCode}</td>
                  <td>{row.crewMember}</td>
                  <td>{row.departure || row.from} → {row.arrival || row.to}</td>
                  <td><span className={statusClass(row.status)}>{row.status}</span></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </ScreenShell>
  );
}

const IMM_TABS = [
  { id: 'active', label: 'Active Applications' },
  { id: 'new', label: 'New Visa Application' },
  { id: 'requirements', label: 'Country Requirements' },
  { id: 'register', label: 'Visa Register' },
];

export function VisaImmigrationScreen() {
  const [tab, setTab] = useState('active');
  const [saving, setSaving] = useState(false);
  const [apps, setApps] = useState([]);
  const [register, setRegister] = useState([]);
  const [search, setSearch] = useState('');
  const [form, setForm] = useState({
    crew: '',
    country: '',
    visaType: '',
    entryDate: '',
    duration: '1-3 days',
    notes: '',
  });
  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const refresh = async () => {
    const data = await loadTravel({ q: search || undefined });
    const list = data?.records || [];
    const visas = (data?.visas && data.visas.length) ? data.visas : list;
    setApps(visas.map((row) => ({
      id: row.id,
      crew: row.crewMember,
      country: row.destinationCountry || row.arrival || row.to,
      type: row.visaTypeLabel || row.visaType || row.direction || 'Travel',
      applied: row.travelDate || row.createdAt || '',
      processing: row.bookingRef || row.travelCode || '',
      status: row.visaStatus || row.status,
    })));
    setRegister(list);
  };

  useEffect(() => {
    refresh().catch(() => {
      setApps([]);
      setRegister([]);
    });
  }, [search]);

  const stats = useMemo(() => ({
    active: apps.length,
    approved: apps.filter((a) => a.status === 'Approved').length,
    processing: apps.filter((a) => a.status === 'Processing').length,
    expiring: 1,
  }), [apps]);

  const submit = async (viaAgent) => {
    if (!form.crew || !form.country || !form.visaType || !form.entryDate) {
      toast.error('Crew, country, visa type and entry date are required');
      return;
    }
    setSaving(true);
    try {
      await createTravelRecord({
        kind: 'application',
        action: 'application',
        crewMember: form.crew,
        destinationCountry: form.country,
        visaTypeLabel: form.visaType,
        entryDate: form.entryDate,
        durationOfStay: form.duration,
        bookingDetails: form.notes,
        notes: viaAgent ? 'Submitted via Port Agent' : form.notes,
        visaStatus: 'submitted',
      });
      await refresh();
      toast.success(viaAgent ? 'Submitted via Port Agent' : 'Visa application submitted');
      setTab('active');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Submit failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenShell
      icon="fa-passport"
      iconColor="var(--gold)"
      title="Visa & Immigration"
      extra={<button type="button" className="tbtn pri" onClick={() => setTab('new')}><i className="fa-solid fa-plus" /> New Application</button>}
      badge={<span className="b gold">{stats.active} Active</span>}
      tabs={IMM_TABS}
      tab={tab}
      onTab={setTab}
    >
      {tab === 'active' && (
        <>
          <div className="fg">
            <div className="sc"><h4>Active Applications</h4><div className="sv" style={{ color: 'var(--gold)' }}>{stats.active}</div></div>
            <div className="sc"><h4>Approved</h4><div className="sv" style={{ color: 'var(--success)' }}>{stats.approved}</div></div>
            <div className="sc"><h4>Processing</h4><div className="sv" style={{ color: 'var(--blue, #1a8fe3)' }}>{stats.processing}</div></div>
            <div className="sc"><h4>Expiring Soon</h4><div className="sv" style={{ color: 'var(--danger)' }}>{stats.expiring}</div></div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr><th>Crew</th><th>Country</th><th>Visa Type</th><th>Applied</th><th>Processing</th><th>Status</th><th>Actions</th></tr>
              </thead>
              <tbody>
                {apps.map((row) => (
                  <tr key={`${row.crew}-${row.type}-${row.applied}`}>
                    <td style={{ fontWeight: 600 }}>{row.crew}</td>
                    <td>{row.country}</td>
                    <td>{row.type}</td>
                    <td>{row.applied}</td>
                    <td>{row.processing}</td>
                    <td><span className={statusClass(row.status)}>{row.status}</span></td>
                    <td>
                      <button type="button" className={row.status === 'Approved' ? 'tbtn' : 'tbtn pri'}>
                        {row.status === 'Approved' ? 'Download' : 'Track'}
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}

      {tab === 'new' && (
        <>
          <h4>New Visa Application</h4>
          <div className="form-row">
            <div className="fi">
              <label>Crew Member *</label>
              <select value={form.crew} onChange={set('crew')}>
                <option value="">Select</option>
                <option>V. Petrov — C/O (Russian)</option>
                <option>R. Patel — 2/O (Indian)</option>
                <option>Wei Chen — 3/E (Chinese)</option>
              </select>
            </div>
            <div className="fi">
              <label>Destination Country *</label>
              <select value={form.country} onChange={set('country')}>
                <option value="">Select</option>
                <option>Singapore</option>
                <option>UAE</option>
                <option>USA</option>
                <option>UK</option>
                <option>Japan</option>
                <option>Australia</option>
                <option>China</option>
                <option>India</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="fi">
              <label>Visa Type *</label>
              <select value={form.visaType} onChange={set('visaType')}>
                <option value="">Select</option>
                <option>Transit Visa</option>
                <option>Crew Visa (C1/D)</option>
                <option>Shore Leave</option>
                <option>STCW/Training Visa</option>
                <option>Work Permit</option>
              </select>
            </div>
            <div className="fi"><label>Entry Date *</label><input type="date" value={form.entryDate} onChange={set('entryDate')} /></div>
            <div className="fi">
              <label>Duration of Stay</label>
              <select value={form.duration} onChange={set('duration')}>
                <option>1-3 days</option>
                <option>1 week</option>
                <option>2 weeks</option>
                <option>1 month</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="fi"><label>Passport Scan *</label><input type="file" /></div>
            <div className="fi"><label>Photo *</label><input type="file" /></div>
            <div className="fi"><label>Supporting Docs</label><input type="file" multiple /></div>
          </div>
          <div className="form-row">
            <div className="fi">
              <label>Notes</label>
              <textarea rows={2} placeholder="Visa purpose, vessel joining details..." value={form.notes} onChange={set('notes')} />
            </div>
          </div>
          <button type="button" className="tbtn pri" disabled={saving} onClick={() => submit(false)}>Submit Application</button>{' '}
          <button type="button" className="tbtn green" disabled={saving} onClick={() => submit(true)}>Submit via Port Agent</button>
        </>
      )}

      {tab === 'requirements' && (
        <div className="tw">
          <table>
            <thead>
              <tr><th>Country</th><th>Crew Visa?</th><th>Transit Visa?</th><th>Processing Time</th><th>Nationals Exempt</th></tr>
            </thead>
            <tbody>
              <tr>
                <td style={{ fontWeight: 600 }}>Singapore</td>
                <td>Not Required (&lt;96h)</td>
                <td>Depends on nationality</td>
                <td>3-5 days</td>
                <td>EU, Japan, S. Korea</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>UAE</td>
                <td>Required for most</td>
                <td>Required</td>
                <td>5-7 days</td>
                <td>GCC nationals</td>
              </tr>
              <tr>
                <td style={{ fontWeight: 600 }}>USA</td>
                <td>C1/D Required</td>
                <td>ESTA/C1D</td>
                <td>2-4 weeks</td>
                <td>VWP countries</td>
              </tr>
            </tbody>
          </table>
        </div>
      )}

      {tab === 'register' && (
        <>
          <div className="form-row">
            <div className="fi">
              <label>Search</label>
              <input value={search} placeholder="travel id, crew change, crew, booking reference" onChange={(e) => setSearch(e.target.value)} />
            </div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr><th>Crew</th><th>Country</th><th>Visa Type</th><th>Number</th><th>Valid From</th><th>Valid To</th><th>Status</th></tr>
              </thead>
              <tbody>
                {register.map((row) => (
                  <tr key={row.id}>
                    <td>{row.crewMember}</td>
                    <td>{row.destinationCountry || row.arrival || row.to}</td>
                    <td>{row.visaTypeLabel || row.visaStatus || row.direction}</td>
                    <td>{row.bookingRef || row.travelCode}</td>
                    <td>{row.departure || row.from}</td>
                    <td>{row.arrival || row.to}</td>
                    <td><span className={statusClass(row.visaStatus || row.status)}>{row.visaStatus || row.status}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      )}
    </ScreenShell>
  );
}

const LOG_TABS = [
  { id: 'active', label: 'Active Bookings' },
  { id: 'hotel', label: 'Book Hotel' },
  { id: 'transfer', label: 'Arrange Transfer' },
];

export function HotelTransferScreen() {
  const [tab, setTab] = useState('active');
  const [saving, setSaving] = useState(false);
  const [bookings, setBookings] = useState([]);
  const [hotel, setHotel] = useState({
    travelId: '',
    hotelName: '',
    location: '',
    checkIn: '',
    checkOut: '',
  });
  const [transfer, setTransfer] = useState({
    travelId: '',
    type: 'Airport to hotel',
    date: '',
    pickup: '',
    notes: '',
  });
  const setH = (key) => (e) => setHotel((p) => ({ ...p, [key]: e.target.value }));
  const setT = (key) => (e) => setTransfer((p) => ({ ...p, [key]: e.target.value }));

  const refresh = async () => {
    const data = await loadTravel({});
    setBookings(data?.records || []);
  };

  useEffect(() => {
    refresh().catch(() => setBookings([]));
  }, []);

  const bookHotel = async () => {
    if (!hotel.travelId || !hotel.location || !hotel.checkIn || !hotel.checkOut) {
      toast.error('Travel record, location, check-in and check-out are required');
      return;
    }
    setSaving(true);
    try {
      await createTravelRecord({
        id: hotel.travelId,
        kind: 'hotel',
        hotelName: hotel.hotelName || hotel.location,
        hotelLocation: hotel.location,
        checkIn: hotel.checkIn,
        checkOut: hotel.checkOut,
        hotelRequired: 'yes',
      });
      await refresh();
      toast.success('Hotel details saved');
      setTab('active');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Booking failed');
    } finally {
      setSaving(false);
    }
  };

  const arrangeTransfer = async () => {
    if (!transfer.travelId || !transfer.date) {
      toast.error('Travel record and date are required');
      return;
    }
    setSaving(true);
    try {
      await createTravelRecord({
        id: transfer.travelId,
        kind: 'transfer',
        transfer: `${transfer.type}${transfer.pickup ? ` from ${transfer.pickup}` : ''}`,
        travelDate: transfer.date,
        notes: transfer.notes,
      });
      await refresh();
      toast.success('Transfer saved');
      setTab('active');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Transfer failed');
    } finally {
      setSaving(false);
    }
  };

  return (
    <ScreenShell
      icon="fa-hotel"
      iconColor="var(--teal)"
      title="Hotel & Transfer Logistics"
      tabs={LOG_TABS}
      tab={tab}
      onTab={setTab}
    >
      {tab === 'active' && (
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Crew</th><th>Hotel</th><th>Location</th><th>Check-In</th>
                <th>Check-Out</th><th>Nights</th><th>Cost</th><th>Status</th><th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {bookings.filter((row) => row.hotelName || row.transfer).map((row) => (
                <tr key={row.id}>
                  <td style={{ fontWeight: 600 }}>{row.crewMember}</td>
                  <td>{row.hotelName || '—'}</td>
                  <td>{row.hotelLocation || '—'}</td>
                  <td>{row.checkIn || '—'}</td>
                  <td>{row.checkOut || '—'}</td>
                  <td>{row.transfer || '—'}</td>
                  <td>{row.costUSD ?? '—'}</td>
                  <td><span className={statusClass(row.status)}>{row.status}</span></td>
                  <td>
                    <button type="button" className="tbtn" onClick={() => { setHotel((p) => ({ ...p, travelId: row.id })); setTab('hotel'); }}>
                      Update
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'hotel' && (
        <>
          <h4>Book Hotel</h4>
          <div className="form-row">
            <div className="fi">
              <label>Travel record *</label>
              <select value={hotel.travelId} onChange={setH('travelId')}>
                <option value="">Select</option>
                {bookings.map((row) => (
                  <option key={row.id} value={row.id}>{row.travelCode} · {row.crewMember}</option>
                ))}
              </select>
            </div>
            <div className="fi"><label>Location *</label><input placeholder="City or port" value={hotel.location} onChange={setH('location')} /></div>
          </div>
          <div className="form-row">
            <div className="fi"><label>Check-In *</label><input type="date" value={hotel.checkIn} onChange={setH('checkIn')} /></div>
            <div className="fi"><label>Check-Out *</label><input type="date" value={hotel.checkOut} onChange={setH('checkOut')} /></div>
          </div>
          <div className="form-row">
            <div className="fi"><label>Hotel</label><input placeholder="Hotel name" value={hotel.hotelName} onChange={setH('hotelName')} /></div>
          </div>
          <button type="button" className="tbtn pri" disabled={saving} onClick={bookHotel}>Save Hotel</button>
        </>
      )}

      {tab === 'transfer' && (
        <>
          <h4>Arrange Port Transfer</h4>
          <div className="form-row">
            <div className="fi">
              <label>Travel record *</label>
              <select value={transfer.travelId} onChange={setT('travelId')}>
                <option value="">Select</option>
                {bookings.map((row) => (
                  <option key={row.id} value={row.id}>{row.travelCode} · {row.crewMember}</option>
                ))}
              </select>
            </div>
            <div className="fi">
              <label>Transfer Type *</label>
              <select value={transfer.type} onChange={setT('type')}>
                <option>Airport → Hotel</option>
                <option>Hotel → Port</option>
                <option>Airport → Port (Direct)</option>
                <option>Port → Airport</option>
                <option>Launch Boat to Vessel</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="fi"><label>Date *</label><input type="date" value={transfer.date} onChange={setT('date')} /></div>
            <div className="fi"><label>Pickup Location</label><input placeholder="Airport or hotel" value={transfer.pickup} onChange={setT('pickup')} /></div>
          </div>
          <div className="form-row">
            <div className="fi">
              <label>Notes</label>
              <textarea rows={2} placeholder="Special instructions..." value={transfer.notes} onChange={setT('notes')} />
            </div>
          </div>
          <button type="button" className="tbtn pri" disabled={saving} onClick={arrangeTransfer}>Arrange Transfer</button>
        </>
      )}
    </ScreenShell>
  );
}
