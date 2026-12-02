import React from 'react';
import { Link } from 'react-router-dom';
import WebsiteLayout from '../components/WebsiteLayout';
import SubnavBar from '../components/SubnavBar';

const MODULES = [
  {
    id: 'crewing',
    num: 'Module 1 of 7 · HR / Crewing',
    title: 'Bringing people and crew operations together',
    intros: [
      'People are at the centre of every successful maritime operation. Managing seafarers, crew assignments, employment information and documentation needs HR, crewing and vessel management working from the same page.',
      'The HR / Crewing module gives HR leadership, crewing managers, superintendents, officers and assistants one structured workspace for workforce and crew activity.',
    ],
    covers: [
      'Human resource and workforce information',
      'Crew planning and assignment coordination',
      'Seafarer records and documentation',
      'Joining and relieving arrangements',
      'Communication between shore teams and crewing personnel',
    ],
    portalsTitle: 'Role portals in HR / Crewing',
    portals: [
      { role: 'MD / Director', desc: 'Organisation-wide visibility for strategic leadership' },
      { role: 'Fleet Director', desc: 'Complete visibility across fleet activities' },
      { role: 'HR Director', desc: 'Workforce information and HR management' },
      { role: 'Crewing Manager', desc: 'Centralised control of crew management activities' },
      { role: 'Crew Superintendent', desc: 'Coordinating crew requirements across vessels' },
      { role: 'Crewing Officer', desc: 'Daily crew administration and coordination' },
      { role: 'Crewing Assistant', desc: 'Supporting crew administration and documentation' },
    ],
  },
  {
    id: 'technical',
    num: 'Module 2 of 7 · Operational / Technical',
    title: 'Keeping sight of every vessel operation',
    intros: [
      'Vessel management depends on operational and technical teams working in step. Maintenance, defects, technical developments and daily operations all feed fleet performance.',
      'This module gives technical leadership, operations managers, superintendents, port captains and engineers dedicated workspaces that stay connected to the vessel.',
    ],
    covers: [
      'Vessel operational information',
      'Technical activities and maintenance visibility',
      'Defect and repair coordination',
      'Vessel performance monitoring',
      'Coordination between ship and shore teams',
    ],
    portalsTitle: 'Role portals in Operational / Technical',
    portals: [
      { role: 'Technical Director', desc: 'Technical leadership with fleet-wide visibility' },
      { role: 'Operations Manager', desc: 'Coordinating operational activities across vessels' },
      { role: 'Technical Superintendent', desc: 'Managing technical performance and maintenance' },
      { role: 'Port Captain', desc: 'Supporting vessel operations and port coordination' },
      { role: 'Port Engineer', desc: 'Technical support for vessel engineering activities' },
      { role: 'Assistant Technical Manager', desc: 'Supporting technical management and coordination' },
      { role: 'Marine Superintendent', desc: 'Maintaining visibility into marine operations' },
    ],
  },
  {
    id: 'finance',
    num: 'Module 3 of 7 · Finance',
    title: 'Financial visibility for better business control',
    intros: [
      'Supplier invoices, disbursement accounts, payroll and financial records all demand accuracy and transparency.',
      'The Finance module gives finance leadership, accounts payable, disbursement officers, payroll managers and auditors access matched to their responsibilities.',
    ],
    covers: [
      'Financial information and reporting',
      'Accounts payable coordination',
      'Disbursement account information',
      'Payroll-related activities',
      'Audit and financial record visibility',
    ],
    portalsTitle: 'Role portals in Finance',
    portals: [
      { role: 'Finance Director', desc: 'Financial oversight across the organisation' },
      { role: 'Accounts Payable Manager', desc: 'Organising supplier invoices and payments' },
      { role: 'DA Officer', desc: 'Managing disbursement account information' },
      { role: 'Payroll Manager', desc: 'Organising payroll and crew payment activities' },
      { role: 'Auditor (read-only)', desc: 'Transparent access to records for audit and review' },
    ],
  },
  {
    id: 'qhse',
    num: 'Module 4 of 7 · QHSE',
    title: 'Quality, health, safety and environment in one line of sight',
    intros: [
      'Safety, quality and environmental responsibility are fundamental to shipping. Inspections, safety records and compliance requirements have to be coordinated across the whole fleet.',
      'The QHSE module gives every safety and compliance role, from the DPA to the Safety Assistant, a dedicated workspace with visibility into inspections, vetting and compliance records.',
    ],
    covers: [
      'Safety management and reporting',
      'Quality and compliance information',
      'Vessel inspections and follow-up',
      'Vetting and Port State Control coordination',
      'Environmental compliance information',
    ],
    portalsTitle: 'Role portals in QHSE',
    portals: [
      { role: 'Designated Person Ashore (DPA)', desc: 'Safety oversight and compliance responsibilities' },
      { role: 'Safety Manager', desc: 'Managing safety information and reporting' },
      { role: 'Safety Superintendent', desc: 'Coordinating vessel safety activities' },
      { role: 'Fleet Safety Officer', desc: 'Fleet-wide safety monitoring and coordination' },
      { role: 'Safety Assistant', desc: 'Safety administration and documentation' },
      { role: 'QHSE Manager', desc: 'Connecting quality, health, safety and environment' },
      { role: 'Vetting Coordinator', desc: 'Organising vetting requirements and documentation' },
      { role: 'PSC Coordinator', desc: 'Coordinating Port State Control requirements' },
      { role: 'Environment Compliance Officer', desc: 'Supporting environmental compliance' },
    ],
  },
  {
    id: 'warehouse',
    num: 'Module 5 of 7 · Warehouse',
    title: 'Inventory and material movement, organised',
    intros: [
      'Vessels depend on spare parts, equipment and materials arriving on time. That takes accurate records, stock monitoring and well-coordinated dispatch across warehouse locations.',
      'The Warehouse module connects warehouse managers, hub supervisors, inventory controllers, inspectors and storekeepers around the same stock picture.',
    ],
    covers: [
      'Warehouse and stock information',
      'Inventory monitoring',
      'Material receipt and storage records',
      'Stock movement visibility',
      'Dispatch and delivery coordination',
    ],
    portalsTitle: 'Role portals in Warehouse',
    portals: [
      { role: 'Warehouse Manager', desc: 'Warehouse activities and stock visibility' },
      { role: 'Hub Supervisor', desc: 'Overseeing warehouse operations and teams' },
      { role: 'Inventory Controller', desc: 'Maintaining accurate inventory information' },
      { role: 'Receiving & QC Inspector', desc: 'Material receiving and quality inspections' },
      { role: 'Storekeeper & Dispatch', desc: 'Material storage and dispatch activities' },
    ],
  },
  {
    id: 'purchasing',
    num: 'Module 6 of 7 · Purchasing',
    title: 'Connecting procurement, suppliers and approvals',
    intros: [
      'Purchasing keeps vessels and shore operations supplied. Requests, supplier information and approval responsibilities need clear coordination between buyers and every stakeholder involved.',
      "The Purchasing module gives procurement leadership, buyers, contract and vendor managers, logistics and P2P control their own role-specific workspaces, with purchase order limits that follow each person's level.",
    ],
    covers: [
      'Purchasing and procurement information',
      'Purchase request coordination',
      'Supplier and vendor information',
      'Buyer and senior buyer activities',
      'Approval responsibilities and workflows',
    ],
    portalsTitle: 'Role portals in Purchasing',
    portals: [
      { role: 'Procurement Director', desc: 'Procurement strategy and department performance' },
      { role: 'Procurement Manager', desc: 'Purchasing activities and procurement operations' },
      { role: 'Category & Contracts Manager', desc: 'Supplier categories and contract agreements' },
      { role: 'Senior Buyer & Buyer', desc: 'Purchase requests and supplier orders' },
      { role: 'Purchase Assistant', desc: 'Daily purchasing and procurement support' },
      { role: 'Vendor Manager', desc: 'Supplier relationships and vendor performance' },
      { role: 'Logistics Manager', desc: 'Material movement and logistics operations' },
      { role: 'Logistics Coordinator', desc: 'Shipments and delivery requirements' },
      { role: 'Invoice / P2P Controller', desc: 'Supplier invoices and purchase transactions' },
      { role: 'Cost Analyst & Master Data', desc: 'Procurement costs and data accuracy' },
    ],
  },
  {
    id: 'vessel',
    num: 'Module 7 of 7 · Vessel Management',
    title: 'Coordinating onboard operations',
    intros: [
      'Daily work across deck, engine room and galley needs clear responsibilities, regular monitoring and timely reporting back to shore.',
      'The Vessel Management module gives the Master, officers, engineers and ratings their own portals, connected to the same record that shore teams use. Planned maintenance access follows rank.',
    ],
    covers: [
      'Onboard vessel operations and activities',
      'Navigation and voyage information',
      'Deck and engine room coordination',
      'Machinery maintenance and equipment monitoring',
      'Safety, inspections and compliance records',
    ],
    portalsTitle: 'Role portals in Vessel Management',
    portals: [
      { role: 'Master', desc: 'Leading vessel operations with complete command' },
      { role: 'Chief Officer', desc: 'Deck operations and cargo activities' },
      { role: '2nd Officer', desc: 'Navigation and voyage planning' },
      { role: '3rd Officer', desc: 'Safety equipment and bridge operations' },
      { role: 'Bosun', desc: 'Coordinating daily deck activities' },
      { role: 'Able Seaman', desc: 'Deck operations and vessel maintenance' },
      { role: 'Cook', desc: 'Onboard catering and food services' },
      { role: 'Chief Engineer', desc: 'Engine room operations and performance' },
      { role: '2nd Engineer', desc: 'Daily engine room activities' },
      { role: '3rd Engineer', desc: 'Auxiliary machinery and systems' },
      { role: 'Oiler', desc: 'Machinery monitoring and maintenance' },
      { role: 'Fitter', desc: 'Mechanical repairs and equipment maintenance' },
      { role: 'Welder', desc: 'Welding and fabrication activities' },
    ],
  },
];

export default function ModulesPage() {
  return (
    <WebsiteLayout
      title="Modules | DexCentral"
      description="The seven DexCentral modules and the role portals inside each one."
    >
      <section className="phead">
        <img
          src="/img/cranes.jpg"
          alt="Ship-to-shore cranes along a container terminal at golden hour"
        />
        <div className="wrap">
          <p className="kicker" style={{ color: 'rgba(255,255,255,.75)' }}>
            The modules
          </p>
          <h1>Seven modules. A portal for every role.</h1>
          <p>
            Choose your department. Each module lists the portals inside it and what each role uses
            it for.
          </p>
        </div>
      </section>

      <SubnavBar ariaLabel="Modules">
        <a href="#crewing">HR / Crewing</a>
        <a href="#technical">Operational / Technical</a>
        <a href="#finance">Finance</a>
        <a href="#qhse">QHSE</a>
        <a href="#warehouse">Warehouse</a>
        <a href="#purchasing">Purchasing</a>
        <a href="#vessel">Vessel Management</a>
        <Link to="/platform#partners">Partner portals</Link>
      </SubnavBar>

      {MODULES.map((mod) => (
        <section key={mod.id} className="mod" id={mod.id}>
          <div className="wrap mod-grid">
            <div>
              <p className="num">{mod.num}</p>
              <h2>{mod.title}</h2>
              <div className="intro">
                {mod.intros.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
              <ul className="covers">
                {mod.covers.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="portals rise">
              <div className="ph">{mod.portalsTitle}</div>
              {mod.portals.map((portal) => (
                <div key={portal.role} className="portal">
                  <b>{portal.role}</b>
                  <span>{portal.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>
      ))}

      <section className="contact">
        <img src="/img/calm-ship.jpg" alt="" loading="lazy" />
        <div className="wrap">
          <div>
            <p className="kicker">Next</p>
            <h2>See how the portals connect.</h2>
            <Link className="btn" to="/platform">
              Roles &amp; access
            </Link>
          </div>
          <dl>
            <dt>Questions</dt>
            <dd>
              <a href="mailto:hello@dexcentral.net">hello@dexcentral.net</a>
            </dd>
          </dl>
        </div>
      </section>
    </WebsiteLayout>
  );
}
