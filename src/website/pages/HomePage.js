import React from 'react';
import { Link } from 'react-router-dom';
import WebsiteLayout from '../components/WebsiteLayout';

const MODULES_INDEX = [
  { to: '/modules#crewing', title: 'HR / Crewing', desc: 'Seafarer records, crew planning, joining and relieving, and the HR side of the workforce.' },
  { to: '/modules#technical', title: 'Operational / Technical', desc: 'Vessel operations, maintenance visibility, defects and repairs, ship-to-shore coordination.' },
  { to: '/modules#finance', title: 'Finance', desc: 'Supplier invoices, disbursement accounts, payroll and read-only audit access.' },
  { to: '/modules#qhse', title: 'QHSE', desc: 'Safety reporting, inspections, vetting, Port State Control and environmental compliance.' },
  { to: '/modules#warehouse', title: 'Warehouse', desc: 'Stock levels, receiving and quality checks, storage and dispatch to the vessel.' },
  { to: '/modules#purchasing', title: 'Purchasing', desc: 'Requests, quotations, purchase orders, contracts, logistics and purchase-to-pay control.' },
  { to: '/modules#vessel', title: 'Vessel Management', desc: 'Shipboard portals for deck, engine and catering, with planned maintenance access by rank.' },
  { to: '/platform#partners', title: 'Partner portals', desc: 'Manning agents, port agents and procurement vendors, connected to your teams.' },
];

const DEFECT_WORKFLOW_STEPS = [
  { text: 'Chief Engineer logs the defect', meta: 'Ship, PMS' },
  { text: 'Technical Superintendent reviews', meta: 'Shore' },
  { text: 'Buyer raises the order', meta: 'Shore, procurement' },
  { text: 'Vendor confirms supply', meta: 'Partner' },
  { text: 'Receiving & QC inspects', meta: 'Warehouse' },
  { text: 'Part delivered to the vessel', meta: 'Ship' },
];

const EVERYDAY_WORKFLOWS = [
  { title: 'Crew change', steps: ['Manning Agent', 'Crewing Officer', 'Crewing Supt.', 'Master'] },
  { title: 'Port call', steps: ['Operations Manager', 'Port Captain', 'Port Agent', 'Master'] },
  { title: 'Incident', steps: ['Master', 'Fleet Safety Officer', 'Safety Supt.', 'Safety Manager', 'DPA', 'Managing Director'] },
];

const REGISTERS = [
  { label: 'Chest', text: 'The ship: Master, officers, engineers, ratings' },
  { label: 'Middle', text: 'The shore: managers, superintendents, partners' },
  { label: 'Head', text: 'Leadership: directors, DPA, Managing Director' },
  { label: 'Airflow', text: 'One shared record that carries all three' },
];

export default function HomePage() {
  return (
    <WebsiteLayout
      title="DexCentral | One platform for every role, ship to shore"
      description="DexCentral is a connected ship management platform that brings onboard teams, shore departments and maritime partners into one shared record."
    >
      <section className="hero">
        <img
          src="/img/hero-ship.jpg"
          alt="Aerial view of a loaded container ship at sea"
          fetchpriority="high"
        />
        <div className="wrap">
          <div className="hero-copy">
            <h1>One platform for every role, from ship to shore.</h1>
            <div>
              <p>
                DexCentral brings vessels, shore departments and maritime partners into one working
                environment. Every person has a portal built for their job, and every portal works
                from the same record.
              </p>
              <div className="actions">
                <a className="btn" href="#contact">
                  Book a demo
                </a>
                <Link className="btn line" to="/modules">
                  Explore the platform
                </Link>
              </div>
            </div>
          </div>
          <div className="facts">
            <div>
              <b>7</b>
              <span>Modules</span>
            </div>
            <div>
              <b>55</b>
              <span>Role portals</span>
            </div>
            <div>
              <b>3</b>
              <span>Partner portals</span>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap statement">
          <p className="kicker">What DexCentral is</p>
          <div className="rise">
            <p className="big">
              A ship management platform organised around people, not menus.{' '}
              <em>
                Crewing, technical, finance, safety, warehouse and purchasing teams, the crew on
                board and your outside partners all work from one shared record, each seeing what
                their level allows.
              </em>
            </p>
            <Link className="arrow" to="/platform">
              See how roles and access work
            </Link>
          </div>
        </div>
      </section>

      <section className="sec mist">
        <div className="wrap worlds">
          <figure className="rise">
            <img
              src="/img/tanker-deck.jpg"
              alt="View from the bridge along the deck of a tanker at sunset"
              loading="lazy"
            />
          </figure>
          <div className="list">
            <p className="kicker">One record, three worlds</p>
            <h2 style={{ marginBottom: '40px' }}>
              Ship, shore and partners, finally on the same page.
            </h2>
            <div className="world rise">
              <h3>On board</h3>
              <p>
                Portals for the Master, deck officers, engineers, ratings and galley. Planned
                maintenance access follows rank, and the Master sees the full history.
              </p>
              <p className="roles">13 shipboard roles</p>
            </div>
            <div className="world rise">
              <h3>Ashore</h3>
              <p>
                Board, directors, managers, superintendents, officers and assistants across
                crewing, technical, operations, finance, procurement, warehouse and QHSE.
              </p>
              <p className="roles">Six access levels, from assistant to Managing Director</p>
            </div>
            <div className="world rise">
              <h3>Partners</h3>
              <p>
                Manning agents, port agents and procurement vendors work in their own portals,
                connected to the same record as your teams.
              </p>
              <p className="roles">3 external partner portals</p>
            </div>
          </div>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <div className="modhead">
            <div>
              <p className="kicker">The modules</p>
              <h2>Every department, one platform.</h2>
            </div>
            <p className="lead">
              Start with the department you know. Each module groups the portals for that team, and
              every module shares the same underlying record.
            </p>
          </div>
          <div className="modsplit">
            <figure className="rise">
              <img
                src="/img/control-room.jpg"
                alt="Engine control room on board a merchant vessel"
                loading="lazy"
              />
              <figcaption>
                Engine control room. Technical work starts on board and finishes ashore.
              </figcaption>
            </figure>
            <div className="index">
              {MODULES_INDEX.map((item) => (
                <Link key={item.title} className="row" to={item.to}>
                  <h3>{item.title}</h3>
                  <p>{item.desc}</p>
                </Link>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="band">
        <img
          src="/img/port-dusk.jpg"
          alt="Container terminal with ship-to-shore cranes at dusk"
          loading="lazy"
        />
        <div className="wrap">
          <p className="kicker">How it works</p>
          <h2>From a defect on board to a part delivered, in one record.</h2>
          <p className="lead">
            Six roles across ship, shore, warehouse and a supplier. Each step happens in the next
            person&apos;s portal, so nothing is re-typed, forwarded or lost.
          </p>
          <ol className="steps">
            {DEFECT_WORKFLOW_STEPS.map((step) => (
              <li key={step.text}>
                {step.text}
                <span>{step.meta}</span>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="sec">
        <div className="wrap">
          <p className="kicker">More everyday workflows</p>
          <div className="more-flows">
            {EVERYDAY_WORKFLOWS.map((flow) => (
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

      <section className="sec mist" id="story">
        <div className="wrap story">
          <div className="story-head">
            <p className="kicker">Our story</p>
            <h2>Saving the marine industry, one voice at a time.</h2>
          </div>
          <div className="text">
            <div className="body rise">
              <p>
                We are the founders of DexCentral and SkyNav, and we build software for one
                industry: the maritime industry.
              </p>
              <p>
                Look inside most ship management companies and you will find the same picture.
                Crewing works in one place, technical in another, purchasing in a third, and the
                ship reaches each of them through a different channel. Every department has a voice,
                but they are not speaking to each other. Information is repeated, approvals wait,
                and the person who needs the answer is often the last to hear it.
              </p>
              <p>
                We built DexCentral to change that: one protected, interconnected platform where
                every role, from the Able Seaman to the Managing Director, from the warehouse floor
                to the manning agent, works from the same record. Everyone sees what their level
                allows. Nobody works in the dark.
              </p>
            </div>
            <blockquote className="quote rise">
              &ldquo;We call it vocal intelligence. A trained voice moves from chest to head on one
              steady column of air. A shipping company should work the same way.&rdquo;
            </blockquote>
            <div className="body rise">
              <p>
                The crew on board, the teams ashore and the leadership at the top, carried by one
                steady flow of information. When the airflow is solid, every register sounds like
                one voice. Our purpose is to give the maritime industry one technical tool it can
                learn, trust and agree on, and to save it one voice at a time.
              </p>
            </div>
            <ul className="registers">
              {REGISTERS.map((reg) => (
                <li key={reg.label}>
                  <b>{reg.label}</b>
                  {reg.text}
                </li>
              ))}
            </ul>
            <p className="sign">Gary Glover, Founder, and Ganesh Yenugandhula, Co-founder</p>
          </div>
        </div>
      </section>

      <section className="sec meet" id="founders">
        <div className="wrap">
          <div className="meet-head">
            <h2>Meet the founders</h2>
          </div>
          <div className="fd rise">
            <figure className="fd-photo">
              <span className="fd-no">01</span>
              <img src="/img/founder-gary.jpg" alt="Gary Glover, Founder" loading="lazy" />
            </figure>
            <div className="fd-name to-left">
              <h3>Gary Glover</h3>
              <span className="fd-line" aria-hidden="true" />
              <p>Founder</p>
            </div>
          </div>
          <div className="fd fd-r rise">
            <div className="fd-name to-right">
              <h3>Ganesh Yenugandhula</h3>
              <span className="fd-line" aria-hidden="true" />
              <p>Co-founder</p>
            </div>
            <figure className="fd-photo">
              <span className="fd-no">02</span>
              <img
                src="/img/founder-ganesh.jpg"
                alt="Ganesh Yenugandhula, Co-founder"
                loading="lazy"
              />
            </figure>
          </div>
        </div>
      </section>

      <section className="sec" id="products">
        <div className="wrap">
          <div className="modhead">
            <div>
              <p className="kicker">Our products</p>
              <h2>Two products, built for one industry.</h2>
            </div>
            <p className="lead">
              Both come from the same founding team, for the people who keep ships moving.
            </p>
          </div>
          <div className="products">
            <div className="product rise">
              <div className="wordmark">DEXCENTRAL</div>
              <p className="what">Connected ship management platform</p>
              <p>
                Seven modules and 55 role portals across shore, ship and partners, all working from
                one shared record.
              </p>
              <Link className="arrow" to="/modules">
                Explore DexCentral
              </Link>
            </div>
            <div className="product rise">
              <div className="wordmark">SKYNAV</div>
              <p className="what">Travel platform for the marine industry</p>
              <p>
                SkyNav is our travel platform built for the marine industry, from the same team
                behind DexCentral.
              </p>
              <a
                className="arrow"
                href="https://sky-nav.net"
                target="_blank"
                rel="noopener noreferrer"
              >
                Visit sky-nav.net
              </a>
            </div>
          </div>
        </div>
      </section>

      <section className="contact" id="contact">
        <img src="/img/calm-ship.jpg" alt="Cargo ship on calm water at dusk" loading="lazy" />
        <div className="wrap">
          <div>
            <p className="kicker">Get in touch</p>
            <h2>See how DexCentral can support your maritime operations.</h2>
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
            <dt>Web</dt>
            <dd>
              <a href="https://www.dexcentral.net" target="_blank" rel="noopener noreferrer">
                www.dexcentral.net
              </a>
            </dd>
            <dt>Company</dt>
            <dd>A Charter Fleet Marine company</dd>
          </dl>
        </div>
      </section>
    </WebsiteLayout>
  );
}
