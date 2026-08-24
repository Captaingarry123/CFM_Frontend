import React, { useCallback, useEffect, useState } from 'react';
import SCREEN_REGISTRY from './screenRegistry';
import TrainingCompetencyScreen from '../../components/training/TrainingCompetencyScreen';
import CertificatesExpiryScreen from '../../components/certificates/CertificatesExpiryScreen';
import ComplianceReadinessScreen from '../../components/compliance/ComplianceReadinessScreen';
import ReportsAnalyticsScreen from '../../components/reports/ReportsAnalyticsScreen';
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
} from './CrewingAssistantPortal';
import {
  loadTravel,
  createTravelRecord,
  formatDate,
  statusTone,
  statusLabel,
  routeOf,
} from '../../services/travelWiring';
import toast from 'react-hot-toast';

const TRAVEL_TABS = ['Active Bookings', 'Book Travel', 'Crew Itinerary Builder', 'Issued Itineraries', 'History'];

const CREW_OPTIONS = [
  '2/E Ramesh K. — Joining MV Neptune',
  'AB D. Nair — Joining MV Horizon',
  'Fitter S. Rao — Joining MV Oceanic Star',
  '3/E P. Joshi — Joining Platform Alpha',
  'C/O V. Menon — Joining Platform Alpha',
  '3/O K. Iyer — Leaving MV Pacific Voyager',
  'Cook R. D\'Souza — Leaving MV Neptune',
];

const emptyBooking = {
  crewMember: '2/E Ramesh K. — Joining MV Neptune',
  travelDate: '',
  from: '',
  to: '',
  travelType: 'Joining — Home to Port',
  class: 'Economy',
  airline: '',
  bookingDetails: '',
};

const emptyItinerary = {
  crewMember: '2/E Ramesh K. — Joining MV Neptune',
  itineraryType: 'Joining — Home to Vessel/Platform',
  vesselName: 'MV Neptune — Singapore',
  pickupAddress: '',
  pickupDate: '',
  pickupTime: '',
  pickupArrangedBy: 'Company — Will send vehicle',
  driverName: '',
  driverContact: '',
  vehicleNumber: '',
  pickupNotes: '',
  leg1Airline: 'Air India',
  leg1FlightNo: '',
  leg1Pnr: '',
  leg1DepAirport: '',
  leg1DepDate: '',
  leg1DepTime: '',
  leg1ArrAirport: '',
  leg1ArrDate: '',
  leg1ArrTime: '',
  leg1Terminal: 'Terminal 2',
  leg1Baggage: '',
  leg1BoardingTime: '',
  leg1ETicket: '098-1234567890',
  leg2Airline: 'N/A — Direct Flight',
  leg2FlightNo: '',
  leg2Pnr: '',
  leg2DepAirport: '',
  leg2DepTime: '',
  leg2ArrAirport: '',
  leg2ArrDate: '',
  leg2ArrTime: '',
  leg2Transit: '',
  destPickupBy: 'Port Agent',
  portAgentName: '',
  portAgentContact: '',
  destDriverName: '',
  destDriverContact: '',
  destVehicle: '',
  meetingPoint: '',
  dropPoint: 'Shore Accommodation — Company House',
  accommodationRequired: 'Yes — Company Shore House',
  accommodationName: '',
  accommodationAddress: '',
  accommodationContact: '',
  checkInAt: '',
  checkOutAt: '',
  waitingFor: 'Offshore ID / Badge Processing',
  expectedWaitDays: '',
  finalMode: 'Vehicle — Port Transfer',
  finalDepartureFrom: '',
  boardingDate: '',
  boardingTime: '',
  vehicleHeliDetails: '',
  vesselContact: '',
  notifyPortAgent: 'Yes — Send arrival alert with itinerary',
  portAgentEmail: 'agent@portservices.com',
  notifyMaster: 'Yes — Send ETA notification',
  notifyCrew: 'Yes — Send full itinerary to crew',
  crewMobile: '',
  crewEmail: '',
  company24hr: '+91 22 4000 1234',
  coordinatorPhone: '+91 99887 76655',
  coPhone: '+91 98765 43210',
  specialInstructions: '',
};

const ItinStep = ({ icon, title, children }) => (
  <div className="ca-itin-block">
    <div className="ca-itin-head">
      <span className="ca-itin-ico"><i className={`fa-solid ${icon}`}></i></span>
      {title}
    </div>
    {children}
  </div>
);

function itinerarySummary(form) {
  return [
    `Type: ${form.itineraryType}`,
    `Vessel: ${form.vesselName}`,
    form.pickupAddress && `Home pickup: ${form.pickupAddress}`,
    form.leg1FlightNo && `Leg 1: ${form.leg1Airline} ${form.leg1FlightNo} ${form.leg1DepAirport} → ${form.leg1ArrAirport}`,
    form.leg2Airline !== 'N/A — Direct Flight' && form.leg2FlightNo && `Leg 2: ${form.leg2Airline} ${form.leg2FlightNo}`,
    form.dropPoint && `Drop: ${form.dropPoint}`,
    form.accommodationName && `Stay: ${form.accommodationName}`,
    form.finalMode && `Final leg: ${form.finalMode}`,
  ].filter(Boolean).join(' | ');
}

const SAMPLE_ISSUED = [
  {
    id: 'ITN-2026-0045',
    crew: '2/E Ramesh K.',
    crewFull: '2/E Ramesh Kumar',
    rank: '2nd Engineer',
    route: 'Mumbai → Singapore → MV Neptune',
    travelDate: 'May 30',
    flights: 'AI-456 (BOM→SIN)',
    agent: 'SeaPort SG',
    agentStatus: { label: 'Acknowledged', tone: 'gn' },
    crewViewed: { label: 'Yes', tone: 'gn' },
    boarding: 'May 30 PM',
    status: { label: 'Confirmed', tone: 'gn' },
    label: 'ITN-2026-0045 — 2/E Ramesh (Joining MV Neptune)',
  },
  {
    id: 'ITN-2026-0046',
    crew: 'AB D. Nair',
    crewFull: 'AB D. Nair',
    rank: 'AB',
    route: 'Kochi → Fujairah → MV Horizon',
    travelDate: 'May 28',
    flights: '6E-789 (COK→DXB)',
    agent: 'Al Fattan',
    agentStatus: { label: 'Pending', tone: 'yl' },
    crewViewed: { label: 'Not Yet', tone: 'yl' },
    boarding: 'May 29 AM',
    status: { label: 'Pending Badge', tone: 'yl' },
    label: 'ITN-2026-0046 — AB D. Nair (Joining MV Horizon)',
  },
  {
    id: 'ITN-2026-0047',
    crew: 'C/O V. Menon',
    crewFull: 'C/O V. Menon',
    rank: 'Chief Officer',
    route: 'Mumbai → Abu Dhabi → Platform Alpha',
    travelDate: 'May 29',
    flights: 'EK-501 (BOM→AUH)',
    agent: 'ADNOC Agent',
    agentStatus: { label: 'Acknowledged', tone: 'gn' },
    crewViewed: { label: 'Yes', tone: 'gn' },
    boarding: 'May 29',
    status: { label: 'Confirmed', tone: 'gn' },
    label: 'ITN-2026-0047 — C/O V. Menon (Joining Platform Alpha)',
  },
  {
    id: 'ITN-2026-0048',
    crew: 'Fitter S. Rao',
    crewFull: 'Fitter S. Rao',
    rank: 'Fitter',
    route: 'Vizag → Jebel Ali → MV Oceanic Star',
    travelDate: 'Jun 02',
    flights: 'AI-912 (VTZ→DXB)',
    agent: '—',
    agentStatus: { label: 'N/A', tone: 'gy' },
    crewViewed: { label: 'Yes', tone: 'gn' },
    boarding: 'Jun 05',
    status: { label: 'Docs Incomplete', tone: 'rd' },
    label: 'ITN-2026-0048 — Fitter S. Rao (Joining MV Oceanic Star)',
  },
];

const RAMESH_STEPS = [
  {
    title: 'HOME PICKUP — May 29, 2026',
    lines: [
      'Pickup Time: 18:00 from home address (Visakhapatnam)',
      'Driver: Mr. Suresh | Mobile: +91 98765 00001',
      'Vehicle: AP-31-AB-4521 (Sedan)',
      'Drop: Visakhapatnam Airport (VTZ)',
    ],
  },
  {
    title: 'FLIGHT — May 29, 2026',
    lines: [
      'Air India AI-456 | PNR: ABC123 | E-Ticket: 098-1234567890',
      'Depart: VTZ 21:30 (Terminal 1, Boarding: 21:00)',
      'Arrive: BOM 23:45 (Mumbai)',
      'Baggage: 30 kg check-in + 7 kg cabin',
    ],
  },
  {
    title: 'CONNECTING FLIGHT — May 30, 2026',
    lines: [
      'Air India AI-342 | PNR: ABC123',
      'Depart: BOM 02:30 (Terminal 2, Boarding: 02:00)',
      'Arrive: SIN 10:15 (Singapore Changi T3)',
      'Transit: 2h 45min at Mumbai',
    ],
  },
  {
    title: 'ARRIVAL PICKUP — Singapore, May 30',
    lines: [
      'Port Agent: SeaPort Services SG | Contact: +65 9123 4567',
      'Driver: Mr. Tan | Mobile: +65 8765 4321',
      'Vehicle: SGP-1234A (Van)',
      'Meeting Point: Changi T3 Arrival Hall, Gate 3 — holding name board',
    ],
  },
  {
    title: 'ACCOMMODATION — (If port clearance pending)',
    lines: [
      'Shore House: SeaStay Lodge, 12 Maritime Drive, Singapore',
      'Contact: +65 6789 0123',
      'Check-in: May 30, ~11:00 | Expected stay: 0–1 day',
      'Waiting for: Port clearance / immigration',
    ],
  },
  {
    title: 'VESSEL BOARDING — May 30 (PM)',
    lines: [
      'Vessel: MV Neptune | Berth: Jurong Port, Berth 7',
      'Master: Capt. Singh | Contact: +65 9876 5432',
      'Transport: Company vehicle from shore house to port gate',
      'Expected boarding: 15:00 – 16:00 local time',
    ],
  },
];

function travelTone(status) {
  const mapped = statusTone(status);
  return mapped === 'gn' || mapped === 'yl' || mapped === 'rd' || mapped === 'bl' ? mapped : 'gy';
}

/* ----------- Travel Coordination (native CA UI, live /api/travel) ----------- */
SCREEN_REGISTRY['s-travel'] = function TravelScreen({ getTab, setTab, openModal }) {
  const t = getTab('trv');
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [bookingForm, setBookingForm] = useState(emptyBooking);
  const [itinForm, setItinForm] = useState(emptyItinerary);
  const [showPreview, setShowPreview] = useState(false);
  const [selectedIssued, setSelectedIssued] = useState('ITN-2026-0045');
  const [updateField, setUpdateField] = useState('Flight Details Changed');
  const [updateDetails, setUpdateDetails] = useState('');
  const [renotify, setRenotify] = useState('Yes — Notify crew + port agent + Master');

  const queryForTab = useCallback((idx) => {
    if (idx === 0) return { status: 'active' };
    if (idx === 4) return { includeHistory: true };
    return {};
  }, []);

  const refresh = useCallback(async (idx = t) => {
    setLoading(true);
    try {
      const payload = await loadTravel(queryForTab(idx));
      setData(payload);
    } catch (err) {
      console.error('[Assistant] travel load failed', err);
      toast.error(err.response?.data?.error || err.message || 'Failed to load travel');
      setData(null);
    } finally {
      setLoading(false);
    }
  }, [t, queryForTab]);

  useEffect(() => {
    refresh(t);
  }, [t, refresh]);

  const handleSave = async (payload, successMessage, reset) => {
    setSaving(true);
    try {
      const saved = await createTravelRecord(payload);
      toast.success(saved?.message || successMessage || 'Travel record created');
      if (reset) reset();
      await refresh(t);
    } catch (err) {
      toast.error(err.response?.data?.error || err.message || 'Save failed');
    } finally {
      setSaving(false);
    }
  };

  const saveBooking = () => {
    if (!String(bookingForm.crewMember || '').trim()) {
      toast.error('Crew Member is required');
      return;
    }
    handleSave({ kind: 'booking', ...bookingForm }, 'Travel record created', () => setBookingForm(emptyBooking));
  };

  const itineraryPayload = (extra = {}) => ({
    kind: 'itinerary',
    crewMember: itinForm.crewMember,
    itineraryType: itinForm.itineraryType,
    vesselName: itinForm.vesselName,
    travelDate: itinForm.pickupDate || itinForm.leg1DepDate || itinForm.boardingDate,
    from: itinForm.leg1DepAirport || itinForm.pickupAddress,
    to: itinForm.leg1ArrAirport || itinForm.dropPoint || itinForm.vesselName,
    airline: itinForm.leg1Airline,
    pnr: itinForm.leg1Pnr,
    hotelRequired: itinForm.accommodationRequired,
    hotelName: itinForm.accommodationName,
    transfer: itinForm.destPickupBy,
    bookingDetails: itinerarySummary(itinForm),
    notes: itinForm.specialInstructions,
    ...extra,
  });

  const issueItinerary = () => {
    if (!String(itinForm.crewMember || '').trim()) {
      toast.error('Crew Member is required');
      return;
    }
    handleSave(itineraryPayload(), 'Itinerary issued', () => setItinForm(emptyItinerary));
  };

  const saveDraft = () => {
    if (!String(itinForm.crewMember || '').trim()) {
      toast.error('Crew Member is required');
      return;
    }
    handleSave(itineraryPayload({ status: 'draft' }), 'Draft saved');
  };

  const sendAlerts = () => {
    toast.success('Alerts sent to Port Agent & Master');
  };

  const bookings = data?.overview?.bookings || data?.records || [];
  const active = data?.active || bookings;
  const history = (data?.records && data.records.length) ? data.records : (data?.history || []);

  const setBook = (key) => (e) => setBookingForm((p) => ({ ...p, [key]: e.target.value }));
  const setItin = (key) => (e) => setItinForm((p) => ({ ...p, [key]: e.target.value }));

  return (
    <Card className="ca-travel-ui">
      <CardHeader title="Travel Coordination" icon="fa-plane" iconColor="var(--ca-bl)" />
      <Tabs tabs={TRAVEL_TABS} current={t} onChange={(i) => setTab('trv', i)} />

      <TabPanel active={t === 0}>
        <InfoBar icon="fa-plane">
          Active flight, hotel, and transfer bookings for joining and leaving crew. Same Travel records as Officer, Manager, and Superintendent.
        </InfoBar>
        {loading && !data ? (
          <p style={{ fontSize: 13, color: 'var(--ca-text2)' }}>Loading bookings…</p>
        ) : (
          <Table>
            <tbody>
              <tr><th>Ref</th><th>Crew Member</th><th>Route</th><th>Travel Date</th><th>Details</th><th>Status</th></tr>
              {active.length === 0 ? (
                <tr><td colSpan={6} style={{ color: 'var(--ca-text2)' }}>No active bookings</td></tr>
              ) : active.map((row) => (
                <tr key={row.id || row.travelCode}>
                  <td>{row.travelCode || row.itineraryNo || '—'}</td>
                  <td>{row.crewMember || '—'}</td>
                  <td>{routeOf(row)}</td>
                  <td>{formatDate(row.travelDate)}</td>
                  <td>{row.bookingDetails || row.itineraryType || '—'}</td>
                  <td><Badge tone={travelTone(row.status)}>{statusLabel(row.status)}</Badge></td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </TabPanel>

      <TabPanel active={t === 1}>
        <InfoBar icon="fa-ticket">
          Book joining / leaving travel. Record appears immediately in Active Bookings and in Officer / Superintendent portals.
        </InfoBar>
        <FormRow>
          <Field label="Crew Member">
            <select value={bookingForm.crewMember} onChange={setBook('crewMember')}>
              {CREW_OPTIONS.map((opt) => <option key={opt}>{opt}</option>)}
            </select>
          </Field>
          <Field label="Travel Type">
            <select value={bookingForm.travelType} onChange={setBook('travelType')}>
              <option>Joining — Home to Port</option>
              <option>Leaving — Port to Home</option>
              <option>Emergency Repatriation</option>
              <option>Medical Travel</option>
            </select>
          </Field>
          <Field label="Travel Date"><input type="date" value={bookingForm.travelDate} onChange={setBook('travelDate')} /></Field>
        </FormRow>
        <FormRow>
          <Field label="From"><input type="text" placeholder="Origin city / airport" value={bookingForm.from} onChange={setBook('from')} /></Field>
          <Field label="To"><input type="text" placeholder="Destination city / port" value={bookingForm.to} onChange={setBook('to')} /></Field>
          <Field label="Class">
            <select value={bookingForm.class} onChange={setBook('class')}>
              <option>Economy</option>
              <option>Premium Economy</option>
              <option>Business</option>
            </select>
          </Field>
        </FormRow>
        <FormRow>
          <Field label="Airline"><input type="text" placeholder="e.g. Air India / Emirates" value={bookingForm.airline} onChange={setBook('airline')} /></Field>
          <Field label="Booking Details"><input type="text" placeholder="Flight no, PNR, hotel..." value={bookingForm.bookingDetails} onChange={setBook('bookingDetails')} /></Field>
        </FormRow>
        <div style={{ marginTop: 4, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Btn tone="p" icon="fa-paper-plane" disabled={saving} onClick={saveBooking}>Submit Booking</Btn>
          <Btn tone="w" icon="fa-arrow-up" onClick={() => openModal && openModal('escalate')}>Request CO Approval</Btn>
        </div>
      </TabPanel>

      <TabPanel active={t === 2}>
        <InfoBar icon="fa-route">
          <strong>Door-to-Door Itinerary:</strong> Build a complete travel itinerary for crew — from home pickup to vessel/platform arrival. Once issued, the itinerary is visible on the Crew Self-Service Portal and shared with the Port Agent Portal for arrival coordination.
        </InfoBar>

        <ItinStep icon="fa-user" title="Step 1 — Crew & Assignment Details">
          <FormRow>
            <Field label="Crew Member">
              <select value={itinForm.crewMember} onChange={setItin('crewMember')}>
                {CREW_OPTIONS.map((opt) => <option key={opt}>{opt}</option>)}
              </select>
            </Field>
            <Field label="Itinerary Type">
              <select value={itinForm.itineraryType} onChange={setItin('itineraryType')}>
                <option>Joining — Home to Vessel/Platform</option>
                <option>Leaving — Vessel/Platform to Home</option>
                <option>Emergency Repatriation</option>
                <option>Medical Sign-off Travel</option>
              </select>
            </Field>
            <Field label="Vessel / Platform">
              <select value={itinForm.vesselName} onChange={setItin('vesselName')}>
                <option>MV Neptune — Singapore</option>
                <option>MV Horizon — Fujairah</option>
                <option>MV Oceanic Star — Jebel Ali</option>
                <option>MV Pacific Voyager — Mumbai</option>
                <option>MV Atlantic Pride — Chennai</option>
                <option>Platform Alpha — Offshore</option>
                <option>Platform Bravo — Offshore</option>
              </select>
            </Field>
          </FormRow>
        </ItinStep>

        <ItinStep icon="fa-house" title="Step 2 — Home Pickup">
          <FormRow>
            <Field label="Pickup Address">
              <textarea placeholder="Full home address for pickup..." value={itinForm.pickupAddress} onChange={setItin('pickupAddress')} />
            </Field>
          </FormRow>
          <FormRow>
            <Field label="Pickup Date"><input type="date" value={itinForm.pickupDate} onChange={setItin('pickupDate')} /></Field>
            <Field label="Pickup Time"><input type="time" value={itinForm.pickupTime} onChange={setItin('pickupTime')} /></Field>
            <Field label="Pickup Arranged By">
              <select value={itinForm.pickupArrangedBy} onChange={setItin('pickupArrangedBy')}>
                <option>Company — Will send vehicle</option>
                <option>Manning Agent</option>
                <option>Local Agent</option>
                <option>Self-arrange / Taxi</option>
                <option>Family drop</option>
              </select>
            </Field>
          </FormRow>
          <FormRow>
            <Field label="Driver Name"><input type="text" placeholder="Driver name..." value={itinForm.driverName} onChange={setItin('driverName')} /></Field>
            <Field label="Driver Contact Number"><input type="text" placeholder="+91 xxxxx xxxxx" value={itinForm.driverContact} onChange={setItin('driverContact')} /></Field>
            <Field label="Vehicle Number / Type"><input type="text" placeholder="e.g. MH-02-AB-1234 / Sedan" value={itinForm.vehicleNumber} onChange={setItin('vehicleNumber')} /></Field>
          </FormRow>
          <FormRow>
            <Field label="Pickup Notes"><input type="text" placeholder="Landmark, gate number, early morning note..." value={itinForm.pickupNotes} onChange={setItin('pickupNotes')} /></Field>
          </FormRow>
        </ItinStep>

        <ItinStep icon="fa-plane" title="Step 3 — Flight / Travel Details">
          <InfoBar icon="fa-info-circle">
            For multi-leg journeys (e.g. domestic + international), fill Leg 1 and Leg 2 separately. Crew will see all legs in their itinerary.
          </InfoBar>
          <div className="ca-itin-leg">
            <div className="ca-itin-leg-title">✈ Flight Leg 1 (Primary)</div>
            <FormRow>
              <Field label="Airline">
                <select value={itinForm.leg1Airline} onChange={setItin('leg1Airline')}>
                  <option>Air India</option>
                  <option>Emirates</option>
                  <option>Singapore Airlines</option>
                  <option>IndiGo</option>
                  <option>Qatar Airways</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Flight Number"><input type="text" placeholder="e.g. AI-456" value={itinForm.leg1FlightNo} onChange={setItin('leg1FlightNo')} /></Field>
              <Field label="PNR / Booking Ref"><input type="text" placeholder="e.g. ABC123" value={itinForm.leg1Pnr} onChange={setItin('leg1Pnr')} /></Field>
            </FormRow>
            <FormRow>
              <Field label="Departure Airport"><input type="text" placeholder="e.g. Mumbai (BOM)" value={itinForm.leg1DepAirport} onChange={setItin('leg1DepAirport')} /></Field>
              <Field label="Departure Date"><input type="date" value={itinForm.leg1DepDate} onChange={setItin('leg1DepDate')} /></Field>
              <Field label="Departure Time"><input type="time" value={itinForm.leg1DepTime} onChange={setItin('leg1DepTime')} /></Field>
            </FormRow>
            <FormRow>
              <Field label="Arrival Airport"><input type="text" placeholder="e.g. Singapore (SIN)" value={itinForm.leg1ArrAirport} onChange={setItin('leg1ArrAirport')} /></Field>
              <Field label="Arrival Date"><input type="date" value={itinForm.leg1ArrDate} onChange={setItin('leg1ArrDate')} /></Field>
              <Field label="Arrival Time (Local)"><input type="time" value={itinForm.leg1ArrTime} onChange={setItin('leg1ArrTime')} /></Field>
            </FormRow>
            <FormRow>
              <Field label="Terminal"><input type="text" placeholder="Terminal 2" value={itinForm.leg1Terminal} onChange={setItin('leg1Terminal')} /></Field>
              <Field label="Baggage Allowance"><input type="text" placeholder="e.g. 30 kg + 7 kg cabin" value={itinForm.leg1Baggage} onChange={setItin('leg1Baggage')} /></Field>
              <Field label="Boarding Time"><input type="time" value={itinForm.leg1BoardingTime} onChange={setItin('leg1BoardingTime')} /></Field>
              <Field label="E-Ticket Number"><input type="text" placeholder="098-1234567890" value={itinForm.leg1ETicket} onChange={setItin('leg1ETicket')} /></Field>
            </FormRow>
          </div>
          <div className="ca-itin-leg">
            <div className="ca-itin-leg-title">✈ Flight Leg 2 (Connecting — if applicable)</div>
            <FormRow>
              <Field label="Airline">
                <select value={itinForm.leg2Airline} onChange={setItin('leg2Airline')}>
                  <option>N/A — Direct Flight</option>
                  <option>Emirates</option>
                  <option>Singapore Airlines</option>
                  <option>Air India</option>
                  <option>Qatar Airways</option>
                  <option>Other</option>
                </select>
              </Field>
              <Field label="Flight Number"><input type="text" placeholder="e.g. EK-502" value={itinForm.leg2FlightNo} onChange={setItin('leg2FlightNo')} /></Field>
              <Field label="PNR"><input type="text" placeholder="Same or different PNR" value={itinForm.leg2Pnr} onChange={setItin('leg2Pnr')} /></Field>
            </FormRow>
            <FormRow>
              <Field label="Departure Airport"><input type="text" placeholder="e.g. Dubai (DXB)" value={itinForm.leg2DepAirport} onChange={setItin('leg2DepAirport')} /></Field>
              <Field label="Departure Time"><input type="time" value={itinForm.leg2DepTime} onChange={setItin('leg2DepTime')} /></Field>
              <Field label="Arrival Airport"><input type="text" placeholder="e.g. Singapore (SIN)" value={itinForm.leg2ArrAirport} onChange={setItin('leg2ArrAirport')} /></Field>
            </FormRow>
            <FormRow>
              <Field label="Arrival Date"><input type="date" value={itinForm.leg2ArrDate} onChange={setItin('leg2ArrDate')} /></Field>
              <Field label="Arrival Time (Local)"><input type="time" value={itinForm.leg2ArrTime} onChange={setItin('leg2ArrTime')} /></Field>
              <Field label="Transit Time"><input type="text" placeholder="e.g. 3 hours layover" value={itinForm.leg2Transit} onChange={setItin('leg2Transit')} /></Field>
            </FormRow>
          </div>
        </ItinStep>

        <ItinStep icon="fa-map-location-dot" title="Step 4 — Arrival & Pickup at Destination">
          <FormRow>
            <Field label="Pickup Arranged By">
              <select value={itinForm.destPickupBy} onChange={setItin('destPickupBy')}>
                <option>Port Agent</option>
                <option>Company Driver</option>
                <option>Hotel Shuttle</option>
                <option>Self-arrange / Taxi</option>
              </select>
            </Field>
            <Field label="Port Agent Name"><input type="text" placeholder="Agent company name..." value={itinForm.portAgentName} onChange={setItin('portAgentName')} /></Field>
            <Field label="Port Agent Contact"><input type="text" placeholder="+65 xxxx xxxx or +971 xx xxx xxxx" value={itinForm.portAgentContact} onChange={setItin('portAgentContact')} /></Field>
          </FormRow>
          <FormRow>
            <Field label="Driver Name (Destination)"><input type="text" placeholder="Driver picking up at arrival airport" value={itinForm.destDriverName} onChange={setItin('destDriverName')} /></Field>
            <Field label="Driver Contact"><input type="text" placeholder="Driver mobile number" value={itinForm.destDriverContact} onChange={setItin('destDriverContact')} /></Field>
            <Field label="Vehicle Number / Type"><input type="text" placeholder="e.g. SG-1234A / Van" value={itinForm.destVehicle} onChange={setItin('destVehicle')} /></Field>
          </FormRow>
          <FormRow>
            <Field label="Meeting Point"><input type="text" placeholder="e.g. Arrival Hall, Gate 3, holding sign" value={itinForm.meetingPoint} onChange={setItin('meetingPoint')} /></Field>
            <Field label="Drop Point">
              <select value={itinForm.dropPoint} onChange={setItin('dropPoint')}>
                <option>Shore Accommodation — Company House</option>
                <option>Hotel Transit</option>
                <option>Port Gate</option>
                <option>Heliport</option>
                <option>Direct to Vessel</option>
              </select>
            </Field>
          </FormRow>
        </ItinStep>

        <ItinStep icon="fa-building" title="Step 5 — Accommodation / Waiting Details">
          <FormRow>
            <Field label="Accommodation Required">
              <select value={itinForm.accommodationRequired} onChange={setItin('accommodationRequired')}>
                <option>Yes — Company Shore House</option>
                <option>Yes — Hotel</option>
                <option>No — Direct to vessel</option>
              </select>
            </Field>
            <Field label="Accommodation Name"><input type="text" placeholder="Shore House Fujairah / Hotel name" value={itinForm.accommodationName} onChange={setItin('accommodationName')} /></Field>
            <Field label="Accommodation Address"><input type="text" placeholder="Full address for driver" value={itinForm.accommodationAddress} onChange={setItin('accommodationAddress')} /></Field>
            <Field label="Accommodation Contact"><input type="text" placeholder="Reception / caretaker number" value={itinForm.accommodationContact} onChange={setItin('accommodationContact')} /></Field>
          </FormRow>
          <FormRow>
            <Field label="Check-In Date & Time"><input type="datetime-local" value={itinForm.checkInAt} onChange={setItin('checkInAt')} /></Field>
            <Field label="Expected Check-Out"><input type="datetime-local" value={itinForm.checkOutAt} onChange={setItin('checkOutAt')} /></Field>
            <Field label="Waiting For">
              <select value={itinForm.waitingFor} onChange={setItin('waitingFor')}>
                <option>Offshore ID / Badge Processing</option>
                <option>Port Clearance</option>
                <option>Helicopter Slot</option>
                <option>Vessel Berthing</option>
                <option>Return Flight</option>
                <option>Direct — No wait</option>
              </select>
            </Field>
            <Field label="Expected Wait (days)"><input type="text" placeholder="0 if direct" value={itinForm.expectedWaitDays} onChange={setItin('expectedWaitDays')} /></Field>
          </FormRow>
        </ItinStep>

        <ItinStep icon="fa-ship" title="Step 6 — Final Leg to Vessel / Platform">
          <FormRow>
            <Field label="Mode">
              <select value={itinForm.finalMode} onChange={setItin('finalMode')}>
                <option>Vehicle — Port Transfer</option>
                <option>Helicopter</option>
                <option>Launch / Boat</option>
                <option>Agent Vehicle</option>
              </select>
            </Field>
            <Field label="Departure From"><input type="text" placeholder="Shore house, heliport, port gate..." value={itinForm.finalDepartureFrom} onChange={setItin('finalDepartureFrom')} /></Field>
            <Field label="Expected Boarding Date"><input type="date" value={itinForm.boardingDate} onChange={setItin('boardingDate')} /></Field>
            <Field label="Expected Boarding Time"><input type="time" value={itinForm.boardingTime} onChange={setItin('boardingTime')} /></Field>
          </FormRow>
          <FormRow>
            <Field label="Vehicle / Heli Details"><input type="text" placeholder="Vehicle no, helicopter flight no..." value={itinForm.vehicleHeliDetails} onChange={setItin('vehicleHeliDetails')} /></Field>
            <Field label="Vessel / Platform Contact"><input type="text" placeholder="Master phone, platform radio ch." value={itinForm.vesselContact} onChange={setItin('vesselContact')} /></Field>
          </FormRow>
        </ItinStep>

        <ItinStep icon="fa-bell" title="Step 7 — Notifications & Alerts">
          <FormRow>
            <Field label="Notify Port Agent">
              <select value={itinForm.notifyPortAgent} onChange={setItin('notifyPortAgent')}>
                <option>Yes — Send arrival alert with itinerary</option>
                <option>No</option>
              </select>
            </Field>
            <Field label="Port Agent Email"><input type="email" placeholder="agent@portservices.com" value={itinForm.portAgentEmail} onChange={setItin('portAgentEmail')} /></Field>
            <Field label="Notify Master / Platform OIM">
              <select value={itinForm.notifyMaster} onChange={setItin('notifyMaster')}>
                <option>Yes — Send ETA notification</option>
                <option>No</option>
              </select>
            </Field>
          </FormRow>
          <FormRow>
            <Field label="Notify Crew (via SMS/Email)">
              <select value={itinForm.notifyCrew} onChange={setItin('notifyCrew')}>
                <option>Yes — Send full itinerary to crew</option>
                <option>No</option>
              </select>
            </Field>
            <Field label="Crew Mobile"><input type="text" placeholder="Crew member's mobile for itinerary" value={itinForm.crewMobile} onChange={setItin('crewMobile')} /></Field>
            <Field label="Crew Email"><input type="email" placeholder="Crew member's email" value={itinForm.crewEmail} onChange={setItin('crewEmail')} /></Field>
          </FormRow>

          <h4 style={{ margin: '8px 0 10px' }}>Emergency Contacts</h4>
          <div className="ca-itin-contacts">
            <div className="ca-itin-contact">
              <div className="ca-itin-contact-label">Company 24hr Contact</div>
              <div className="ca-itin-contact-val">{itinForm.company24hr}</div>
            </div>
            <div className="ca-itin-contact">
              <div className="ca-itin-contact-label">Coordinator (You)</div>
              <div className="ca-itin-contact-val">{itinForm.coordinatorPhone}</div>
            </div>
            <div className="ca-itin-contact">
              <div className="ca-itin-contact-label">CO — Priya Sharma</div>
              <div className="ca-itin-contact-val">{itinForm.coPhone}</div>
            </div>
          </div>
          <FormRow>
            <Field label="Special Instructions for Crew">
              <textarea
                placeholder="Carry original COC, passport, CDC. Wear company uniform at airport. Do not check in toolbox as cabin baggage. Keep this itinerary printed and carry a copy..."
                value={itinForm.specialInstructions}
                onChange={setItin('specialInstructions')}
                style={{ minHeight: 90 }}
              />
            </Field>
          </FormRow>
        </ItinStep>

        <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Btn tone="p" icon="fa-paper-plane" disabled={saving} onClick={issueItinerary}>Issue Itinerary</Btn>
          <Btn tone="w" icon="fa-arrow-up" onClick={() => openModal && openModal('escalate')}>Request CO Approval</Btn>
          <Btn tone="s" icon="fa-floppy-disk" disabled={saving} onClick={saveDraft}>Save Draft</Btn>
          <Btn tone="s" icon="fa-eye" onClick={() => setShowPreview(true)}>Preview Itinerary</Btn>
          <Btn tone="s" icon="fa-print" onClick={() => { setShowPreview(true); setTimeout(() => window.print(), 250); }}>Print Itinerary</Btn>
          <Btn tone="s" icon="fa-bell" onClick={sendAlerts}>Send Alerts to Port Agent &amp; Master</Btn>
        </div>
      </TabPanel>

      <TabPanel active={t === 3}>
        <InfoBar tone="gn" icon="fa-file-lines">
          Issued itineraries are visible on the Crew Self-Service Portal and shared with the Port Agent Portal for arrival coordination.
        </InfoBar>
        <div className="ca-sg">
          <Stat name="Active Itineraries" value="4" color="var(--ca-bl)" />
          <Stat name="Agent Acknowledged" value="2" color="var(--ca-gn)" />
          <Stat name="Crew Viewed" value="3" color="var(--ca-gn)" />
          <Stat name="Pending Alerts" value="1" color="var(--ca-yl)" />
        </div>
        <Table>
          <tbody>
            <tr>
              <th>Crew</th>
              <th>Route</th>
              <th>Travel Date</th>
              <th>Flight(s)</th>
              <th>Port Agent</th>
              <th>Agent Status</th>
              <th>Crew Viewed</th>
              <th>Boarding</th>
              <th>Status</th>
              <th>Action</th>
            </tr>
            {SAMPLE_ISSUED.map((row) => (
              <tr key={row.id} style={selectedIssued === row.id ? { background: 'var(--ca-gn-bg)' } : undefined}>
                <td>{row.crew}</td>
                <td>{row.route}</td>
                <td>{row.travelDate}</td>
                <td>{row.flights}</td>
                <td>{row.agent}</td>
                <td><Badge tone={row.agentStatus.tone}>{row.agentStatus.label}</Badge></td>
                <td><Badge tone={row.crewViewed.tone}>{row.crewViewed.label}</Badge></td>
                <td>{row.boarding}</td>
                <td><Badge tone={row.status.tone}>{row.status.label}</Badge></td>
                <td>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <Btn tone="gn" sm onClick={() => setSelectedIssued(row.id)}>View</Btn>
                    <Btn tone="gn" sm onClick={() => setSelectedIssued(row.id)}>Edit</Btn>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </Table>

        <h4 style={{ margin: '20px 0 8px' }}>Itinerary Preview — 2/E Ramesh K. (Sample)</h4>
        <div className="ca-itin-doc">
          <div className="ca-itin-doc-title">
            <i className="fa-solid fa-ship"></i>
            CrewDex — Crew Travel Itinerary
          </div>
          <div className="ca-itin-doc-issued">
            Issued by: Rajesh Kumar (Crewing Coordinator) | Date: May 28, 2026
          </div>
          <div className="ca-itin-doc-grid">
            <div><span>Crew:</span> <strong>2/E Ramesh Kumar</strong></div>
            <div><span>Rank:</span> <strong>2nd Engineer</strong></div>
            <div><span>Vessel:</span> <strong>MV Neptune</strong></div>
            <div><span>Port:</span> <strong>Singapore</strong></div>
            <div><span>Itinerary No:</span> <strong>ITN-2026-0045</strong></div>
            <div><span>Type:</span> <strong>Joining</strong></div>
          </div>
          {RAMESH_STEPS.map((step, idx) => (
            <div className="ca-itin-doc-step" key={step.title}>
              <span className="ca-itin-step-num">{idx + 1}</span>
              <div>
                <h4>{step.title}</h4>
                {step.lines.map((line) => <p key={line}>{line}</p>)}
              </div>
            </div>
          ))}
          <div className="ca-itin-doc-foot">
            <p><strong>Emergency Contacts:</strong> Company 24hr: +91 22 4000 1234 | Coordinator (Rajesh): +91 99887 76655 | CO (Priya): +91 98765 43210</p>
            <p><strong>Instructions:</strong> Carry original COC, passport, CDC, medical certificate. Wear company uniform. Do not check in tools as cabin baggage. Keep this itinerary printed.</p>
          </div>
        </div>

        <h4 style={{ margin: '18px 0 12px' }}>Update Itinerary</h4>
        <FormRow>
          <Field label="Select Itinerary">
            <select value={selectedIssued} onChange={(e) => setSelectedIssued(e.target.value)}>
              {SAMPLE_ISSUED.map((row) => <option key={row.id} value={row.id}>{row.label}</option>)}
            </select>
          </Field>
          <Field label="Update Field">
            <select value={updateField} onChange={(e) => setUpdateField(e.target.value)}>
              <option>Flight Details Changed</option>
              <option>Pickup / Driver Changed</option>
              <option>Port Agent Changed</option>
              <option>Accommodation Changed</option>
              <option>Boarding Time Changed</option>
              <option>Other</option>
            </select>
          </Field>
        </FormRow>
        <FormRow>
          <Field label="Updated Details">
            <textarea
              placeholder="Describe the change — new flight number, new driver, etc."
              value={updateDetails}
              onChange={(e) => setUpdateDetails(e.target.value)}
            />
          </Field>
        </FormRow>
        <FormRow>
          <Field label="Re-notify">
            <select value={renotify} onChange={(e) => setRenotify(e.target.value)}>
              <option>Yes — Notify crew + port agent + Master</option>
              <option>Crew only</option>
              <option>Port Agent only</option>
              <option>Master only</option>
              <option>No — Do not re-notify</option>
            </select>
          </Field>
        </FormRow>
        <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Btn
            tone="p"
            icon="fa-paper-plane"
            onClick={() => {
              toast.success('Itinerary updated and re-issued');
              setUpdateDetails('');
            }}
          >
            Update &amp; Re-issue
          </Btn>
          <Btn tone="w" icon="fa-arrow-up" onClick={() => openModal && openModal('escalate')}>Request CO Approval</Btn>
          <Btn tone="s" icon="fa-print" onClick={() => window.print()}>Print Updated</Btn>
        </div>
      </TabPanel>

      <TabPanel active={t === 4}>
        <InfoBar icon="fa-clock-rotate-left">Completed, cancelled, and archived travel movements.</InfoBar>
        {loading && !data ? (
          <p style={{ fontSize: 13, color: 'var(--ca-text2)' }}>Loading history…</p>
        ) : (
          <Table>
            <tbody>
              <tr><th>Ref</th><th>Crew Member</th><th>Route</th><th>Travel Date</th><th>Details</th><th>Status</th></tr>
              {history.length === 0 ? (
                <tr><td colSpan={6} style={{ color: 'var(--ca-text2)' }}>No travel history</td></tr>
              ) : history.map((row) => (
                <tr key={row.id || row.travelCode}>
                  <td>{row.travelCode || row.itineraryNo || '—'}</td>
                  <td>{row.crewMember || '—'}</td>
                  <td>{routeOf(row)}</td>
                  <td>{formatDate(row.travelDate)}</td>
                  <td>{row.bookingDetails || row.itineraryType || '—'}</td>
                  <td><Badge tone={travelTone(row.status)}>{statusLabel(row.status)}</Badge></td>
                </tr>
              ))}
            </tbody>
          </Table>
        )}
      </TabPanel>

      {showPreview && (
        <div
          className="ca-modal-overlay active"
          onClick={(e) => { if (e.target === e.currentTarget) setShowPreview(false); }}
        >
          <div className="ca-modal" style={{ maxWidth: 720 }}>
            <h3>
              <i className="fa-solid fa-route" style={{ color: 'var(--ca-bl)' }}></i>
              {' '}Itinerary Preview
              <button type="button" className="ca-modal-close" onClick={() => setShowPreview(false)}>×</button>
            </h3>
            {[
              ['Crew Member', itinForm.crewMember],
              ['Itinerary Type', itinForm.itineraryType],
              ['Vessel / Platform', itinForm.vesselName],
              ['Home Pickup', [itinForm.pickupAddress, itinForm.pickupDate, itinForm.pickupTime].filter(Boolean).join(' · ') || '—'],
              ['Pickup By', itinForm.pickupArrangedBy],
              ['Driver', [itinForm.driverName, itinForm.driverContact, itinForm.vehicleNumber].filter(Boolean).join(' · ') || '—'],
              ['Flight Leg 1', `${itinForm.leg1Airline} ${itinForm.leg1FlightNo || ''} ${itinForm.leg1DepAirport || ''} → ${itinForm.leg1ArrAirport || ''}`.trim()],
              ['PNR / E-Ticket', [itinForm.leg1Pnr, itinForm.leg1ETicket].filter(Boolean).join(' · ') || '—'],
              ['Flight Leg 2', itinForm.leg2Airline],
              ['Destination Pickup', `${itinForm.destPickupBy}${itinForm.portAgentName ? ` — ${itinForm.portAgentName}` : ''}`],
              ['Meeting / Drop', [itinForm.meetingPoint, itinForm.dropPoint].filter(Boolean).join(' → ') || itinForm.dropPoint],
              ['Accommodation', [itinForm.accommodationRequired, itinForm.accommodationName].filter(Boolean).join(' — ')],
              ['Waiting For', `${itinForm.waitingFor}${itinForm.expectedWaitDays ? ` (${itinForm.expectedWaitDays} days)` : ''}`],
              ['Final Leg', `${itinForm.finalMode}${itinForm.boardingDate ? ` — ${itinForm.boardingDate} ${itinForm.boardingTime || ''}` : ''}`],
              ['Notify', [itinForm.notifyPortAgent, itinForm.notifyMaster, itinForm.notifyCrew].join(' | ')],
              ['Emergency', `24hr ${itinForm.company24hr} · Coordinator ${itinForm.coordinatorPhone} · CO ${itinForm.coPhone}`],
              ['Special Instructions', itinForm.specialInstructions || '—'],
            ].map(([label, value]) => (
              <div className="ca-itin-preview-row" key={label}>
                <strong>{label}</strong>
                <span>{value || '—'}</span>
              </div>
            ))}
            <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
              <Btn tone="p" icon="fa-print" onClick={() => window.print()}>Print Itinerary</Btn>
              <Btn tone="s" onClick={() => setShowPreview(false)}>Close</Btn>
            </div>
          </div>
        </div>
      )}
    </Card>
  );
};

/* ----------- Training Records ----------- */
SCREEN_REGISTRY['s-training'] = function TrainingScreen() {
  return (
    <div className="ca-card ca-training-ui" style={{ padding: 16 }}>
      <TrainingCompetencyScreen
        embedded
        canWrite
        preset="assistant"
        title="Training and Competency"
        subtitle="GET/POST /api/training — same Training records as DPA, Crew Manager, Superintendent, Senior Officer, and Officer"
      />
    </div>
  );
};

SCREEN_REGISTRY['s-certificates'] = function CertificatesScreen() {
  return (
    <div className="ca-card" style={{ padding: 16 }}>
      <CertificatesExpiryScreen
        embedded
        canWrite
        preset="writer"
        title="Certificates"
        subtitle="GET/POST /api/certificates — same Certificate records as DPA, Crew Manager, Fleet Director, Senior Officer, and Officer"
      />
    </div>
  );
};

SCREEN_REGISTRY['s-expiry'] = function ExpiryScreen() {
  return (
    <div className="ca-card" style={{ padding: 16 }}>
      <CertificatesExpiryScreen
        embedded
        canWrite
        preset="writer"
        title="Certificate Expiry"
        subtitle="GET /api/certificates?severity=critical and GET /api/certificates?expiringDays=90 — same Certificate collection"
      />
    </div>
  );
};

/* ----------- STCW / MLC / Flag / PSC Compliance ----------- */
SCREEN_REGISTRY['s-compliance'] = function ComplianceScreen() {
  return (
    <Card>
      <CardHeader title="STCW / MLC / Flag / PSC Compliance" icon="fa-clipboard-check" iconColor="var(--ca-gn)" />
      <ComplianceReadinessScreen embedded />
    </Card>
  );
};

/* ----------- Audit Support ----------- */
SCREEN_REGISTRY['s-audit'] = function AuditScreen({ getTab, setTab }) {
  const t = getTab('aud');
  return (
    <Card>
      <CardHeader title="Audit Support" icon="fa-magnifying-glass" iconColor="var(--ca-bl)" />
      <Tabs tabs={['Upcoming Audits', 'Prepare Documents', 'Findings Tracker']} current={t} onChange={(i) => setTab('aud', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-magnifying-glass">Prepare document bundles for audits. As Document Controller, you assemble and organize all crew documentation for inspection by auditors, Port State Control, and company internal audits.</InfoBar>
        <div className="ca-sg">
          <Stat name="Upcoming Audits" value="2" color="var(--ca-yl)" />
          <Stat name="Audit Readiness" value="89%" color="var(--ca-gn)" />
          <Stat name="Open Findings" value="3" color="var(--ca-rd)" />
          <Stat name="Closed This Year" value="12" color="var(--ca-gn)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Audit</th><th>Vessel</th><th>Date</th><th>Auditor</th><th>Doc Readiness</th><th>Status</th><th>Action</th></tr>
            <tr><td>SIRE 2.0 Inspection</td><td>MV Horizon</td><td>Jun 03, 2026</td><td>OCIMF Auditor</td><td><Badge tone="yl">85%</Badge></td><td><Badge tone="yl">Preparing</Badge></td><td><Btn tone="p" sm>Prepare</Btn></td></tr>
            <tr><td>Internal ISM Audit</td><td>MV Neptune</td><td>Jun 15, 2026</td><td>DPA — Capt. Krishnan</td><td><Badge tone="gn">92%</Badge></td><td><Badge tone="bl">Scheduled</Badge></td><td><Btn tone="s" sm>Start</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 20 }}>Quick Audit Update</h4>
        <FormRow>
          <Field label="Select Audit"><select><option>SIRE 2.0 — MV Horizon, Jun 03</option><option>Internal ISM — MV Neptune, Jun 15</option></select></Field>
          <Field label="Update"><select><option>Doc Readiness Updated</option><option>Bundle Generated</option><option>Sent to CO for Review</option><option>Auditor Confirmed</option><option>Postponed</option></select></Field>
        </FormRow>
        <FormRow><Field label="Notes"><textarea placeholder="Update details..." /></Field></FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-save">Update</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Prepare Audit Document Bundle</h4>
        <FormRow>
          <Field label="Select Audit"><select><option>SIRE 2.0 — MV Horizon, Jun 03</option><option>Internal ISM — MV Neptune, Jun 15</option></select></Field>
          <Field label="Document Category"><select><option>All Categories</option><option>Crew Certificates</option><option>Medical Records</option><option>Training Records</option><option>Contracts &amp; Allotments</option><option>Flag Endorsements</option><option>SMS Documents</option></select></Field>
        </FormRow>
        <h4 style={{ marginTop: 12 }}>Document Checklist — SIRE 2.0</h4>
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
      <TabPanel active={t === 2}>
        <h4>Audit Findings Tracker</h4>
        <Table>
          <tbody>
            <tr><th>Finding</th><th>Audit</th><th>Vessel</th><th>Category</th><th>Severity</th><th>Due</th><th>Status</th><th>Action</th></tr>
            <tr><td>Familiarization record missing — 2/E Ramesh</td><td>Internal ISM</td><td>MV Neptune</td><td>ISM 6.3</td><td><Badge tone="yl">Observation</Badge></td><td>Jun 30</td><td><Badge tone="yl">Open</Badge></td><td><Btn tone="s" sm>Resolve</Btn></td></tr>
            <tr><td>Expired flag endorsement serving on board</td><td>PSC Rotterdam</td><td>MV Pacific Voyager</td><td>STCW I/10</td><td><Badge tone="rd">Deficiency</Badge></td><td>May 30</td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr><td>Medical records not filed systematically</td><td>SIRE 2023</td><td>MV Horizon</td><td>MLC 2006</td><td><Badge tone="bl">Observation</Badge></td><td>Closed</td><td><Badge tone="gn">Closed</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 20 }}>Close Finding</h4>
        <FormRow>
          <Field label="Select Finding"><select><option>Familiarization missing — 2/E Ramesh (ISM 6.3)</option><option>Expired flag endorsement — MV Pacific Voyager (STCW I/10)</option><option>Medical records filing — MV Horizon (MLC 2006)</option></select></Field>
          <Field label="Corrective Action Taken"><textarea placeholder="Describe what was done to resolve this finding..." /></Field>
        </FormRow>
        <FormRow>
          <Field label="Upload Evidence"><input type="file" accept=".pdf,.jpg,.png,.doc" multiple /></Field>
          <Field label="Closed Date"><input type="date" /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-check">Close Finding</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up">Submit to CO for Verification</Btn>
        </div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Communication Hub ----------- */
SCREEN_REGISTRY['s-comms'] = function CommsScreen({ getTab, setTab }) {
  const t = getTab('com');
  return (
    <Card>
      <CardHeader title="Communication Hub" icon="fa-comments" iconColor="var(--ca-bl)" />
      <Tabs tabs={['Messages', 'Compose']} current={t} onChange={(i) => setTab('com', i)} />
      <TabPanel active={t === 0}>
        <Table>
          <tbody>
            <tr><th>From</th><th>To</th><th>Subject</th><th>Date</th><th>Type</th><th>Action</th></tr>
            <tr><td>CO — Priya Sharma</td><td>You</td><td>Please prepare SIRE docs for MV Horizon by May 30</td><td>May 27</td><td><Badge tone="bl">Directive</Badge></td><td><Btn tone="s" sm>Acknowledge</Btn></td></tr>
            <tr><td>Master — Capt. Singh</td><td>You</td><td>Cabin assignment docs needed for new joiner</td><td>May 27</td><td><Badge tone="yl">Request</Badge></td><td><Btn tone="s" sm>Reply</Btn></td></tr>
            <tr><td>Manning Agent</td><td>You</td><td>Candidate documents sent for 2/E position</td><td>May 27</td><td><Badge tone="gn">Info</Badge></td><td><Btn tone="s" sm>File</Btn></td></tr>
            <tr><td>Supt — Capt. Nair</td><td>You</td><td>Internal audit prep — MV Neptune, start collecting docs</td><td>May 26</td><td><Badge tone="pp">Task</Badge></td><td><Btn tone="s" sm>Acknowledge</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 20 }}>Quick Acknowledge / Reply</h4>
        <FormRow>
          <Field label="Select Message"><select><option>CO — Prepare SIRE docs (Directive)</option><option>Master — Cabin assignment docs (Request)</option><option>Manning Agent — Candidate docs (Info)</option><option>Supt — Internal audit prep (Task)</option></select></Field>
          <Field label="Response"><select><option>Acknowledged</option><option>In Progress</option><option>Completed</option><option>Need Clarification</option><option>Escalate</option></select></Field>
        </FormRow>
        <FormRow><Field label="Quick Reply"><textarea placeholder="Brief response..." /></Field></FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-paper-plane">Send</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Send Message</h4>
        <FormRow>
          <Field label="To"><select><option>CO — Priya Sharma (L7)</option><option>Superintendent — Capt. Nair (L6)</option><option>Master — Capt. Mehta (MV Horizon)</option><option>Master — Capt. Singh (MV Neptune)</option><option>Manning Agent — SeaLink Crew</option><option>Port Agent</option><option>Flag State Authority</option></select></Field>
          <Field label="Message Type"><select><option>Task Update</option><option>Document Request</option><option>Query</option><option>Escalation</option><option>General</option></select></Field>
        </FormRow>
        <FormRow><Field label="Subject"><input type="text" placeholder="Subject..." /></Field></FormRow>
        <FormRow><Field label="Message"><textarea placeholder="Your message..." style={{ minHeight: 80 }} /></Field></FormRow>
        <FormRow><Field label="Attach File"><input type="file" accept=".pdf,.jpg,.png,.doc,.xlsx" /></Field></FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-paper-plane">Send</Btn>{' '}
          <Btn tone="s">Save Draft</Btn>
        </div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Master Requests ----------- */
SCREEN_REGISTRY['s-masters'] = function MastersScreen({ openModal, getTab, setTab }) {
  const t = getTab('msr');
  return (
    <Card>
      <CardHeader title="Master Requests" icon="fa-anchor" iconColor="var(--ca-yl)" />
      <Tabs tabs={['Requests', 'Respond']} current={t} onChange={(i) => setTab('msr', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-anchor">Requests received from Masters for crew documentation, replacements, and administrative support. Process and respond promptly — escalate to CO if beyond your authority.</InfoBar>
        <Table>
          <tbody>
            <tr><th>Master</th><th>Vessel</th><th>Request</th><th>Date</th><th>Priority</th><th>Status</th><th>Action</th></tr>
            <tr><td>Capt. Singh</td><td>MV Neptune</td><td>Cabin assignment docs for new 2/E</td><td>May 27</td><td><Badge tone="bl">Normal</Badge></td><td><Badge tone="yl">Pending</Badge></td><td><Btn tone="s" sm>Process</Btn></td></tr>
            <tr><td>Capt. Mehta</td><td>MV Horizon</td><td>Need Bosun medical renewal urgently before sailing</td><td>May 26</td><td><Badge tone="rd">Urgent</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr><td>Capt. Rao</td><td>MV Pacific Voyager</td><td>Request AB replacement — current AB requesting early sign-off</td><td>May 25</td><td><Badge tone="yl">High</Badge></td><td><Badge tone="bl">Escalated to CO</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>Capt. Thomas</td><td>MV Atlantic Pride</td><td>Copies of all STCW certs needed for upcoming PSC</td><td>May 24</td><td><Badge tone="yl">Medium</Badge></td><td><Badge tone="gn">Completed</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 20 }}>Quick Response to Master</h4>
        <FormRow>
          <Field label="Select Request"><select><option>Capt. Singh — Cabin docs for 2/E</option><option>Capt. Mehta — Bosun medical (MV Horizon)</option><option>Capt. Rao — AB replacement (MV Pacific Voyager)</option><option>Capt. Thomas — STCW certs (MV Atlantic Pride)</option></select></Field>
          <Field label="Response"><select><option>Documents Sent</option><option>In Progress — will send by [date]</option><option>Escalated to CO</option><option>Need More Info</option><option>Cannot Process</option></select></Field>
        </FormRow>
        <FormRow><Field label="Notes"><textarea placeholder="Response details..." /></Field></FormRow>
        <FormRow><Field label="Attach Document"><input type="file" accept=".pdf,.jpg,.png,.doc" /></Field></FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-reply">Send</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up" onClick={() => openModal('escalate')}>Escalate</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Respond to Master Request</h4>
        <FormRow>
          <Field label="Select Request"><select><option>Capt. Singh — Cabin docs for 2/E (MV Neptune)</option><option>Capt. Mehta — Bosun medical (MV Horizon)</option><option>Capt. Rao — AB replacement (MV Pacific Voyager)</option></select></Field>
          <Field label="Response Type"><select><option>Document Sent</option><option>In Progress — will send by [date]</option><option>Escalated to CO</option><option>Need More Info</option><option>Cannot Process — Reason</option></select></Field>
        </FormRow>
        <FormRow><Field label="Response Notes"><textarea placeholder="Details of your response to the Master..." /></Field></FormRow>
        <FormRow><Field label="Attach Document"><input type="file" accept=".pdf,.jpg,.png,.doc" /></Field></FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-reply">Send Response</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up" onClick={() => openModal('escalate')}>Escalate to CO</Btn>
        </div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Reports & Analytics ----------- */
SCREEN_REGISTRY['s-reports'] = function ReportsScreen() {
  return (
    <Card>
      <CardHeader title="Reports & Analytics" icon="fa-chart-bar" iconColor="var(--ca-pp)" />
      <ReportsAnalyticsScreen embedded />
    </Card>
  );
};

/* ----------- Upward Links ----------- */
SCREEN_REGISTRY['s-uplinks'] = function UplinksScreen({ getTab, setTab }) {
  const t = getTab('upl2');
  return (
    <Card>
      <CardHeader title="Upward Links — CO & Superintendent" icon="fa-arrow-up" iconColor="var(--ca-brand)" />
      <Tabs tabs={['Incoming Tasks', 'Respond / Acknowledge', 'Policies & Circulars']} current={t} onChange={(i) => setTab('upl2', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-arrow-up">Tasks and directives received from CO (Priya Sharma, L7) and Superintendent (Capt. Nair, L6). Acknowledge, process, and report back.</InfoBar>
        <Table>
          <tbody>
            <tr><th>From</th><th>Level</th><th>Task / Directive</th><th>Type</th><th>Date</th><th>Priority</th><th>Status</th><th>Action</th></tr>
            <tr><td>CO — Priya Sharma</td><td>L7</td><td>Prepare SIRE documentation bundle — MV Horizon</td><td><Badge tone="bl">Directive</Badge></td><td>May 27</td><td><Badge tone="rd">High</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr><td>CO — Priya Sharma</td><td>L7</td><td>Upload Capt. Mehta COC renewal — urgent</td><td><Badge tone="yl">Task</Badge></td><td>May 28</td><td><Badge tone="rd">Urgent</Badge></td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Complete</Btn></td></tr>
            <tr><td>Supt — Capt. Nair</td><td>L6</td><td>Collect all docs for internal ISM audit — MV Neptune</td><td><Badge tone="pp">Task</Badge></td><td>May 26</td><td><Badge tone="yl">Medium</Badge></td><td><Badge tone="bl">Acknowledged</Badge></td><td><Btn tone="s" sm>Update</Btn></td></tr>
            <tr><td>Supt — Capt. Nair</td><td>L6</td><td>New company policy: All medicals must be uploaded within 48hrs</td><td><Badge tone="gn">Policy</Badge></td><td>May 20</td><td><Badge tone="bl">Info</Badge></td><td><Badge tone="gn">Noted</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Acknowledge / Respond</h4>
        <FormRow>
          <Field label="Select Task"><select><option>SIRE docs — MV Horizon (CO directive)</option><option>COC upload — Capt. Mehta (CO task)</option><option>ISM audit docs — MV Neptune (Supt task)</option></select></Field>
          <Field label="Response"><select><option>Acknowledged — will complete by deadline</option><option>In Progress — update</option><option>Completed</option><option>Need Clarification</option><option>Request Extension</option></select></Field>
        </FormRow>
        <FormRow><Field label="Notes"><textarea placeholder="Progress update or response details..." /></Field></FormRow>
        <FormRow><Field label="Attach Evidence"><input type="file" accept=".pdf,.jpg,.png" /></Field></FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-check">Submit Response</Btn></div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Policies &amp; Circulars from Management</h4>
        <Table>
          <tbody>
            <tr><th>Circular</th><th>From</th><th>Date</th><th>Category</th><th>Status</th><th>Action</th></tr>
            <tr><td>Medical upload 48hr policy</td><td>Supt (L6)</td><td>May 20</td><td>Document Control</td><td><Badge tone="gn">Noted</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>New flag endorsement process for Marshall Islands</td><td>CO (L7)</td><td>May 15</td><td>Flag State</td><td><Badge tone="gn">Noted</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>Updated SIRE 2.0 VIQ checklist</td><td>DPA (L4)</td><td>May 10</td><td>Audit</td><td><Badge tone="gn">Noted</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- Downward Links ----------- */
SCREEN_REGISTRY['s-downlinks'] = function DownlinksScreen({ getTab, setTab }) {
  const t = getTab('dnl');
  return (
    <Card>
      <CardHeader title="Downward Links — Assistants" icon="fa-arrow-down" iconColor="var(--ca-text2)" />
      <Tabs tabs={['Delegated Tasks', 'Assign Task']} current={t} onChange={(i) => setTab('dnl', i)} />
      <TabPanel active={t === 0}>
        <InfoBar tone="yl" icon="fa-info-circle">As Level 9, you are near the base of the RBAC hierarchy. Downward delegation is limited to temporary assistants, interns, or contract scanning staff if available.</InfoBar>
        <Table>
          <tbody>
            <tr><th>Person</th><th>Role</th><th>Task Assigned</th><th>Due</th><th>Status</th><th>Action</th></tr>
            <tr><td>Intern — Arun K.</td><td>Document Scanning</td><td>Scan Q1 expired medicals for archiving</td><td>May 31</td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Check</Btn></td></tr>
            <tr><td>Contract Staff — Mary T.</td><td>Data Entry</td><td>Update crew contact details from shore leave forms</td><td>May 30</td><td><Badge tone="gn">Completed</Badge></td><td><Btn tone="s" sm>Verify</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Assign Task to Assistant</h4>
        <FormRow>
          <Field label="Assign To"><select><option>Intern — Arun K.</option><option>Contract Staff — Mary T.</option></select></Field>
          <Field label="Task Category"><select><option>Document Scanning</option><option>Data Entry</option><option>Filing / Archiving</option><option>Photocopying</option><option>Courier / Dispatch</option></select></Field>
        </FormRow>
        <FormRow><Field label="Task Description"><textarea placeholder="Describe the task..." /></Field></FormRow>
        <FormRow>
          <Field label="Deadline"><input type="date" /></Field>
          <Field label="Priority"><select><option>Normal</option><option>High</option><option>Low</option></select></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-paper-plane">Assign Task</Btn></div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Vessel & Department Links ----------- */
SCREEN_REGISTRY['s-vessellinks'] = function VesselLinksScreen({ getTab, setTab }) {
  const t = getTab('vsl');
  return (
    <Card>
      <CardHeader title="Vessel & Department Links" icon="fa-ship" iconColor="var(--ca-bl)" />
      <Tabs tabs={['Vessel Communications', 'Send Message', 'Department Links']} current={t} onChange={(i) => setTab('vsl', i)} />
      <TabPanel active={t === 0}>
        <h4>Communications with Vessels</h4>
        <Table>
          <tbody>
            <tr><th>Vessel</th><th>Master</th><th>Last Communication</th><th>Pending Requests</th><th>Doc Status</th><th>Action</th></tr>
            <tr><td>MV Horizon</td><td>Capt. Mehta</td><td>May 28 — Bosun medical renewal</td><td>2</td><td><Badge tone="yl">97%</Badge></td><td><Btn tone="s" sm>Message</Btn></td></tr>
            <tr><td>MV Neptune</td><td>Capt. Singh</td><td>May 27 — Cabin docs for 2/E</td><td>1</td><td><Badge tone="yl">92%</Badge></td><td><Btn tone="s" sm>Message</Btn></td></tr>
            <tr><td>MV Oceanic Star</td><td>Capt. Iyer</td><td>May 25 — Routine</td><td>0</td><td><Badge tone="yl">89%</Badge></td><td><Btn tone="s" sm>Message</Btn></td></tr>
            <tr><td>MV Pacific Voyager</td><td>Capt. Rao</td><td>May 25 — AB replacement</td><td>1</td><td><Badge tone="gn">96%</Badge></td><td><Btn tone="s" sm>Message</Btn></td></tr>
            <tr><td>MV Atlantic Pride</td><td>Capt. Thomas</td><td>May 24 — STCW certs sent</td><td>0</td><td><Badge tone="gn">98%</Badge></td><td><Btn tone="s" sm>Message</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Send Message to Vessel</h4>
        <FormRow>
          <Field label="Vessel"><select><option>MV Horizon — Capt. Mehta</option><option>MV Neptune — Capt. Singh</option><option>MV Oceanic Star — Capt. Iyer</option><option>MV Pacific Voyager — Capt. Rao</option><option>MV Atlantic Pride — Capt. Thomas</option></select></Field>
          <Field label="Category"><select><option>Document Request</option><option>Document Delivery</option><option>Crew Change Info</option><option>General Query</option></select></Field>
        </FormRow>
        <FormRow><Field label="Message"><textarea placeholder="Message to vessel..." style={{ minHeight: 80 }} /></Field></FormRow>
        <FormRow><Field label="Attach Files"><input type="file" accept=".pdf,.jpg,.png,.doc" multiple /></Field></FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-paper-plane">Send</Btn></div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Department Links</h4>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(220px,1fr))', gap: 12 }}>
          {[
            { icon: 'fa-building', color: 'var(--ca-brand)', title: 'Technical Dept', desc: 'Vessel certificates, class surveys, maintenance docs' },
            { icon: 'fa-shield-halved', color: 'var(--ca-rd)', title: 'Safety / QHSE', desc: 'Safety reports, drill records, ISM compliance' },
            { icon: 'fa-users', color: 'var(--ca-bl)', title: 'HR & Welfare', desc: 'Payroll, leave, insurance, grievance' },
            { icon: 'fa-graduation-cap', color: 'var(--ca-pp)', title: 'Training', desc: 'Course enrollment, CBT, certificate renewal' },
            { icon: 'fa-coins', color: 'var(--ca-yl)', title: 'Finance', desc: 'Travel claims, medical reimbursements' },
            { icon: 'fa-gavel', color: 'var(--ca-text2)', title: 'Legal', desc: 'P&I correspondence, flag state issues' },
          ].map((d) => (
            <Card key={d.title} style={{ borderLeft: `4px solid ${d.color}` }}>
              <h4 style={{ fontSize: 13 }}>
                <i className={`fa-solid ${d.icon}`} style={{ color: d.color }}></i> {d.title}
              </h4>
              <div style={{ fontSize: 12, color: 'var(--ca-text2)' }}>{d.desc}</div>
              <div style={{ marginTop: 8 }}><Btn tone="s" sm>Contact</Btn></div>
            </Card>
          ))}
        </div>
      </TabPanel>
    </Card>
  );
};

/* ----------- RBAC Hierarchy ----------- */
SCREEN_REGISTRY['s-hierarchy'] = function HierarchyScreen({ getTab, setTab }) {
  const t = getTab('hrc');
  const levels = [
    { rank: 'Level 1', name: 'Managing Director', person: 'Mr. Anand (MD)' },
    { rank: 'Level 2', name: 'Fleet Director', person: 'Capt. Reddy' },
    { rank: 'Level 3', name: 'HR Director', person: 'Mrs. Kaur' },
    { rank: 'Level 4', name: 'DPA', person: 'Capt. Krishnan' },
    { rank: 'Level 5', name: 'Crewing Manager', person: 'Mr. Saxena' },
    { rank: 'Level 6', name: 'Superintendent', person: 'Capt. Nair' },
    { rank: 'Level 7', name: 'Crewing Officer', person: 'Priya Sharma' },
  ];
  return (
    <Card>
      <CardHeader title="RBAC Hierarchy" icon="fa-sitemap" iconColor="var(--ca-brand)" />
      <Tabs tabs={['Hierarchy Map', 'Connected Portals']} current={t} onChange={(i) => setTab('hrc', i)} />
      <TabPanel active={t === 0}>
        <div className="ca-hierarchy-map">
          {levels.map((lv) => (
            <React.Fragment key={lv.rank}>
              <div className="ca-hierarchy-card">
                <div className="ca-hc-rank">{lv.rank}</div>
                <div className="ca-hc-name">{lv.name}</div>
                <div className="ca-hc-person">{lv.person}</div>
              </div>
              <div style={{ fontSize: 20, color: 'var(--ca-brand)' }}>│</div>
            </React.Fragment>
          ))}
          <div className="ca-hierarchy-card" style={{ border: '3px solid var(--ca-brand)', background: 'var(--ca-brand-light)', color: '#fff' }}>
            <div className="ca-hc-rank">★ Level 9 — YOU</div>
            <div className="ca-hc-name">Crewing Coordinator &amp; Doc Controller</div>
            <div className="ca-hc-person">Rajesh Kumar</div>
          </div>
        </div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Connected Portals</h4>
        <InfoBar icon="fa-sitemap">Your position in the DexCentral RBAC hierarchy. You receive tasks from CO (L7) and Superintendent (L6) and coordinate with vessels and external parties.</InfoBar>
        <Table>
          <tbody>
            <tr><th>Portal</th><th>Level</th><th>Person</th><th>Relationship</th></tr>
            <tr><td>Crewing Officer Portal</td><td>L7</td><td>Priya Sharma</td><td>Direct Supervisor — assigns tasks, reviews work</td></tr>
            <tr><td>Superintendent Portal</td><td>L6</td><td>Capt. Nair</td><td>Senior Supervisor — audit tasks, compliance directives</td></tr>
            <tr><td>Crewing Manager Portal</td><td>L5</td><td>Mr. Saxena</td><td>Management — policy, strategic direction</td></tr>
            <tr><td>DPA Portal</td><td>L4</td><td>Capt. Krishnan</td><td>Audit authority — ISM compliance</td></tr>
            <tr><td>Manning Agent Portal</td><td>External</td><td>SeaLink Crew</td><td>Candidate documents, sourcing</td></tr>
            <tr><td>Port Agent Portal</td><td>External</td><td>Various</td><td>Visa, port clearance, logistics</td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- Smart Expiry Alerts ----------- */
SCREEN_REGISTRY['s-aialerts'] = function AiAlertsScreen({ openModal, getTab, setTab }) {
  const t = getTab('alt');
  return (
    <Card>
      <CardHeader title="Smart Expiry Alerts" icon="fa-bell" iconColor="var(--ca-yl)" />
      <Tabs tabs={['AI Recommendations', 'Alert Digest']} current={t} onChange={(i) => setTab('alt', i)} />
      <TabPanel active={t === 0}>
        <InfoBar tone="bl" icon="fa-bell">AI-powered expiry prediction. Analyzes renewal timelines, flag state processing times, and training availability to recommend when to start renewal processes for optimal timing.</InfoBar>
        <h4>AI Renewal Recommendations</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Document</th><th>Expiry</th><th>AI Recommendation</th><th>Reason</th><th>Action</th></tr>
            <tr><td>Bosun Fernandes</td><td>Medical Fitness</td><td>Jun 04 (7d)</td><td><Badge tone="rd">Start NOW — CRITICAL</Badge></td><td>Medical exams take 2–3 days + 1 day processing</td><td><Btn tone="d" sm>Urgent</Btn></td></tr>
            <tr><td>OS Varma</td><td>Medical Fitness</td><td>Jul 05 (38d)</td><td><Badge tone="yl">Schedule for Jun 15</Badge></td><td>Allow 20 days buffer for appointment + processing</td><td><Btn tone="w" sm>Schedule</Btn></td></tr>
            <tr><td>Capt. Mehta</td><td>COC (Master)</td><td>Aug 08 (72d)</td><td><Badge tone="gn">On Track — already renewing</Badge></td><td>DG Shipping renewal takes ~45 days, applied May 15</td><td><Btn tone="s" sm>Monitor</Btn></td></tr>
            <tr><td>AB Thomas</td><td>BST Certificate</td><td>Jun 01 (4d)</td><td><Badge tone="rd">Enrolled — monitor completion</Badge></td><td>Currently at MERI Mumbai, should complete by May 31</td><td><Btn tone="s" sm>Check</Btn></td></tr>
            <tr><td>2/O Patel</td><td>Medical + MI Endorsement</td><td>Aug 2026</td><td><Badge tone="bl">Plan for Jul — batch both renewals</Badge></td><td>Scheduling both during same shore leave saves time</td><td><Btn tone="s" sm>Plan</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Alert Digest</h4>
        <InfoBar tone="rd"><strong>Critical (0–7 days):</strong> 3 documents — immediate action required</InfoBar>
        <InfoBar tone="yl"><strong>Warning (8–30 days):</strong> 7 documents — plan renewal now</InfoBar>
        <InfoBar tone="bl"><strong>Notice (31–90 days):</strong> 12 documents — schedule proactively</InfoBar>
        <h4 style={{ marginTop: 14 }}>Auto-Notification Log</h4>
        <Table>
          <tbody>
            <tr><th>Alert</th><th>Sent To</th><th>Date</th><th>Channel</th><th>Status</th></tr>
            <tr><td>Bosun Fernandes Medical — 7 day critical</td><td>CO Priya + You</td><td>May 28</td><td>Email + Dashboard</td><td><Badge tone="gn">Delivered</Badge></td></tr>
            <tr><td>AB Thomas BST — 4 day critical</td><td>CO Priya + You</td><td>May 28</td><td>Email + Dashboard</td><td><Badge tone="gn">Delivered</Badge></td></tr>
            <tr><td>3/E Gupta Panama Endorsement — expired</td><td>CO Priya + Supt Nair</td><td>May 27</td><td>Email + Escalation</td><td><Badge tone="gn">Delivered</Badge></td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- AI Assistant ----------- */
SCREEN_REGISTRY['s-aiassist'] = function AiAssistScreen() {
  // `--ca-surface-soft` is a theme-aware variable defined in
  // CrewingAssistantPortal.css. It resolves to a near-white panel in light
  // mode and a raised dark-slate surface in dark mode, so the quick-question
  // strip and AI response card adapt automatically when the user toggles
  // themes from the top bar.
  return (
    <Card>
      <CardHeader title="AI Assistant" icon="fa-wand-magic-sparkles" iconColor="var(--ca-pp)" />
      <InfoBar tone="bl" icon="fa-wand-magic-sparkles">AI-powered assistant for document control queries. Ask about document requirements, flag state procedures, compliance checks, and more.</InfoBar>
      <div style={{ background: 'var(--ca-surface-soft)', borderRadius: 10, padding: 16, marginBottom: 14, border: '1px solid var(--ca-border)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, marginBottom: 8, color: 'var(--ca-text2)' }}>Quick Questions</div>
        <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
          <Btn tone="s" sm>What documents expire this week?</Btn>
          <Btn tone="s" sm>Flag endorsement process for Panama?</Btn>
          <Btn tone="s" sm>SIRE checklist for crew docs?</Btn>
          <Btn tone="s" sm>MLC medical requirements?</Btn>
          <Btn tone="s" sm>How to archive expired docs?</Btn>
        </div>
      </div>
      <FormRow><Field label="Ask AI Assistant"><textarea placeholder="Type your question about documents, compliance, procedures..." style={{ minHeight: 80 }} /></Field></FormRow>
      <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-wand-magic-sparkles">Ask AI</Btn></div>
      <div style={{ marginTop: 16, padding: 16, background: 'var(--ca-surface-soft)', borderRadius: 10, border: '1px solid var(--ca-border)', color: 'var(--ca-text)' }}>
        <div style={{ fontSize: 12, fontWeight: 600, color: 'var(--ca-brand)', marginBottom: 8 }}>
          <i className="fa-solid fa-robot"></i> AI Response
        </div>
        <div style={{ fontSize: 13, lineHeight: 1.6 }}>
          Based on your query, here are the documents expiring this week: Bosun Fernandes (Medical — Jun 04), AB Thomas (BST — Jun 01), 3/E Gupta (Panama Endorsement — May 30). I recommend prioritizing the Bosun&apos;s medical as it requires immediate scheduling, and following up on AB Thomas&apos;s BST course completion at MERI Mumbai.
        </div>
      </div>
    </Card>
  );
};

/* ----------- Settings ----------- */
SCREEN_REGISTRY['s-settings'] = function SettingsScreen({ getTab, setTab }) {
  const t = getTab('stg');
  return (
    <Card>
      <CardHeader title="Settings" icon="fa-gear" iconColor="var(--ca-text2)" />
      <Tabs tabs={['Profile', 'Notifications']} current={t} onChange={(i) => setTab('stg', i)} />
      <TabPanel active={t === 0}>
        <h4>Profile Settings</h4>
        <FormRow>
          <Field label="Full Name"><input type="text" defaultValue="Rajesh Kumar" /></Field>
          <Field label="Employee ID"><input type="text" defaultValue="CRD-CC-009" readOnly /></Field>
          <Field label="Email"><input type="email" defaultValue="rajesh.kumar@dexcentral.net" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Phone"><input type="tel" defaultValue="+91 99887 76655" /></Field>
          <Field label="Department"><input type="text" defaultValue="Crewing — Document Control" readOnly /></Field>
          <Field label="Location"><input type="text" defaultValue="Mumbai Office" /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-save">Save Profile</Btn></div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Notification Preferences</h4>
        <FormRow>
          <Field label="Email Notifications"><select><option>All Notifications</option><option>Critical &amp; Urgent Only</option><option>Disabled</option></select></Field>
          <Field label="Expiry Alert Lead Time"><select><option>90 days</option><option>60 days</option><option>30 days</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Task Assignment Alerts"><select><option>Immediate</option><option>Daily Digest</option><option>Disabled</option></select></Field>
          <Field label="Dashboard Refresh"><select><option>Real-time</option><option>Every 15 min</option><option>Every hour</option></select></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" icon="fa-save">Save Preferences</Btn></div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Activity Log ----------- */
SCREEN_REGISTRY['s-auditlog'] = function AuditLogScreen() {
  return (
    <Card>
      <CardHeader title="Activity Log" icon="fa-clock-rotate-left" iconColor="var(--ca-text2)" />
      <FormRow>
        <Field label="Filter"><select><option>All Activities</option><option>Document Uploads</option><option>Task Completions</option><option>Escalations</option><option>Messages</option><option>Login/Logout</option></select></Field>
        <Field label="Date"><select><option>Today</option><option>Last 7 Days</option><option>This Month</option><option>Custom</option></select></Field>
      </FormRow>
      <Table>
        <tbody>
          <tr><th>Time</th><th>Action</th><th>Details</th><th>Category</th></tr>
          <tr><td>May 28, 10:30</td><td>Document Upload</td><td>Uploaded COC_Master_AvinashMehta.pdf — verified and filed</td><td><Badge tone="bl">Document</Badge></td></tr>
          <tr><td>May 28, 09:15</td><td>Document Upload</td><td>Uploaded GMDSS_Renewal_Desai.pdf — auto-filed</td><td><Badge tone="bl">Document</Badge></td></tr>
          <tr><td>May 28, 09:00</td><td>Task Acknowledged</td><td>Acknowledged SIRE doc prep task from CO</td><td><Badge tone="gn">Task</Badge></td></tr>
          <tr><td>May 27, 16:30</td><td>Message Received</td><td>SIRE inspection scheduled — from Supt Nair</td><td><Badge tone="pp">Message</Badge></td></tr>
          <tr><td>May 27, 16:00</td><td>Document Upload</td><td>Uploaded Medical_Scan_Fernandes.jpg — needs review</td><td><Badge tone="yl">Document</Badge></td></tr>
          <tr><td>May 27, 15:30</td><td>Flag Endorsement</td><td>Submitted Panama endorsement application — C/E Das</td><td><Badge tone="bl">Flag State</Badge></td></tr>
          <tr><td>May 27, 14:00</td><td>Travel Booking</td><td>Confirmed Mumbai→Singapore flight for 2/E Ramesh</td><td><Badge tone="gn">Travel</Badge></td></tr>
          <tr><td>May 27, 11:00</td><td>Login</td><td>Logged in from Mumbai Office</td><td><Badge tone="gy">System</Badge></td></tr>
        </tbody>
      </Table>
    </Card>
  );
};
