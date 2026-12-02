import React from 'react';
import WebsiteLayout from '../components/WebsiteLayout';

const INCLUDED_ITEMS = [
  {
    title: 'All 7 modules',
    desc: 'HR / Crewing, Operational / Technical, Finance, QHSE, Warehouse, Purchasing and Vessel Management',
  },
  {
    title: 'All 55 role portals',
    desc: 'From assistant to Managing Director ashore, and from Able Seaman to Master on board',
  },
  {
    title: 'Unlimited users',
    desc: 'Every department gets full access, with no charge per seat',
  },
  {
    title: '3 partner portals',
    desc: 'Manning agents, port agents and procurement vendors',
  },
  {
    title: 'Planned maintenance on board',
    desc: 'PMS access by rank, with full history for the Master',
  },
  {
    title: 'Approvals by level',
    desc: "Six access levels, with purchase order limits that follow each person's level",
  },
  {
    title: 'One shared record',
    desc: 'Ship, shore and partners working from the same data',
  },
];

export default function PricingPage() {
  return (
    <WebsiteLayout
      title="Pricing | DexCentral"
      description="DexCentral pricing: one price per vessel per year, with every department and unlimited access included."
      lightHeader
    >
      <section className="pricing">
        <div className="pr-photo">
          <img
            src="/img/pricing-ship.jpg"
            alt="Aerial view of a vessel under way on dark blue water"
            fetchpriority="high"
          />
          <div className="pr-photo-copy">
            <p className="kicker">Pricing</p>
            <h1>One vessel. One price. Every department.</h1>
            <p>No tiers, no per-user fees, no modules held back.</p>
          </div>
        </div>
        <div className="pr-side">
          <div className="card">
            <p className="card-name">DexCentral, full platform</p>
            <p className="price">
              <span className="cur">US$</span>4,999
            </p>
            <p className="per">per vessel, per year</p>
            <p className="card-lead">
              Every department on board and ashore, with unlimited access for everyone who works on
              that vessel.
            </p>
            <a
              className="btn wide"
              href="mailto:hello@dexcentral.net?subject=DexCentral%20demo%20request"
            >
              Book a demo
            </a>
            <p className="inc-h">Everything included</p>
            <ul className="inc">
              {INCLUDED_ITEMS.map((item) => (
                <li key={item.title}>
                  <b>{item.title}</b>
                  {item.desc}
                </li>
              ))}
            </ul>
            <p className="fleet">
              <b>Running 10 or more vessels?</b>{' '}
              <a href="mailto:hello@dexcentral.net?subject=DexCentral%20fleet%20terms">
                Contact us for fleet terms
              </a>
              .
            </p>
          </div>
          <div className="pr-notes">
            <div>
              <h3>Priced by vessel</h3>
              <p>You pay for the ships you manage, not the number of people who log in.</p>
            </div>
            <div>
              <h3>Nothing to upgrade</h3>
              <p>Every module and portal is in the one plan from the first day.</p>
            </div>
            <div>
              <h3>Questions?</h3>
              <p>
                <a href="mailto:hello@dexcentral.net">hello@dexcentral.net</a>
              </p>
            </div>
          </div>
        </div>
      </section>
    </WebsiteLayout>
  );
}
