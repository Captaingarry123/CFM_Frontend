import React, { useMemo, useState } from 'react';
import toast from 'react-hot-toast';
import { createTravelRecord } from '../../services/travelWiring';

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

const SAMPLE_FLIGHTS = [
  { flight: 'PR 501', route: 'MNL → SIN', depart: '08:00', arrive: '11:30', duration: '3h 30m', stops: 'Direct', fare: '$380', highlight: true },
  { flight: 'SQ 921', route: 'MNL → SIN', depart: '14:00', arrive: '17:30', duration: '3h 30m', stops: 'Direct', fare: '$420' },
  { flight: 'CX 712', route: 'MNL → SIN', depart: '10:30', arrive: '16:00', duration: '5h 30m', stops: '1 (HKG)', fare: '$310' },
];

const SEED_PNRS = [
  { pnr: 'XYZABC', crew: 'A. Kozlov', flight: 'PR 501', route: 'MNL → SIN', date: '01-Jun', status: 'Confirmed' },
  { pnr: 'DEFGHI', crew: 'R. Patel', flight: 'SQ 401', route: 'BOM → SIN', date: '30-May', status: 'Confirmed' },
];

const SEED_SKY_HISTORY = [
  { pnr: 'JKLMNO', crew: 'M. Cruz', route: 'MNL → SIN', date: '20-May', fare: '$680', status: 'Completed' },
  { pnr: 'PQRSTU', crew: 'P. Garcia', route: 'MNL → FUJ', date: '15-May', fare: '$1,200', status: 'Completed' },
];

export function SkyNavScreen() {
  const [tab, setTab] = useState('search');
  const [saving, setSaving] = useState(false);
  const [showResults, setShowResults] = useState(true);
  const [form, setForm] = useState({
    crew: 'A. Kozlov — C/O',
    tripType: 'One-Way',
    from: '',
    to: '',
    departure: '',
    returnDate: '',
    passengers: '1',
    class: 'Economy',
    airline: 'Any',
  });
  const [pnrs, setPnrs] = useState(SEED_PNRS);

  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

  const bookFlight = async (flight) => {
    setSaving(true);
    try {
      await createTravelRecord({
        kind: 'skynav',
        sourceChannel: 'skynav',
        crewMember: form.crew,
        from: form.from || 'MNL',
        to: form.to || 'SIN',
        travelDate: form.departure,
        class: form.class,
        airline: flight.flight,
        bookingDetails: `${flight.flight} ${flight.route} ${flight.fare}`,
      });
      const pnr = Math.random().toString(36).slice(2, 8).toUpperCase();
      setPnrs((list) => [
        { pnr, crew: form.crew.split('—')[0].trim(), flight: flight.flight, route: flight.route, date: form.departure || 'TBD', status: 'Confirmed' },
        ...list,
      ]);
      toast.success(`Booked ${flight.flight} · PNR ${pnr}`);
      setTab('pnrs');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Booking failed');
    } finally {
      setSaving(false);
    }
  };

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
            <i className="fa-solid fa-plane-departure" /> <strong>SkyNav B2B Portal</strong> — Corporate flight booking with negotiated rates. All bookings require Superintendent approval for amounts over $2,000.
          </div>
          <h4>Search Flights</h4>
          <div className="form-row">
            <div className="fi">
              <label>Crew Member(s) *</label>
              <select value={form.crew} onChange={set('crew')}>
                <option>A. Kozlov — C/O</option>
                <option>V. Petrov — C/O</option>
                <option>P. Garcia — 2/E</option>
                <option>R. Patel — 2/O</option>
              </select>
            </div>
            <div className="fi">
              <label>Trip Type</label>
              <select value={form.tripType} onChange={set('tripType')}>
                <option>One-Way</option>
                <option>Round Trip</option>
                <option>Multi-City</option>
              </select>
            </div>
          </div>
          <div className="form-row">
            <div className="fi"><label>From *</label><input placeholder="City or airport code (MNL)" value={form.from} onChange={set('from')} /></div>
            <div className="fi"><label>To *</label><input placeholder="City or airport code (SIN)" value={form.to} onChange={set('to')} /></div>
            <div className="fi"><label>Departure Date *</label><input type="date" value={form.departure} onChange={set('departure')} /></div>
            <div className="fi"><label>Return Date</label><input type="date" value={form.returnDate} onChange={set('returnDate')} /></div>
          </div>
          <div className="form-row">
            <div className="fi"><label>Passengers</label><input type="number" min="1" max="10" value={form.passengers} onChange={set('passengers')} /></div>
            <div className="fi">
              <label>Class</label>
              <select value={form.class} onChange={set('class')}>
                <option>Economy</option>
                <option>Premium Economy</option>
                <option>Business</option>
              </select>
            </div>
            <div className="fi">
              <label>Preferred Airline</label>
              <select value={form.airline} onChange={set('airline')}>
                <option>Any</option>
                <option>Singapore Airlines</option>
                <option>Philippine Airlines</option>
                <option>Emirates</option>
                <option>Qatar Airways</option>
                <option>Turkish Airlines</option>
              </select>
            </div>
          </div>
          <button type="button" className="tbtn pri" onClick={() => setShowResults(true)}>
            <i className="fa-solid fa-search" /> Search Flights
          </button>
          {showResults && (
            <>
              <h4 style={{ marginTop: 14 }}>Search Results (Sample)</h4>
              <div className="tw">
                <table>
                  <thead>
                    <tr>
                      <th>Flight</th><th>Route</th><th>Depart</th><th>Arrive</th>
                      <th>Duration</th><th>Stops</th><th>Fare (Corp)</th><th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {SAMPLE_FLIGHTS.map((row) => (
                      <tr key={row.flight} style={row.highlight ? { background: 'rgba(46,125,50,.06)' } : undefined}>
                        <td style={{ fontWeight: 600 }}>{row.flight}</td>
                        <td>{row.route}</td>
                        <td>{row.depart}</td>
                        <td>{row.arrive}</td>
                        <td>{row.duration}</td>
                        <td>{row.stops}</td>
                        <td style={{ color: row.highlight ? 'var(--success)' : 'inherit', fontWeight: 600 }}>{row.fare}</td>
                        <td>
                          <button type="button" className="tbtn pri" disabled={saving} onClick={() => bookFlight(row)}>Book</button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </>
          )}
        </>
      )}

      {tab === 'pnrs' && (
        <div className="tw">
          <table>
            <thead>
              <tr><th>PNR</th><th>Crew</th><th>Flight</th><th>Route</th><th>Date</th><th>Status</th><th>Actions</th></tr>
            </thead>
            <tbody>
              {pnrs.map((row) => (
                <tr key={row.pnr}>
                  <td style={{ fontWeight: 600, color: 'var(--brand)' }}>{row.pnr}</td>
                  <td style={{ fontWeight: 600 }}>{row.crew}</td>
                  <td>{row.flight}</td>
                  <td>{row.route}</td>
                  <td>{row.date}</td>
                  <td><span className={statusClass(row.status)}>{row.status}</span></td>
                  <td>
                    <button type="button" className="tbtn">View</button>{' '}
                    <button type="button" className="tbtn orange">Modify</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab === 'history' && (
        <>
          <div className="form-row">
            <div className="fi">
              <label>Period</label>
              <select defaultValue="Last 30 Days">
                <option>Last 30 Days</option>
                <option>Last 90 Days</option>
                <option>2026</option>
              </select>
            </div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr><th>PNR</th><th>Crew</th><th>Route</th><th>Date</th><th>Fare</th><th>Status</th></tr>
              </thead>
              <tbody>
                {SEED_SKY_HISTORY.map((row) => (
                  <tr key={row.pnr}>
                    <td>{row.pnr}</td>
                    <td>{row.crew}</td>
                    <td>{row.route}</td>
                    <td>{row.date}</td>
                    <td>{row.fare}</td>
                    <td><span className={statusClass(row.status)}>{row.status}</span></td>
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

const IMM_TABS = [
  { id: 'active', label: 'Active Applications' },
  { id: 'new', label: 'New Visa Application' },
  { id: 'requirements', label: 'Country Requirements' },
  { id: 'register', label: 'Visa Register' },
];

const SEED_APPS = [
  { crew: 'V. Petrov', country: 'Singapore', type: 'Transit', applied: '20-May', processing: '3-5 days', status: 'Processing' },
  { crew: 'R. Patel', country: 'Singapore', type: 'Transit', applied: '20-May', processing: '3-5 days', status: 'Processing' },
  { crew: 'M. Santos', country: 'Singapore', type: 'STCW', applied: '18-May', processing: '5-7 days', status: 'Approved' },
];

const SEED_REGISTER = [
  { crew: 'Capt. J. Smith', country: 'UAE', type: 'Transit', number: 'UAE-TV-2026-112', from: '01-Jan-2026', to: '31-Dec-2026', status: 'Valid' },
  { crew: 'Capt. J. Smith', country: 'Singapore', type: 'STCW', number: 'SG-CW-2026-045', from: '15-Mar-2026', to: '15-Sep-2026', status: 'Valid' },
  { crew: 'Capt. J. Smith', country: 'USA', type: 'C1/D', number: 'US-CD-2024-789', from: '10-May-2024', to: '10-May-2029', status: 'Valid' },
];

export function VisaImmigrationScreen() {
  const [tab, setTab] = useState('active');
  const [saving, setSaving] = useState(false);
  const [apps, setApps] = useState(SEED_APPS);
  const [form, setForm] = useState({
    crew: '',
    country: '',
    visaType: '',
    entryDate: '',
    duration: '1-3 days',
    notes: '',
  });
  const set = (key) => (e) => setForm((p) => ({ ...p, [key]: e.target.value }));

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
      });
      setApps((list) => [
        { crew: form.crew.split('—')[0].trim(), country: form.country, type: form.visaType, applied: 'Today', processing: '3-5 days', status: 'Processing' },
        ...list,
      ]);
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
              <label>Crew</label>
              <select defaultValue="All"><option>All</option></select>
            </div>
          </div>
          <div className="tw">
            <table>
              <thead>
                <tr><th>Crew</th><th>Country</th><th>Visa Type</th><th>Number</th><th>Valid From</th><th>Valid To</th><th>Status</th></tr>
              </thead>
              <tbody>
                {SEED_REGISTER.map((row) => (
                  <tr key={row.number}>
                    <td>{row.crew}</td>
                    <td>{row.country}</td>
                    <td>{row.type}</td>
                    <td>{row.number}</td>
                    <td>{row.from}</td>
                    <td>{row.to}</td>
                    <td><span className={statusClass(row.status)}>{row.status}</span></td>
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

const SEED_HOTELS = [
  { crew: 'A. Kozlov', hotel: 'Marina Bay Hotel', location: 'Singapore', checkIn: '01-Jun', checkOut: '02-Jun', nights: 1, cost: '$120', status: 'Confirmed' },
  { crew: 'V. Petrov', hotel: 'TBD', location: 'Singapore', checkIn: '02-Jun', checkOut: '03-Jun', nights: 1, cost: '—', status: 'Pending' },
];

export function HotelTransferScreen() {
  const [tab, setTab] = useState('active');
  const [saving, setSaving] = useState(false);
  const [bookings, setBookings] = useState(SEED_HOTELS);
  const [hotel, setHotel] = useState({
    crew: 'V. Petrov — C/O',
    city: '',
    checkIn: '',
    checkOut: '',
    rooms: '1',
    preferred: '',
    budget: 'Standard ($80-120)',
  });
  const [transfer, setTransfer] = useState({
    crew: 'A. Kozlov',
    type: 'Airport → Hotel',
    date: '',
    time: '',
    pickup: '',
    arrangedBy: 'Port Agent',
    notes: '',
  });
  const setH = (key) => (e) => setHotel((p) => ({ ...p, [key]: e.target.value }));
  const setT = (key) => (e) => setTransfer((p) => ({ ...p, [key]: e.target.value }));

  const bookHotel = async () => {
    if (!hotel.city || !hotel.checkIn || !hotel.checkOut) {
      toast.error('City, check-in and check-out are required');
      return;
    }
    setSaving(true);
    try {
      await createTravelRecord({
        kind: 'booking',
        travelType: 'Hotel',
        crewMember: hotel.crew,
        from: hotel.city,
        to: hotel.city,
        travelDate: hotel.checkIn,
        bookingDetails: `${hotel.preferred || 'Hotel'} · ${hotel.rooms} room(s) · ${hotel.budget}`,
      });
      setBookings((list) => [
        {
          crew: hotel.crew.split('—')[0].trim(),
          hotel: hotel.preferred || 'Requested',
          location: hotel.city,
          checkIn: hotel.checkIn,
          checkOut: hotel.checkOut,
          nights: 1,
          cost: '—',
          status: 'Pending',
        },
        ...list,
      ]);
      toast.success('Hotel booking requested');
      setTab('active');
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Booking failed');
    } finally {
      setSaving(false);
    }
  };

  const arrangeTransfer = async () => {
    if (!transfer.date || !transfer.time) {
      toast.error('Date and time are required');
      return;
    }
    setSaving(true);
    try {
      await createTravelRecord({
        kind: 'booking',
        travelType: 'Transfer',
        crewMember: transfer.crew,
        travelDate: transfer.date,
        from: transfer.pickup,
        bookingDetails: `${transfer.type} at ${transfer.time} · ${transfer.arrangedBy}`,
        notes: transfer.notes,
      });
      toast.success('Transfer arranged');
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
              {bookings.map((row) => (
                <tr key={`${row.crew}-${row.checkIn}`}>
                  <td style={{ fontWeight: 600 }}>{row.crew}</td>
                  <td>{row.hotel}</td>
                  <td>{row.location}</td>
                  <td>{row.checkIn}</td>
                  <td>{row.checkOut}</td>
                  <td>{row.nights}</td>
                  <td>{row.cost}</td>
                  <td><span className={statusClass(row.status)}>{row.status}</span></td>
                  <td>
                    <button
                      type="button"
                      className={row.status === 'Pending' ? 'tbtn pri' : 'tbtn'}
                      onClick={() => row.status === 'Pending' && setTab('hotel')}
                    >
                      {row.status === 'Pending' ? 'Book Now' : 'View'}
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
              <label>Crew Member(s) *</label>
              <select value={hotel.crew} onChange={setH('crew')}>
                <option>V. Petrov — C/O</option>
                <option>A. Kozlov — C/O</option>
              </select>
            </div>
            <div className="fi"><label>City *</label><input placeholder="e.g. Singapore, Fujairah" value={hotel.city} onChange={setH('city')} /></div>
          </div>
          <div className="form-row">
            <div className="fi"><label>Check-In *</label><input type="date" value={hotel.checkIn} onChange={setH('checkIn')} /></div>
            <div className="fi"><label>Check-Out *</label><input type="date" value={hotel.checkOut} onChange={setH('checkOut')} /></div>
            <div className="fi"><label>Rooms *</label><input type="number" min="1" value={hotel.rooms} onChange={setH('rooms')} /></div>
          </div>
          <div className="form-row">
            <div className="fi"><label>Preferred Hotel</label><input placeholder="Hotel name or any" value={hotel.preferred} onChange={setH('preferred')} /></div>
            <div className="fi">
              <label>Budget per Night</label>
              <select value={hotel.budget} onChange={setH('budget')}>
                <option>Standard ($80-120)</option>
                <option>Mid-Range ($120-180)</option>
                <option>Premium ($180+) — Approval Needed</option>
              </select>
            </div>
          </div>
          <button type="button" className="tbtn pri" disabled={saving} onClick={bookHotel}>Book Hotel</button>{' '}
          <button type="button" className="tbtn" onClick={() => toast.success('Options requested')}>Request Options</button>
        </>
      )}

      {tab === 'transfer' && (
        <>
          <h4>Arrange Port Transfer</h4>
          <div className="form-row">
            <div className="fi">
              <label>Crew Member(s) *</label>
              <select value={transfer.crew} onChange={setT('crew')}>
                <option>A. Kozlov</option>
                <option>V. Petrov</option>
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
            <div className="fi"><label>Time *</label><input type="time" value={transfer.time} onChange={setT('time')} /></div>
            <div className="fi"><label>Pickup Location</label><input placeholder="e.g. Changi Airport T1" value={transfer.pickup} onChange={setT('pickup')} /></div>
          </div>
          <div className="form-row">
            <div className="fi">
              <label>Arranged By</label>
              <select value={transfer.arrangedBy} onChange={setT('arrangedBy')}>
                <option>Port Agent</option>
                <option>Company</option>
                <option>Self-Arranged</option>
              </select>
            </div>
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
