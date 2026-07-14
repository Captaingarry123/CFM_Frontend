import React from 'react';
import SCREEN_REGISTRY from './screenRegistry';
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

/* ----------- Travel Coordination ----------- */
SCREEN_REGISTRY['s-travel'] = function TravelScreen({ getTab, setTab }) {
  const t = getTab('trv');
  return (
    <Card>
      <CardHeader title="Travel Coordination" icon="fa-plane" iconColor="var(--ca-bl)" />
      <Tabs
        tabs={['Active Bookings', 'Book Travel', 'Crew Itinerary Builder', 'Issued Itineraries', 'History']}
        current={t}
        onChange={(i) => setTab('trv', i)}
      />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-plane">Coordinate travel for crew changes — flights, hotels, port transfers. Book through approved agents or SkyNav B2B portal. All bookings require CO (L7) approval for amounts &gt; $1,000.</InfoBar>
        <div className="ca-sg">
          <Stat name="Active Bookings" value="7" color="var(--ca-bl)" />
          <Stat name="Pending Approval" value="3" color="var(--ca-yl)" />
          <Stat name="Completed This Month" value="12" color="var(--ca-gn)" />
          <Stat name="Monthly Budget Used" value="68%" color="var(--ca-yl)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Route</th><th>Date</th><th>Flight</th><th>Hotel</th><th>Transfer</th><th>Cost</th><th>Status</th><th>Action</th></tr>
            <tr><td>2/E Ramesh K.</td><td>Mumbai → Singapore</td><td>May 30</td><td><Badge tone="gn">Booked</Badge></td><td><Badge tone="gn">Booked</Badge></td><td><Badge tone="yl">Pending</Badge></td><td>$580</td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>Manage</Btn></td></tr>
            <tr><td>AB D. Nair</td><td>Kochi → Fujairah</td><td>Jun 02</td><td><Badge tone="yl">Quoted</Badge></td><td><Badge tone="gy">N/A</Badge></td><td><Badge tone="gy">TBD</Badge></td><td>$420 est.</td><td><Badge tone="yl">Pending Approval</Badge></td><td><Btn tone="s" sm>Book</Btn></td></tr>
            <tr><td>Fitter S. Rao</td><td>Vizag → Mumbai</td><td>Jun 05</td><td><Badge tone="gy">Not Started</Badge></td><td><Badge tone="gy">—</Badge></td><td><Badge tone="gy">—</Badge></td><td>—</td><td><Badge tone="rd">Delayed</Badge></td><td><Btn tone="w" sm>Start</Btn></td></tr>
            <tr><td>3/O K. Iyer</td><td>Jebel Ali → Chennai</td><td>May 29</td><td><Badge tone="gn">Booked</Badge></td><td><Badge tone="gy">N/A</Badge></td><td><Badge tone="gn">Arranged</Badge></td><td>$340</td><td><Badge tone="gn">Confirmed</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>Cook R. D&apos;Souza</td><td>Singapore → Goa</td><td>May 30</td><td><Badge tone="yl">Pending</Badge></td><td><Badge tone="gy">N/A</Badge></td><td><Badge tone="gy">TBD</Badge></td><td>$380 est.</td><td><Badge tone="yl">Pending</Badge></td><td><Btn tone="s" sm>Book</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 16 }}>Quick Booking Update</h4>
        <FormRow>
          <Field label="Select Booking"><select><option>2/E Ramesh — Mumbai→Singapore, May 30</option><option>AB D. Nair — Kochi→Fujairah, Jun 02</option><option>Fitter S. Rao — Vizag→Mumbai, Jun 05</option><option>Cook D&apos;Souza — Singapore→Goa, May 30</option></select></Field>
          <Field label="Update"><select><option>Flight Booked — PNR</option><option>Hotel Confirmed</option><option>Transfer Arranged</option><option>Booking Cancelled</option><option>Flight Rescheduled</option></select></Field>
          <Field label="Reference / PNR"><input type="text" placeholder="PNR or booking ref..." /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}><Btn tone="p" sm icon="fa-save">Update Booking</Btn></div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Book Travel</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>AB D. Nair — Joining MV Horizon</option><option>Fitter S. Rao — Joining MV Oceanic Star</option><option>Cook R. D&apos;Souza — Leaving MV Neptune</option></select></Field>
          <Field label="Travel Type"><select><option>Joining — Home to Port</option><option>Leaving — Port to Home</option><option>Emergency Repatriation</option><option>Medical Evacuation</option><option>Shore Leave Return</option></select></Field>
        </FormRow>
        <h4 style={{ marginTop: 14 }}>Flight Details</h4>
        <FormRow>
          <Field label="Origin"><input type="text" placeholder="Departure city/airport" /></Field>
          <Field label="Destination"><input type="text" placeholder="Arrival city/airport" /></Field>
          <Field label="Travel Date"><input type="date" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Preferred Airline"><select><option>Any / Best Price</option><option>Air India</option><option>Emirates</option><option>Qatar Airways</option><option>Singapore Airlines</option><option>IndiGo</option></select></Field>
          <Field label="Class"><select><option>Economy</option><option>Premium Economy</option><option>Business (requires Supt approval)</option></select></Field>
          <Field label="Budget Agent"><select><option>SkyNav B2B Portal</option><option>Cox &amp; Kings Maritime</option><option>Sealink Travel</option><option>Direct Airline</option></select></Field>
        </FormRow>
        <h4 style={{ marginTop: 14 }}>Hotel (if needed)</h4>
        <FormRow>
          <Field label="Hotel Required"><select><option>Yes — Transit</option><option>Yes — Pre-joining</option><option>No</option></select></Field>
          <Field label="Check-in"><input type="date" /></Field>
          <Field label="Check-out"><input type="date" /></Field>
        </FormRow>
        <h4 style={{ marginTop: 14 }}>Port Transfer</h4>
        <FormRow>
          <Field label="Transfer Required"><select><option>Yes — Airport to Port</option><option>Yes — Port to Airport</option><option>Yes — Both</option><option>No — Self-arrange</option></select></Field>
          <Field label="Port Agent"><input type="text" placeholder="Local agent name" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Estimated Total Cost (USD)"><input type="number" placeholder="Total estimate" /></Field>
          <Field label="Notes"><textarea placeholder="Special requirements, dietary, wheelchair..." /></Field>
        </FormRow>
        <div style={{ marginTop: 12 }}>
          <Btn tone="p" icon="fa-plane">Submit Booking Request</Btn>{' '}
          <Btn tone="s">Save Draft</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up">Request CO Approval (&gt;$1000)</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <InfoBar tone="bl" icon="fa-route"><strong>Door-to-Door Itinerary:</strong> Build a complete travel itinerary for crew — from home pickup to vessel/platform arrival. Once issued, the itinerary is visible on the <strong>Crew Self-Service Portal</strong> and shared with the <strong>Port Agent Portal</strong> for arrival coordination.</InfoBar>
        <h4><i className="fa-solid fa-user" style={{ color: 'var(--ca-brand)' }}></i> Step 1 — Crew &amp; Assignment Details</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>2/E Ramesh K. — Joining MV Neptune</option><option>AB D. Nair — Joining MV Horizon</option><option>Fitter S. Rao — Joining MV Oceanic Star</option><option>3/O K. Iyer — Leaving MV Pacific Voyager (Return)</option><option>Cook R. D&apos;Souza — Leaving MV Neptune (Return)</option></select></Field>
          <Field label="Itinerary Type"><select><option>Joining — Home to Vessel/Platform</option><option>Leaving — Vessel/Platform to Home</option><option>Transfer — Vessel to Vessel</option><option>Emergency Repatriation</option></select></Field>
          <Field label="Vessel / Platform"><select><option>MV Neptune — Singapore</option><option>MV Horizon — Fujairah</option><option>MV Oceanic Star — Mumbai</option><option>Platform Alpha — Abu Dhabi (Offshore)</option></select></Field>
        </FormRow>

        <hr style={{ margin: '18px 0', borderColor: 'var(--ca-border)' }} />
        <h4><i className="fa-solid fa-house" style={{ color: 'var(--ca-gn)' }}></i> Step 2 — Home Pickup</h4>
        <FormRow><Field label="Pickup Address"><textarea placeholder="Full home address for pickup..." style={{ minHeight: 50 }} /></Field></FormRow>
        <FormRow>
          <Field label="Pickup Date"><input type="date" /></Field>
          <Field label="Pickup Time"><input type="time" /></Field>
          <Field label="Pickup Arranged By"><select><option>Company — Will send vehicle</option><option>Agent — Local pickup</option><option>Self-arrange (reimbursable)</option><option>Family drop-off at airport</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Driver Name"><input type="text" placeholder="Driver name..." /></Field>
          <Field label="Driver Contact Number"><input type="tel" placeholder="+91 xxxxx xxxxx" /></Field>
          <Field label="Vehicle Number / Type"><input type="text" placeholder="e.g. MH-02-AB-1234 / Sedan" /></Field>
        </FormRow>
        <FormRow><Field label="Pickup Notes"><input type="text" placeholder="Landmark, gate number, early morning note..." /></Field></FormRow>

        <hr style={{ margin: '18px 0', borderColor: 'var(--ca-border)' }} />
        <h4><i className="fa-solid fa-plane-departure" style={{ color: 'var(--ca-bl)' }}></i> Step 3 — Flight / Travel Details</h4>
        <InfoBar tone="yl" icon="fa-lightbulb">For multi-leg journeys (e.g. domestic + international), fill Leg 1 and Leg 2 separately. Crew will see all legs in their itinerary.</InfoBar>

        <div style={{ background: 'var(--ca-surface-soft)', borderRadius: 10, padding: 14, marginBottom: 14, border: '1px solid var(--ca-border)' }}>
          <h4 style={{ fontSize: 13, color: 'var(--ca-brand)' }}>✈ Flight Leg 1 (Primary)</h4>
          <FormRow>
            <Field label="Airline"><select><option>Air India</option><option>Emirates</option><option>Qatar Airways</option><option>IndiGo</option><option>Singapore Airlines</option><option>Etihad</option><option>SpiceJet</option><option>Vistara</option><option>Other</option></select></Field>
            <Field label="Flight Number"><input type="text" placeholder="e.g. AI-456" /></Field>
            <Field label="PNR / Booking Ref"><input type="text" placeholder="e.g. ABC123" /></Field>
          </FormRow>
          <FormRow>
            <Field label="Departure Airport"><input type="text" placeholder="e.g. Mumbai (BOM)" /></Field>
            <Field label="Departure Date"><input type="date" /></Field>
            <Field label="Departure Time"><input type="time" /></Field>
          </FormRow>
          <FormRow>
            <Field label="Arrival Airport"><input type="text" placeholder="e.g. Singapore (SIN)" /></Field>
            <Field label="Arrival Date"><input type="date" /></Field>
            <Field label="Arrival Time (Local)"><input type="time" /></Field>
          </FormRow>
          <FormRow>
            <Field label="Terminal"><input type="text" placeholder="Terminal 2" /></Field>
            <Field label="Baggage Allowance"><input type="text" placeholder="e.g. 30 kg + 7 kg cabin" /></Field>
            <Field label="Boarding Time"><input type="time" /></Field>
          </FormRow>
          <FormRow><Field label="E-Ticket Number"><input type="text" placeholder="098-1234567890" /></Field></FormRow>
        </div>

        <div style={{ background: 'var(--ca-surface-soft)', borderRadius: 10, padding: 14, marginBottom: 14, border: '1px solid var(--ca-border)' }}>
          <h4 style={{ fontSize: 13, color: 'var(--ca-text2)' }}>✈ Flight Leg 2 (Connecting — if applicable)</h4>
          <FormRow>
            <Field label="Airline"><select><option>N/A — Direct Flight</option><option>Air India</option><option>Emirates</option><option>Qatar Airways</option><option>IndiGo</option><option>Singapore Airlines</option><option>Etihad</option><option>Other</option></select></Field>
            <Field label="Flight Number"><input type="text" placeholder="e.g. EK-502" /></Field>
            <Field label="PNR"><input type="text" placeholder="Same or different PNR" /></Field>
          </FormRow>
          <FormRow>
            <Field label="Departure Airport"><input type="text" placeholder="e.g. Dubai (DXB)" /></Field>
            <Field label="Departure Time"><input type="time" /></Field>
            <Field label="Arrival Airport"><input type="text" placeholder="e.g. Singapore (SIN)" /></Field>
          </FormRow>
          <FormRow>
            <Field label="Arrival Date"><input type="date" /></Field>
            <Field label="Arrival Time (Local)"><input type="time" /></Field>
            <Field label="Transit Time"><input type="text" placeholder="e.g. 3 hours layover" /></Field>
          </FormRow>
        </div>

        <hr style={{ margin: '18px 0', borderColor: 'var(--ca-border)' }} />
        <h4><i className="fa-solid fa-plane-arrival" style={{ color: 'var(--ca-gn)' }}></i> Step 4 — Arrival &amp; Pickup at Destination</h4>
        <FormRow>
          <Field label="Pickup Arranged By"><select><option>Port Agent</option><option>Company Vehicle</option><option>Platform Logistics / PRO</option><option>Self-arrange (reimbursable)</option></select></Field>
          <Field label="Port Agent Name"><input type="text" placeholder="Agent company name..." /></Field>
          <Field label="Port Agent Contact"><input type="tel" placeholder="+65 xxxx xxxx or +971 xx xxx xxxx" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Driver Name (Destination)"><input type="text" placeholder="Driver picking up at arrival airport" /></Field>
          <Field label="Driver Contact"><input type="tel" placeholder="Driver mobile number" /></Field>
          <Field label="Vehicle Number / Type"><input type="text" placeholder="e.g. SG-1234A / Van" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Meeting Point"><input type="text" placeholder="e.g. Arrival Hall, Gate 3, holding sign" /></Field>
          <Field label="Drop Point"><select><option>Shore Accommodation — Company House</option><option>Direct to Port / Vessel</option><option>Direct to Heliport</option><option>Hotel (Transit)</option><option>Agent Office</option><option>Badge / ID Office</option></select></Field>
        </FormRow>

        <hr style={{ margin: '18px 0', borderColor: 'var(--ca-border)' }} />
        <h4><i className="fa-solid fa-building" style={{ color: 'var(--ca-yl)' }}></i> Step 5 — Accommodation / Waiting Details</h4>
        <FormRow>
          <Field label="Accommodation Required"><select><option>Yes — Company Shore House</option><option>Yes — Hotel (transit/overnight)</option><option>No — Direct to vessel</option><option>No — Direct to heliport</option></select></Field>
          <Field label="Accommodation Name"><input type="text" placeholder="Shore House Fujairah / Hotel name" /></Field>
          <Field label="Accommodation Address"><input type="text" placeholder="Full address for driver" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Accommodation Contact"><input type="tel" placeholder="Reception / caretaker number" /></Field>
          <Field label="Check-In Date & Time"><input type="datetime-local" /></Field>
          <Field label="Expected Check-Out"><input type="datetime-local" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Waiting For"><select><option>Offshore ID / Badge Processing</option><option>Port Clearance / Immigration</option><option>Vessel Berthing</option><option>Helicopter Slot</option><option>Launch / Boat Transfer</option><option>Nothing — Direct boarding</option></select></Field>
          <Field label="Expected Wait (days)"><input type="number" min="0" placeholder="0 if direct" /></Field>
        </FormRow>

        <hr style={{ margin: '18px 0', borderColor: 'var(--ca-border)' }} />
        <h4><i className="fa-solid fa-ship" style={{ color: 'var(--ca-brand)' }}></i> Step 6 — Final Leg to Vessel / Platform</h4>
        <FormRow>
          <Field label="Mode"><select><option>Vehicle — Port Transfer</option><option>Helicopter</option><option>Launch / Workboat</option><option>Walk — Port alongside</option></select></Field>
          <Field label="Departure From"><input type="text" placeholder="Shore house, heliport, port gate..." /></Field>
          <Field label="Expected Boarding Date"><input type="date" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Expected Boarding Time"><input type="time" /></Field>
          <Field label="Vehicle / Heli Details"><input type="text" placeholder="Vehicle no, helicopter flight no..." /></Field>
          <Field label="Vessel / Platform Contact"><input type="text" placeholder="Master phone, platform radio ch." /></Field>
        </FormRow>

        <hr style={{ margin: '18px 0', borderColor: 'var(--ca-border)' }} />
        <h4><i className="fa-solid fa-bell" style={{ color: 'var(--ca-rd)' }}></i> Step 7 — Notifications &amp; Alerts</h4>
        <FormRow>
          <Field label="Notify Port Agent"><select><option>Yes — Send arrival alert with itinerary</option><option>No — Not required</option></select></Field>
          <Field label="Port Agent Email"><input type="email" placeholder="agent@portservices.com" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Notify Master / Platform OIM"><select><option>Yes — Send ETA notification</option><option>No</option></select></Field>
          <Field label="Notify Crew (via SMS/Email)"><select><option>Yes — Send full itinerary to crew</option><option>Yes — Send via WhatsApp</option><option>No — Will hand-deliver</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Crew Mobile"><input type="tel" placeholder="Crew member's mobile for itinerary" /></Field>
          <Field label="Crew Email"><input type="email" placeholder="Crew member's email" /></Field>
        </FormRow>

        <hr style={{ margin: '18px 0', borderColor: 'var(--ca-border)' }} />
        <h4><i className="fa-solid fa-phone" style={{ color: 'var(--ca-brand-dark)' }}></i> Emergency Contacts</h4>
        <FormRow>
          <Field label="Company 24hr Contact"><input type="tel" defaultValue="+91 22 4000 1234" /></Field>
          <Field label="Coordinator (You)"><input type="tel" defaultValue="+91 99887 76655" /></Field>
          <Field label="CO — Priya Sharma"><input type="tel" defaultValue="+91 98765 43210" /></Field>
        </FormRow>
        <FormRow><Field label="Special Instructions for Crew"><textarea placeholder="Carry original COC, passport, CDC. Wear company uniform at airport..." style={{ minHeight: 70 }} /></Field></FormRow>
        <div style={{ marginTop: 16, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
          <Btn tone="p" icon="fa-paper-plane">Issue Itinerary</Btn>
          <Btn tone="s" icon="fa-save">Save Draft</Btn>
          <Btn tone="s" icon="fa-eye">Preview Itinerary</Btn>
          <Btn tone="s" icon="fa-print">Print Itinerary</Btn>
          <Btn tone="w" icon="fa-bell">Send Alerts to Port Agent &amp; Master</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 3}>
        <InfoBar icon="fa-list-check">All issued itineraries. These are visible on the <strong>Crew Self-Service Portal</strong> (crew sees their own itinerary) and shared with the <strong>Port Agent Portal</strong> (agent sees arrivals they need to handle). Status updates flow back here.</InfoBar>
        <div className="ca-sg">
          <Stat name="Active Itineraries" value="4" color="var(--ca-bl)" />
          <Stat name="Agent Acknowledged" value="2" color="var(--ca-gn)" />
          <Stat name="Crew Viewed" value="3" color="var(--ca-gn)" />
          <Stat name="Pending Alerts" value="1" color="var(--ca-yl)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Route</th><th>Travel Date</th><th>Flight(s)</th><th>Port Agent</th><th>Agent Status</th><th>Crew Viewed</th><th>Boarding</th><th>Status</th><th>Action</th></tr>
            <tr><td>2/E Ramesh K.</td><td>Mumbai → Singapore → MV Neptune</td><td>May 30</td><td>AI-456 (BOM→SIN)</td><td>SeaPort SG</td><td><Badge tone="gn">Acknowledged</Badge></td><td><Badge tone="gn">Yes</Badge></td><td>May 30 PM</td><td><Badge tone="gn">Confirmed</Badge></td><td><Btn tone="s" sm>View</Btn>{' '}<Btn tone="s" sm>Edit</Btn></td></tr>
            <tr><td>AB D. Nair</td><td>Kochi → Dubai → Fujairah → MV Horizon</td><td>Jun 02</td><td>6E-789 (COK→DXB)</td><td>Al Fattan Marine</td><td><Badge tone="gn">Acknowledged</Badge></td><td><Badge tone="gn">Yes</Badge></td><td>Jun 03</td><td><Badge tone="yl">Pending Badge</Badge></td><td><Btn tone="s" sm>View</Btn>{' '}<Btn tone="s" sm>Edit</Btn></td></tr>
            <tr><td>Fitter S. Rao</td><td>Vizag → Mumbai → MV Oceanic Star</td><td>Jun 05</td><td>Train + Local</td><td>N/A (Mumbai port)</td><td><Badge tone="gy">N/A</Badge></td><td><Badge tone="gn">Yes</Badge></td><td>Jun 05</td><td><Badge tone="rd">Docs Incomplete</Badge></td><td><Btn tone="s" sm>View</Btn>{' '}<Btn tone="s" sm>Edit</Btn></td></tr>
            <tr><td>3/O K. Iyer</td><td>MV Pacific Voyager → Jebel Ali → Chennai</td><td>May 29</td><td>AI-789 (DXB→MAA)</td><td>Al Fattan Marine</td><td><Badge tone="yl">Pending</Badge></td><td><Badge tone="yl">Not Yet</Badge></td><td>—</td><td><Badge tone="yl">In Progress</Badge></td><td><Btn tone="s" sm>View</Btn>{' '}<Btn tone="s" sm>Edit</Btn></td></tr>
          </tbody>
        </Table>

        <h4 style={{ marginTop: 16 }}>Itinerary Preview — 2/E Ramesh K. (Sample)</h4>
        <div
          style={{
            background: 'var(--ca-surface-soft)',
            border: '2px solid var(--ca-brand)',
            borderRadius: 12,
            padding: 20,
            fontSize: 13,
            lineHeight: 1.7,
            maxWidth: 880,
            margin: '0 auto',
            boxShadow: '0 2px 12px rgba(0,0,0,0.18)',
            color: 'var(--ca-text)',
          }}
        >
          <div style={{ textAlign: 'center', marginBottom: 14 }}>
            <div style={{ fontSize: 18, fontWeight: 700, color: 'var(--ca-brand)' }}>🚢 DexCentral — Crew Travel Itinerary</div>
            <div style={{ fontSize: 12, color: 'var(--ca-text2)' }}>Issued by: Rajesh Kumar (Crewing Coordinator) | Date: May 28, 2026</div>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: 8, marginBottom: 14, fontSize: 12.5 }}>
            <div><strong>Crew:</strong> 2/E Ramesh Kumar</div>
            <div><strong>Rank:</strong> 2nd Engineer</div>
            <div><strong>Itinerary No:</strong> ITN-2026-0045</div>
            <div><strong>Vessel:</strong> MV Neptune</div>
            <div><strong>Port:</strong> Singapore</div>
            <div><strong>Type:</strong> Joining</div>
          </div>
          <hr style={{ borderColor: 'var(--ca-border)' }} />
          <div
            style={{
              marginTop: 12,
              display: 'grid',
              gridTemplateColumns: 'repeat(2, minmax(0, 1fr))',
              gap: 10,
            }}
          >
            {[
              { n: 1, c: 'var(--ca-gn)', title: 'HOME PICKUP — May 29, 2026', body: <>Pickup Time: <strong>18:00</strong> from home address (Visakhapatnam)<br />Driver: <strong>Mr. Suresh</strong> | Mobile: <strong>+91 98765 00001</strong><br />Vehicle: <strong>AP-31-AB-4521 (Sedan)</strong><br />Drop: Visakhapatnam Airport (VTZ)</> },
              { n: 2, c: 'var(--ca-bl)', title: 'FLIGHT — May 29, 2026', body: <>Air India <strong>AI-456</strong> | PNR: <strong>ABC123</strong> | E-Ticket: 098-1234567890<br />Depart: <strong>VTZ 21:30</strong> (Terminal 1, Boarding: 21:00)<br />Arrive: <strong>BOM 23:45</strong> (Mumbai)<br />Baggage: 30 kg check-in + 7 kg cabin</> },
              { n: 3, c: 'var(--ca-bl)', title: 'CONNECTING FLIGHT — May 30, 2026', body: <>Air India <strong>AI-342</strong> | PNR: <strong>ABC123</strong><br />Depart: <strong>BOM 02:30</strong> (Terminal 2, Boarding: 02:00)<br />Arrive: <strong>SIN 10:15</strong> (Singapore Changi T3)<br />Transit: 2h 45min at Mumbai</> },
              { n: 4, c: 'var(--ca-yl)', title: 'ARRIVAL PICKUP — Singapore, May 30', body: <>Port Agent: <strong>SeaPort Services SG</strong> | Contact: <strong>+65 9123 4567</strong><br />Driver: <strong>Mr. Tan</strong> | Mobile: <strong>+65 8765 4321</strong><br />Vehicle: <strong>SGP-1234A (Van)</strong><br />Meeting Point: <strong>Changi T3 Arrival Hall, Gate 3 — holding name board</strong></> },
              { n: 5, c: 'var(--ca-pp)', title: 'ACCOMMODATION — (If port clearance pending)', body: <>Shore House: <strong>SeaStay Lodge, 12 Maritime Drive, Singapore</strong><br />Contact: <strong>+65 6789 0123</strong><br />Check-in: May 30, ~11:00 | Expected stay: 0–1 day<br />Waiting for: Port clearance / immigration</> },
              { n: 6, c: 'var(--ca-brand)', title: 'VESSEL BOARDING — May 30 (PM)', body: <>Vessel: <strong>MV Neptune</strong> | Berth: <strong>Jurong Port, Berth 7</strong><br />Master: <strong>Capt. Singh</strong> | Contact: <strong>+65 9876 5432</strong><br />Transport: Company vehicle from shore house to port gate<br />Expected boarding: <strong>15:00 – 16:00 local time</strong></> },
            ].map((s) => (
              <div
                key={s.n}
                className="ca-itin-step"
                style={{
                  background: 'var(--ca-card)',
                  border: '1px solid var(--ca-border)',
                  borderLeft: `4px solid ${s.c}`,
                  borderRadius: 8,
                  padding: '10px 12px',
                  margin: 0,
                  alignItems: 'flex-start',
                  color: 'var(--ca-text)',
                }}
              >
                <div className="ca-itin-step-num" style={{ background: s.c, flexShrink: 0 }}>{s.n}</div>
                <div style={{ fontSize: 12.5 }}><strong>{s.title}</strong><br />{s.body}</div>
              </div>
            ))}
          </div>
          <hr style={{ borderColor: 'var(--ca-border)', marginTop: 14 }} />
          <div style={{ marginTop: 10, fontSize: 12 }}>
            <strong>Emergency Contacts:</strong> Company 24hr: +91 22 4000 1234 | Coordinator (Rajesh): +91 99887 76655 | CO (Priya): +91 98765 43210<br />
            <strong>Instructions:</strong> Carry original COC, passport, CDC, medical certificate. Wear company uniform. Do not check in tools as cabin baggage. Keep this itinerary printed.
          </div>
        </div>

        <div style={{ marginTop: 14 }}>
          <h4>Update Itinerary</h4>
          <FormRow>
            <Field label="Select Itinerary"><select><option>ITN-2026-0045 — 2/E Ramesh (Joining MV Neptune)</option><option>ITN-2026-0044 — AB D. Nair (Joining MV Horizon)</option><option>ITN-2026-0043 — Fitter S. Rao (Joining MV Oceanic Star)</option><option>ITN-2026-0042 — 3/O K. Iyer (Leaving — Return home)</option></select></Field>
            <Field label="Update Field"><select><option>Flight Details Changed</option><option>Pickup Driver Changed</option><option>Accommodation Changed</option><option>Port Agent Updated</option><option>Vessel Berth Changed</option><option>Cancelled — Re-issue</option></select></Field>
          </FormRow>
          <FormRow><Field label="Updated Details"><textarea placeholder="Describe the change — new flight number, new driver, etc." /></Field></FormRow>
          <FormRow><Field label="Re-notify"><select><option>Yes — Notify crew + port agent + Master</option><option>Yes — Notify crew only</option><option>Yes — Notify port agent only</option><option>No — Internal update only</option></select></Field></FormRow>
          <div style={{ marginTop: 10 }}>
            <Btn tone="p" icon="fa-save">Update &amp; Re-issue</Btn>{' '}
            <Btn tone="s" icon="fa-print">Print Updated Itinerary</Btn>
          </div>
        </div>
      </TabPanel>
      <TabPanel active={t === 4}>
        <h4>Travel History</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Route</th><th>Date</th><th>Airline</th><th>PNR</th><th>Cost</th><th>Status</th></tr>
            <tr><td>OS Varma</td><td>Mumbai → Singapore</td><td>May 18</td><td>Air India</td><td>AI-78901</td><td>$520</td><td><Badge tone="gn">Completed</Badge></td></tr>
            <tr><td>Oiler Reddy</td><td>Chennai → Singapore</td><td>May 16</td><td>IndiGo</td><td>6E-45678</td><td>$380</td><td><Badge tone="gn">Completed</Badge></td></tr>
            <tr><td>AB George</td><td>Kochi → Fujairah</td><td>May 14</td><td>Emirates</td><td>EK-23456</td><td>$440</td><td><Badge tone="gn">Completed</Badge></td></tr>
            <tr><td>2/E Saxena</td><td>Singapore → Kolkata</td><td>May 15</td><td>Air India</td><td>AI-56789</td><td>$490</td><td><Badge tone="gn">Completed</Badge></td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- Visa & Immigration ----------- */
SCREEN_REGISTRY['s-visa'] = function VisaScreen({ getTab, setTab }) {
  const t = getTab('vis');
  return (
    <Card>
      <CardHeader title="Visa & Immigration" icon="fa-passport" iconColor="var(--ca-pp)" />
      <Tabs tabs={['Overview', 'Track Applications']} current={t} onChange={(i) => setTab('vis', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-passport">Track visa applications and immigration documents for crew. Coordinate with port agents and embassies. Crew must have valid visa/entry permit before travel can be finalized.</InfoBar>
        <div className="ca-sg">
          <Stat name="Active Visa Applications" value="3" color="var(--ca-yl)" />
          <Stat name="Approved / Valid" value="45" color="var(--ca-gn)" />
          <Stat name="Expiring (90d)" value="5" color="var(--ca-rd)" />
          <Stat name="Seaman Books Tracked" value="142" color="var(--ca-bl)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Visa Type</th><th>Country</th><th>Applied</th><th>Expected</th><th>Status</th><th>Action</th></tr>
            <tr><td>2/E Ramesh K.</td><td>Seaman Visa</td><td>🇸🇬 Singapore</td><td>May 22</td><td>May 28</td><td><Badge tone="gn">Approved</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>AB D. Nair</td><td>Seaman Visa</td><td>🇦🇪 UAE</td><td>May 25</td><td>Jun 01</td><td><Badge tone="yl">Processing</Badge></td><td><Btn tone="s" sm>Track</Btn></td></tr>
            <tr><td>Fitter S. Rao</td><td>Transit Visa</td><td>🇸🇬 Singapore</td><td>—</td><td>—</td><td><Badge tone="rd">Not Applied</Badge></td><td><Btn tone="s" sm>Track</Btn></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Visa Application Tracker</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Country</th><th>Type</th><th>Applied</th><th>Ref No.</th><th>Fee</th><th>Status</th><th>Action</th></tr>
            <tr><td>2/E Ramesh</td><td>🇸🇬 Singapore</td><td>Seaman</td><td>May 22</td><td>SG-SM-2026-789</td><td>$30</td><td><Badge tone="gn">Approved</Badge></td><td><Btn tone="s" sm>Download</Btn></td></tr>
            <tr><td>AB D. Nair</td><td>🇦🇪 UAE</td><td>Seaman</td><td>May 25</td><td>UAE-SM-2026-456</td><td>$50</td><td><Badge tone="yl">Processing</Badge></td><td><Btn tone="s" sm>Follow Up</Btn></td></tr>
            <tr><td>AB Patel</td><td>🇪🇺 Schengen</td><td>Maritime Crew</td><td>May 10</td><td>SCHEN-MC-2026-123</td><td>€80</td><td><Badge tone="gn">Approved</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 20 }}>Update Application</h4>
        <FormRow>
          <Field label="Select Application"><select><option>AB D. Nair — UAE Seaman (UAE-SM-2026-456)</option><option>2/E Ramesh — Singapore Seaman (SG-SM-2026-789)</option><option>AB Patel — Schengen Maritime (SCHEN-MC-2026-123)</option><option>Fitter S. Rao — Singapore Transit</option></select></Field>
          <Field label="New Status"><select><option>Submitted</option><option>Processing</option><option>Approved</option><option>Rejected</option><option>Additional Docs Required</option><option>Cancelled</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Visa Number (if approved)"><input type="text" placeholder="Visa / permit number" /></Field>
          <Field label="Upload Visa Copy"><input type="file" accept=".pdf,.jpg,.png" /></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-save">Update</Btn>
        </div>
      </TabPanel>
    </Card>
  );
};

/* ----------- Training Records ----------- */
SCREEN_REGISTRY['s-training'] = function TrainingScreen({ getTab, setTab }) {
  const t = getTab('trn');
  return (
    <Card>
      <CardHeader title="Training Records" icon="fa-graduation-cap" iconColor="var(--ca-brand)" />
      <Tabs tabs={['Training Overview', 'Register Training', 'Enrollment & Matrix']} current={t} onChange={(i) => setTab('trn', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-graduation-cap">Track mandatory and optional training records for all crew. STCW mandates refresher courses every 5 years for BST, AFF, MFA, PST. Coordinate enrollment as assigned by CO.</InfoBar>
        <div className="ca-sg">
          <Stat name="Training Records" value="456" color="var(--ca-bl)" />
          <Stat name="Refreshers Due (90d)" value="8" color="var(--ca-yl)" />
          <Stat name="Currently Enrolled" value="3" color="var(--ca-gn)" />
          <Stat name="Completed This Year" value="22" color="var(--ca-gn)" />
        </div>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Course</th><th>Institute</th><th>Completed</th><th>Certificate No.</th><th>Expiry</th><th>Status</th><th>Action</th></tr>
            <tr><td>Capt. Mehta</td><td>BRM (Bridge Resource Mgmt)</td><td>MASSA Pune</td><td>Mar 2024</td><td>BRM-24-0456</td><td>Mar 2029</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>C/O Desai</td><td>ECDIS Generic</td><td>MMTI Mumbai</td><td>Feb 2024</td><td>ECD-24-0789</td><td>Feb 2029</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>C/E Das</td><td>ERM (Engine Resource Mgmt)</td><td>MASSA Pune</td><td>Jan 2024</td><td>ERM-24-0123</td><td>Jan 2029</td><td><Badge tone="gn">Valid</Badge></td><td><Btn tone="s" sm>View</Btn></td></tr>
            <tr><td>AB Thomas</td><td>BST Refresher</td><td>MERI Mumbai</td><td>—</td><td>—</td><td>Jun 2026</td><td><Badge tone="yl">Enrolled</Badge></td><td><Btn tone="s" sm>Track</Btn></td></tr>
            <tr><td>Bosun Fernandes</td><td>AFF Refresher</td><td>LBS Nautical College</td><td>—</td><td>—</td><td>—</td><td><Badge tone="rd">Due</Badge></td><td><Btn tone="w" sm>Enroll</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 20 }}>Quick Training Action</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Bosun Fernandes — AFF Refresher DUE</option><option>AB Thomas — BST Refresher Enrolled</option><option>OS Varma — BST Refresher due Aug 26</option><option>Capt. Mehta — BRM Valid</option><option>C/O Desai — ECDIS Valid</option><option>C/E Das — ERM Valid</option></select></Field>
          <Field label="Action"><select><option>Enroll in Course</option><option>Confirm Booking</option><option>Mark Completed</option><option>Reschedule</option><option>Cancel Enrollment</option><option>Issue Certificate</option></select></Field>
        </FormRow>
        <FormRow><Field label="Institute / Date"><input type="text" placeholder="Institute and date..." /></Field></FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-graduation-cap">Apply Action</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Register Training / Certificate</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Select crew...</option><option>Capt. A. Mehta</option><option>C/O R. Desai</option><option>C/E M. Das</option><option>2/O S. Patel</option><option>AB R. Thomas</option><option>Bosun Fernandes</option></select></Field>
          <Field label="Course / Training"><select><option>BST (Basic Safety Training)</option><option>BST Refresher</option><option>PST</option><option>PSCRB Refresher</option><option>AFF (Advanced Fire Fighting)</option><option>AFF Refresher</option><option>MFA (Medical First Aid)</option><option>SSO (Ship Security Officer)</option><option>ECDIS Generic</option><option>ECDIS Type-Specific</option><option>BRM</option><option>ERM</option><option>Tanker Familiarization</option><option>Oil Tanker Ops</option><option>Chemical Tanker Ops</option><option>Gas Tanker Ops</option><option>DP Induction</option><option>DP Operator</option><option>BOSIET</option><option>HUET</option><option>Other</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Training Institute"><input type="text" placeholder="Institute name and location" /></Field>
          <Field label="Completion Date"><input type="date" /></Field>
          <Field label="Certificate Number"><input type="text" placeholder="Certificate reference" /></Field>
        </FormRow>
        <FormRow>
          <Field label="Expiry Date"><input type="date" /></Field>
          <Field label="Grade / Result"><select><option>Pass</option><option>Pass with Distinction</option><option>Fail — Needs Re-attempt</option><option>Not Applicable</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Upload Certificate"><input type="file" accept=".pdf,.jpg,.png" /></Field>
          <Field label="Notes"><textarea placeholder="Any remarks..." /></Field>
        </FormRow>
        <div style={{ marginTop: 12 }}><Btn tone="p" icon="fa-save">Register Training</Btn></div>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Enrollment Requests</h4>
        <FormRow>
          <Field label="Crew Member"><select><option>Bosun Fernandes — AFF Refresher due</option><option>OS Varma — BST Refresher due</option><option>Other...</option></select></Field>
          <Field label="Course"><select><option>BST Refresher</option><option>AFF Refresher</option><option>MFA Refresher</option><option>ECDIS</option><option>BRM</option><option>ERM</option></select></Field>
        </FormRow>
        <FormRow>
          <Field label="Preferred Institute"><select><option>MERI Mumbai</option><option>MASSA Pune</option><option>MMTI Mumbai</option><option>LBS Nautical College</option><option>AMET Chennai</option><option>IMU Kolkata</option></select></Field>
          <Field label="Preferred Date"><input type="date" /></Field>
          <Field label="Budget Estimate"><input type="number" placeholder="INR" /></Field>
        </FormRow>
        <FormRow><Field label="Notes / Justification"><textarea placeholder="Why this training is needed now..." /></Field></FormRow>
        <div style={{ marginTop: 12 }}>
          <Btn tone="p" icon="fa-graduation-cap">Submit Enrollment Request</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up">Request CO Approval</Btn>
        </div>
        <h4 style={{ marginTop: 20 }}>Training Matrix — STCW Refresher Due</h4>
        <Table>
          <tbody>
            <tr><th>Crew</th><th>Rank</th><th>BST</th><th>AFF</th><th>MFA</th><th>PST</th><th>SSO</th></tr>
            <tr><td>Capt. Mehta</td><td>Master</td><td><Badge tone="gn">2029</Badge></td><td><Badge tone="gn">2029</Badge></td><td><Badge tone="gn">2029</Badge></td><td><Badge tone="gn">2028</Badge></td><td><Badge tone="gn">2029</Badge></td></tr>
            <tr><td>C/O Desai</td><td>C/O</td><td><Badge tone="gn">2029</Badge></td><td><Badge tone="gn">2028</Badge></td><td><Badge tone="gn">2028</Badge></td><td><Badge tone="gn">2028</Badge></td><td><Badge tone="gn">2029</Badge></td></tr>
            <tr><td>Bosun Fernandes</td><td>Bosun</td><td><Badge tone="gn">2029</Badge></td><td><Badge tone="rd">Due</Badge></td><td><Badge tone="gn">2028</Badge></td><td><Badge tone="gn">2029</Badge></td><td>N/A</td></tr>
            <tr><td>AB Thomas</td><td>AB</td><td><Badge tone="yl">Jun 26</Badge></td><td><Badge tone="gn">2029</Badge></td><td><Badge tone="gn">2028</Badge></td><td><Badge tone="gn">2028</Badge></td><td>N/A</td></tr>
            <tr><td>OS Varma</td><td>OS</td><td><Badge tone="yl">Aug 26</Badge></td><td><Badge tone="gn">2029</Badge></td><td><Badge tone="gn">2028</Badge></td><td><Badge tone="gn">2028</Badge></td><td>N/A</td></tr>
          </tbody>
        </Table>
      </TabPanel>
    </Card>
  );
};

/* ----------- Compliance Checklist ----------- */
SCREEN_REGISTRY['s-compliance'] = function ComplianceScreen({ getTab, setTab }) {
  const t = getTab('cmp');
  return (
    <Card>
      <CardHeader title="Compliance Checklist" icon="fa-clipboard-check" iconColor="var(--ca-gn)" />
      <Tabs tabs={['Compliance Overview', 'By Document Type', 'Generate Report']} current={t} onChange={(i) => setTab('cmp', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-clipboard-check">Track document compliance across the fleet. ISM Code, STCW, MLC 2006 require all crew to have valid mandatory documents before sailing. Your role is to ensure 100% compliance at all times.</InfoBar>
        <div className="ca-sg">
          <Stat name="Overall Compliance" value="94%" color="var(--ca-gn)" />
          <Stat name="MV Horizon" value="97%" color="var(--ca-gn)" />
          <Stat name="MV Neptune" value="92%" color="var(--ca-yl)" />
          <Stat name="MV Oceanic Star" value="89%" color="var(--ca-yl)" />
          <Stat name="MV Pacific Voyager" value="96%" color="var(--ca-gn)" />
          <Stat name="MV Atlantic Pride" value="98%" color="var(--ca-gn)" />
        </div>
        <h4>Non-Compliant Items</h4>
        <Table>
          <tbody>
            <tr><th>Vessel</th><th>Crew</th><th>Missing / Expired</th><th>Required By</th><th>Impact</th><th>Action</th></tr>
            <tr><td>MV Horizon</td><td>Bosun Fernandes</td><td>Medical expiring in 7 days</td><td>Before next voyage</td><td><Badge tone="rd">Critical</Badge></td><td><Btn tone="d" sm>Resolve</Btn></td></tr>
            <tr><td>MV Pacific Voyager</td><td>3/E Gupta</td><td>Panama flag endorsement expired</td><td>Immediately</td><td><Badge tone="rd">Critical</Badge></td><td><Btn tone="d" sm>Resolve</Btn></td></tr>
            <tr><td>MV Oceanic Star</td><td>2/O Patel</td><td>Marshall Islands endorsement pending</td><td>Before vessel sails MI flag</td><td><Badge tone="yl">High</Badge></td><td><Btn tone="w" sm>Track</Btn></td></tr>
            <tr><td>MV Atlantic Pride</td><td>AB Thomas</td><td>BST expiring Jun 01</td><td>Jun 01, 2026</td><td><Badge tone="yl">Medium</Badge></td><td><Btn tone="s" sm>Check</Btn></td></tr>
          </tbody>
        </Table>
        <h4 style={{ marginTop: 20 }}>Quick Resolve Non-Compliance</h4>
        <FormRow>
          <Field label="Select Item"><select><option>Bosun Fernandes — Medical expiring 7d</option><option>3/E Gupta — Panama flag endorsement expired</option><option>2/O Patel — Marshall Islands endorsement pending</option><option>AB Thomas — BST expiring Jun 01</option></select></Field>
          <Field label="Action Taken"><select><option>Renewal Initiated</option><option>Document Requested from Crew</option><option>Application Submitted</option><option>Escalated to CO</option><option>Crew Off-Signed</option><option>Resolved</option></select></Field>
        </FormRow>
        <FormRow><Field label="Notes"><textarea placeholder="Details..." /></Field></FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-save">Update</Btn>
        </div>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Compliance by Document Type</h4>
        <Table>
          <tbody>
            <tr><th>Document Type</th><th>Total Required</th><th>Valid</th><th>Expiring</th><th>Expired</th><th>Compliance %</th></tr>
            <tr><td>COC (Officers)</td><td>28</td><td>27</td><td>1</td><td>0</td><td><Badge tone="gn">96%</Badge></td></tr>
            <tr><td>Medical Fitness</td><td>142</td><td>134</td><td>4</td><td>4</td><td><Badge tone="yl">94%</Badge></td></tr>
            <tr><td>Flag Endorsements</td><td>89</td><td>76</td><td>6</td><td>7</td><td><Badge tone="yl">85%</Badge></td></tr>
            <tr><td>STCW Certificates</td><td>456</td><td>448</td><td>8</td><td>0</td><td><Badge tone="gn">98%</Badge></td></tr>
            <tr><td>Passports</td><td>142</td><td>142</td><td>0</td><td>0</td><td><Badge tone="gn">100%</Badge></td></tr>
            <tr><td>CDC</td><td>142</td><td>142</td><td>0</td><td>0</td><td><Badge tone="gn">100%</Badge></td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 2}>
        <h4>Generate Compliance Report</h4>
        <FormRow>
          <Field label="Report Type"><select><option>Full Fleet Compliance Report</option><option>Per-Vessel Compliance</option><option>Document Type Report</option><option>Non-Compliance Summary</option><option>Expiry Forecast (90 days)</option></select></Field>
          <Field label="Vessel"><select><option>All Vessels</option><option>MV Horizon</option><option>MV Neptune</option><option>MV Oceanic Star</option><option>MV Pacific Voyager</option><option>MV Atlantic Pride</option></select></Field>
          <Field label="Format"><select><option>PDF Report</option><option>Excel Spreadsheet</option><option>Print-Ready</option></select></Field>
        </FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-file-pdf">Generate Report</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up">Send to CO (L7)</Btn>
        </div>
      </TabPanel>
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

/* ----------- SIRE / CDI / PSC Preparation ----------- */
SCREEN_REGISTRY['s-sire'] = function SireScreen({ getTab, setTab }) {
  const t = getTab('sir');
  return (
    <Card>
      <CardHeader title="SIRE / CDI / PSC Preparation" icon="fa-ship" iconColor="var(--ca-brand-dark)" />
      <Tabs tabs={['Readiness Check', 'Generate Document Pack']} current={t} onChange={(i) => setTab('sir', i)} />
      <TabPanel active={t === 0}>
        <InfoBar icon="fa-ship">Dedicated preparation screen for vetting inspections. SIRE 2.0 (OCIMF), CDI (Chemical Distribution Institute), and PSC (Port State Control) all check crew documentation thoroughly.</InfoBar>
        <div className="ca-sg">
          <Stat name="Next SIRE" value={<>MV Horizon<br />Jun 03</>} color="var(--ca-yl)" />
          <Stat name="Next PSC" value={<>MV Neptune<br />Jul (Est)</>} color="var(--ca-bl)" />
          <Stat name="Last SIRE Score" value="91%" color="var(--ca-gn)" />
          <Stat name="Open Observations" value="2" color="var(--ca-yl)" />
        </div>
        <h4>SIRE 2.0 — Crew Documentation Requirements</h4>
        <Table>
          <tbody>
            <tr><th>Requirement</th><th>VIQ Chapter</th><th>Status</th><th>Notes</th></tr>
            <tr><td>Safe Manning Document</td><td>Ch. 2</td><td><Badge tone="gn">Ready</Badge></td><td>Current version on board</td></tr>
            <tr><td>Officers COC + Flag Endorsements</td><td>Ch. 2.3</td><td><Badge tone="yl">1 pending</Badge></td><td>C/E Das Panama endorsement applied</td></tr>
            <tr><td>Crew Medical Fitness Certificates</td><td>Ch. 2.4</td><td><Badge tone="yl">1 expiring</Badge></td><td>Bosun Fernandes — 7 days</td></tr>
            <tr><td>STCW Training Records</td><td>Ch. 2.5</td><td><Badge tone="gn">Ready</Badge></td><td>All current</td></tr>
            <tr><td>Rest Hour Records (3 months)</td><td>Ch. 2.7</td><td><Badge tone="gn">Ready</Badge></td><td>Compiled from PMS</td></tr>
            <tr><td>Familiarization Records</td><td>Ch. 2.8 (ISM 6.3)</td><td><Badge tone="rd">2 missing</Badge></td><td>New joiners not yet completed</td></tr>
            <tr><td>Drug &amp; Alcohol Policy + Records</td><td>Ch. 2.9</td><td><Badge tone="gn">Ready</Badge></td><td>All tests current</td></tr>
            <tr><td>Contracts of Employment (MLC)</td><td>Ch. 2.10</td><td><Badge tone="gn">Ready</Badge></td><td>All signed and filed</td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Generate SIRE Document Pack</h4>
        <FormRow>
          <Field label="Vessel"><select><option>MV Horizon</option><option>MV Neptune</option><option>MV Oceanic Star</option><option>MV Pacific Voyager</option></select></Field>
          <Field label="Inspection Type"><select><option>SIRE 2.0 (OCIMF)</option><option>CDI Inspection</option><option>PSC Inspection</option><option>Internal ISM Audit</option><option>Flag State Inspection</option></select></Field>
          <Field label="Inspection Date"><input type="date" /></Field>
        </FormRow>
        <h4>Include Sections</h4>
        {[
          'Crew list with certificate matrix',
          'Safe Manning Document',
          'All officer COCs and endorsements',
          'Medical fitness certificates',
          'STCW training records',
          'Rest hour records',
          'Familiarization records',
          'Drug & alcohol records',
          'Contracts of employment',
        ].map((label) => <Check key={label} checked label={label} />)}
        <div style={{ marginTop: 14 }}>
          <Btn tone="p" icon="fa-file-zipper">Generate Pack</Btn>{' '}
          <Btn tone="s" icon="fa-print">Print Bundle</Btn>{' '}
          <Btn tone="w" icon="fa-paper-plane">Send to Master</Btn>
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
SCREEN_REGISTRY['s-reports'] = function ReportsScreen({ getTab, setTab }) {
  const t = getTab('rpt');
  return (
    <Card>
      <CardHeader title="Reports & Analytics" icon="fa-chart-bar" iconColor="var(--ca-pp)" />
      <Tabs tabs={['Dashboard', 'Generate Report']} current={t} onChange={(i) => setTab('rpt', i)} />
      <TabPanel active={t === 0}>
        <div className="ca-sg">
          <Stat name="Documents Processed (MTD)" value="87" color="var(--ca-bl)" />
          <Stat name="Avg Processing Time" value="1.2 days" color="var(--ca-gn)" />
          <Stat name="Tasks Completed (MTD)" value="34" color="var(--ca-gn)" />
          <Stat name="Escalations" value="3" color="var(--ca-yl)" />
        </div>
        <h4>Monthly Document Processing</h4>
        <Table>
          <tbody>
            <tr><th>Month</th><th>Uploaded</th><th>Verified</th><th>Archived</th><th>Renewals Tracked</th><th>Avg Time</th></tr>
            <tr><td>May 2026</td><td>87</td><td>82</td><td>15</td><td>8</td><td>1.2 days</td></tr>
            <tr><td>Apr 2026</td><td>95</td><td>91</td><td>22</td><td>12</td><td>1.4 days</td></tr>
            <tr><td>Mar 2026</td><td>78</td><td>76</td><td>18</td><td>6</td><td>1.1 days</td></tr>
            <tr><td>Feb 2026</td><td>82</td><td>80</td><td>20</td><td>9</td><td>1.3 days</td></tr>
          </tbody>
        </Table>
      </TabPanel>
      <TabPanel active={t === 1}>
        <h4>Generate Report</h4>
        <FormRow>
          <Field label="Report Type"><select><option>Document Processing Summary</option><option>Expiry Forecast Report</option><option>Compliance Status Report</option><option>Crew Change Activity Report</option><option>Travel Expenditure Report</option><option>Audit Readiness Report</option><option>My Performance Report</option></select></Field>
          <Field label="Period"><select><option>This Month</option><option>Last Month</option><option>This Quarter</option><option>Last Quarter</option><option>This Year</option><option>Custom Range</option></select></Field>
          <Field label="Vessel"><select><option>All Vessels</option><option>MV Horizon</option><option>MV Neptune</option><option>MV Oceanic Star</option></select></Field>
        </FormRow>
        <FormRow><Field label="Format"><select><option>PDF</option><option>Excel</option><option>Print</option></select></Field></FormRow>
        <div style={{ marginTop: 10 }}>
          <Btn tone="p" icon="fa-file-pdf">Generate</Btn>{' '}
          <Btn tone="w" icon="fa-arrow-up">Send to CO</Btn>
        </div>
      </TabPanel>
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
