import React from 'react';
import { Link } from 'react-router-dom';
import WebsiteLayout from '../components/WebsiteLayout';
import SubnavBar from '../components/SubnavBar';

const SHORE_LEVELS = [
  {
    level: 'L6',
    title: 'Board',
    roles: [{ name: 'Managing Director', code: 'P1' }],
  },
  {
    level: 'L5',
    title: 'Directors',
    roles: [
      { name: 'HR Director' },
      { name: 'Technical Director' },
      { name: 'Fleet Director' },
      { name: 'Procurement Director' },
      { name: 'Designated Person Ashore (DPA)' },
    ],
  },
  {
    level: 'L4',
    title: 'Managers',
    roles: [
      { name: 'Crewing Manager' },
      { name: 'Asst. Technical Manager' },
      { name: 'Operations Manager' },
      { name: 'Procurement Manager', code: 'P2' },
      { name: 'Category & Contracts Manager', code: 'P3' },
      { name: 'Logistics Manager', code: 'P7' },
      { name: 'Warehouse Manager', code: 'W1' },
      { name: 'Safety Manager' },
      { name: 'QHSE Manager' },
    ],
  },
  {
    level: 'L3',
    title: 'Superintendents & coordinators',
    roles: [
      { name: 'Crewing Superintendent' },
      { name: 'Technical Superintendent' },
      { name: 'Marine Superintendent' },
      { name: 'Senior Buyer & Buyer', code: 'P4' },
      { name: 'Vendor Manager', code: 'P6' },
      { name: 'Hub Supervisor', code: 'W2' },
      { name: 'Safety Superintendent' },
      { name: 'Vetting Coordinator' },
      { name: 'PSC Coordinator' },
      { name: 'Environmental Compliance Officer' },
    ],
  },
  {
    level: 'L2',
    title: 'Officers',
    roles: [
      { name: 'Crewing Officer' },
      { name: 'Port Engineer' },
      { name: 'Port Captain' },
      { name: 'Logistics Coordinator', code: 'P8' },
      { name: 'Invoice / P2P Controller', code: 'P9' },
      { name: 'Cost Analyst & Master Data', code: 'P10' },
      { name: 'Receiving & QC Inspector', code: 'W3' },
      { name: 'Inventory Controller', code: 'W5' },
      { name: 'Fleet Safety Officer' },
    ],
  },
  {
    level: 'L1',
    title: 'Assistants',
    roles: [
      { name: 'Crewing Coordinator' },
      { name: 'Purchase Assistant', code: 'P5' },
      { name: 'Storekeeper & Dispatch', code: 'W4' },
      { name: 'Safety Assistant' },
    ],
  },
];

const DECK_CATERING_RANKS = [
  { name: 'Chief Officer', access: 'PMS', enabled: true },
  { name: '2nd Officer', access: 'PMS', enabled: true },
  { name: '3rd Officer', access: 'PMS', enabled: true },
  { name: 'Bosun', access: 'PMS', enabled: true },
  { name: 'Able Seaman', access: 'No PMS access', enabled: false },
  { name: 'Cook', access: 'No PMS access', enabled: false },
];

const ENGINE_RANKS = [
  { name: 'Chief Engineer', access: 'PMS', enabled: true },
  { name: '2nd Engineer', access: 'PMS', enabled: true },
  { name: '3rd Engineer', access: 'PMS', enabled: true },
  { name: 'Oiler', access: 'PMS', enabled: true },
  { name: 'Fitter', access: 'PMS', enabled: true },
  { name: 'Welder', access: 'PMS', enabled: true },
];

const PARTNERS = [
  {
    title: 'Manning Agent',
    desc: 'Shares seafarer information and crew documents, and follows up on crew requirements and joining arrangements.',
    scope: 'Works with Crewing',
  },
  {
    title: 'Port Agent',
    desc: 'Coordinates port-call information, documents and local requirements with the vessel and shore teams.',
    scope: 'Works with Operations, Logistics and the Master',
  },
  {
    title: 'Procurement Vendor',
    desc: 'Reviews enquiries, submits quotations, tracks purchase orders and coordinates deliveries.',
    scope: 'Works with Buyers, the Vendor Manager and Receiving',
  },
];

const WORKFLOWS = [
  { title: 'Crew change', steps: ['Manning Agent', 'Crewing Officer', 'Crewing Supt.', 'Master'] },
  { title: 'Port call', steps: ['Operations Manager', 'Port Captain', 'Port Agent', 'Master'] },
  { title: 'Defect to repair', steps: ['Chief Engineer (PMS)', 'Technical Supt.', 'Buyer', 'Vendor', 'Receiving & QC', 'Vessel'] },
  { title: 'Incident', steps: ['Master', 'Fleet Safety Officer', 'Safety Supt.', 'Safety Manager', 'DPA', 'Managing Director'] },
];

export default function PlatformPage() {
  return (
    <WebsiteLayout
      title="Roles & access | DexCentral"
      description="How DexCentral portals connect: six access levels, shipboard portals, partner portals and shared workflows."
    >
      <section className="phead">
        <img src="/img/lifeboat.jpg" alt="Orange lifeboat in its davits on a vessel" />
        <div className="wrap">
          <p className="kicker" style={{ color: 'rgba(255,255,255,.75)' }}>
            Roles &amp; access
          </p>
          <h1>Every role in its place. One record for all of them.</h1>
          <p>
            55 role portals across shore, ship and partners. Each person sees and approves what
            their level allows.
          </p>
        </div>
      </section>

      <SubnavBar ariaLabel="On this page">
        <a href="#levels">Shore levels</a>
        <a href="#ship">On board</a>
        <a href="#partners">Partners</a>
        <a href="#workflows">Workflows</a>
      </SubnavBar>

      <section className="sec" id="levels">
        <div className="wrap">
          <div className="modhead">
            <div>
              <p className="kicker">Ashore</p>
              <h2>Six levels, from assistant to board.</h2>
            </div>
            <p className="lead">
              Codes such as P2 or W1 mark procurement and warehouse portals. Merged roles share one
              portal, and purchase order limits follow the person&apos;s level.
            </p>
          </div>
          <table className="levels">
            <thead>
              <tr>
                <th>Level</th>
                <th>Role portals</th>
              </tr>
            </thead>
            <tbody>
              {SHORE_LEVELS.map((row) => (
                <tr key={row.level}>
                  <th scope="row">
                    <b>{row.level}</b>
                    <span>{row.title}</span>
                  </th>
                  <td>
                    {row.roles.map((role, idx) => (
                      <React.Fragment key={role.name}>
                        {idx > 0 && <span className="sep">/</span>}
                        {role.name}
                        {role.code && <i>{role.code}</i>}
                      </React.Fragment>
                    ))}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          <p className="note">
            Finance portals (Finance Director, Accounts Payable Manager, DA Officer, Payroll Manager
            and the read-only Auditor) are described in the{' '}
            <Link to="/modules#finance">Finance module</Link>.
          </p>
        </div>
      </section>

      <section className="sec mist" id="ship">
        <div className="wrap">
          <div className="modhead">
            <div>
              <p className="kicker">On board</p>
              <h2>Shipboard portals, with maintenance access by rank.</h2>
            </div>
            <p className="lead">
              The Master holds overall command and sees the full maintenance history. Officers,
              engineers and the Bosun record and close out planned maintenance (PMS) jobs.
            </p>
          </div>
          <div className="ship">
            <div>
              <h3>Command</h3>
              <ul className="access">
                <li>
                  Master<em className="y">Full PMS history</em>
                </li>
              </ul>
              <h3>Deck &amp; catering</h3>
              <ul className="access">
                {DECK_CATERING_RANKS.map((rank) => (
                  <li key={rank.name}>
                    {rank.name}
                    <em className={rank.enabled ? 'y' : ''}>{rank.access}</em>
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3>Engine</h3>
              <ul className="access">
                {ENGINE_RANKS.map((rank) => (
                  <li key={rank.name}>
                    {rank.name}
                    <em className={rank.enabled ? 'y' : ''}>{rank.access}</em>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="sec dark" id="partners">
        <div className="wrap">
          <div className="modhead">
            <div>
              <p className="kicker">Partners</p>
              <h2>Outside partners, inside the record.</h2>
            </div>
            <p className="lead">
              External partners get their own portals, connected to the same record your teams use.
            </p>
          </div>
          <div className="partners">
            {PARTNERS.map((partner) => (
              <div key={partner.title} className="partner rise">
                <h3>{partner.title}</h3>
                <p>{partner.desc}</p>
                <small>{partner.scope}</small>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="sec" id="workflows">
        <div className="wrap">
          <div className="modhead">
            <div>
              <p className="kicker">Workflows</p>
              <h2>How the portals connect.</h2>
            </div>
            <p className="lead">
              Each step is a hand-off from one portal to the next, inside the same record.
            </p>
          </div>
          <div className="flows">
            {WORKFLOWS.map((flow) => (
              <div key={flow.title} className="flow rise">
                <h3>{flow.title}</h3>
                <ol>
                  {flow.steps.map((step) => (
                    <li key={step}>{step}</li>
                  ))}
                </ol>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="contact">
        <img src="/img/calm-ship.jpg" alt="" loading="lazy" />
        <div className="wrap">
          <div>
            <p className="kicker">Get in touch</p>
            <h2>Want to see your own organisation mapped out?</h2>
            <a
              className="btn"
              href="mailto:hello@dexcentral.net?subject=DexCentral%20demo%20request"
            >
              Book a demo
            </a>
          </div>
          <dl>
            <dt>Email</dt>
            <dd>
              <a href="mailto:hello@dexcentral.net">hello@dexcentral.net</a>
            </dd>
          </dl>
        </div>
      </section>
    </WebsiteLayout>
  );
}
