import React, { useCallback, useEffect, useState } from 'react';
import LandingFooter from '../LandingFooter';
import LandingNav from '../LandingNav';
import '../landing.css';
import '../portfolio.css';

const MODULES = [
  'HR & Crewing',
  'Vessel Management',
  'Operations & Technical',
  'Finance',
  'QHSE',
  'Warehouse',
  'Purchasing',
];

const FIGS = [
  { value: '7', label: 'core modules' },
  { value: '37', label: 'role-specific portals' },
  { value: '3', label: 'partner portals: manning agent, port agent, seafarer' },
  { value: '4–6', label: 'weeks, target go-live' },
  { value: '5', label: 'levels of access control: platform, department, module, vessel, action' },
  { value: '2023', label: 'development started' },
];

const CAREER_LOG = [
  {
    period: 'Jan 2026 – now',
    role: 'Co-Founder',
    detail: 'Flight booking for public and seafarer fares',
    company: 'SkyNav',
    place: 'Australia',
    current: true,
  },
  {
    period: 'Nov 2025 – now',
    role: 'Co-Founder, Global Business Operations',
    detail: 'Design-partner acquisition, product positioning, onboarding',
    company: 'DexCentral',
    place: 'Cairns, QLD',
    current: true,
  },
  {
    period: 'Mar 2025 – now',
    role: 'Senior Manager, Business Operations',
    detail: 'Crew management, yacht relocation and offshore support divisions',
    company: 'Charter Fleet Marine',
    place: 'Australia',
    current: true,
  },
  {
    period: 'Apr 2022 – Apr 2025',
    role: 'Operations Manager',
    detail: 'Full crew lifecycle, rotation planning, crew budgets, STCW / MLC 2006 compliance, vessel support at sea',
    company: 'Charter Fleet Marine',
    place: 'Australia',
    current: false,
  },
  {
    period: 'Aug 2019 – Mar 2022',
    role: 'Crewing Officer',
    detail: 'Seafarer recruitment, onboarding, records, welfare and compliance',
    company: 'Charter Fleet Marine',
    place: 'Australia',
    current: false,
  },
  {
    period: 'Aug 2018 – Mar 2019',
    role: 'Crew Coordinator',
    detail: 'Crew changes, documentation and certificate tracking',
    company: 'POSH Fleet Services',
    place: 'Saudi Arabia',
    current: false,
  },
];

const EXPERTISE = [
  {
    title: 'Crewing',
    items: [
      'Recruitment to repatriation',
      'Rotation and relief planning',
      'Manning agent networks',
      'Crew budgets and payroll',
    ],
  },
  {
    title: 'Compliance',
    items: [
      'STCW certificate matrices',
      'MLC 2006',
      'Flag state requirements',
      'Audits and inspections',
    ],
  },
  {
    title: 'Operations & tech',
    items: [
      'Yacht delivery and relocation',
      'Offshore support coordination',
      'Amadeus GDS crew travel',
      'Maritime SaaS rollout',
    ],
  },
];

const PRESS_URL =
  'https://insidemarine.com/australian-maritime-software-company-opens-integrated-ship-management-platform-to-design-partner-fleets/';

const HERO_PROFILES = [
  {
    id: 'gary',
    coords: '16°55′S 145°46′E',
    location: 'Cairns, Queensland, Australia',
    meta: 'At sea from 1997 – ashore from 2016',
    nameLine1: 'Capt. Gary',
    nameLine2: 'Glover',
    lede:
      'Master Mariner and founder of DexCentral. Two decades in command of offshore vessels, then port, superintendent and vessel management roles ashore. Now building the system he wished he had at sea.',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/gary-glover-02384277/',
        primary: true,
      },
      { label: 'DexCentral', href: 'https://www.dexcentral.net' },
      { label: 'Read the press', href: PRESS_URL },
    ],
  },
  {
    id: 'ganesh',
    coords: '16°55′S 145°46′E',
    location: 'Cairns, Queensland, Australia',
    meta: 'Crewing & marine operations since 2018',
    nameLine1: 'Ganesh',
    nameLine2: 'Yenugandhula',
    lede:
      'Co-founder of DexCentral. Seven years in crewing and marine operations, now building the one system ship managers run on.',
    links: [
      {
        label: 'LinkedIn',
        href: 'https://www.linkedin.com/in/ganesh-yenugandhula-26a907286/',
        primary: true,
      },
      { label: 'DexCentral', href: 'https://www.dexcentral.net' },
      { label: 'Read the press', href: PRESS_URL },
    ],
  },
];

const BANNERS = [
  {
    src: '/images/portfolio/banner-gary-glover.png',
    alt: 'Capt. Gary Glover — Master Mariner and Co-Founder of DexCentral',
  },
  {
    src: '/images/portfolio/banner-ganesh-yenugandhula.png',
    alt: 'Ganesh Yenugandhula — Co-Founder of DexCentral',
  },
];

const HERO_ROTATE_MS = 10000;

const ARTICLES = [
  'The Maritime Industry Is Becoming a Data Business',
  'Why the Most Valuable Maritime Asset May Be Trust',
  'The Next Generation of Maritime Leaders May Never Go to Sea',
  'What Happens If Globalisation Goes Into Reverse?',
  'The Biggest Risk in Shipping Isn\'t What Most People Think',
  'Remembering Three Seafarers',
];

function useDocumentMeta() {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = 'DexCentral Leadership | Portfolio';

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? '';
    if (metaDesc) {
      metaDesc.setAttribute(
        'content',
        'Co-founder of DexCentral. Crewing and marine operations since 2018, now building one ship management platform for crewing, vessels, operations, finance and compliance.'
      );
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, []);
}

export default function Portfolio() {
  useDocumentMeta();
  const [heroIndex, setHeroIndex] = useState(0);
  const [bannerIndex, setBannerIndex] = useState(0);

  const showHero = useCallback((index) => {
    setHeroIndex((index + HERO_PROFILES.length) % HERO_PROFILES.length);
  }, []);

  useEffect(() => {
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || HERO_PROFILES.length < 2) return undefined;

    const timer = window.setInterval(() => {
      setHeroIndex((current) => (current + 1) % HERO_PROFILES.length);
    }, HERO_ROTATE_MS);

    return () => window.clearInterval(timer);
  }, []);

  const showBanner = useCallback((index) => {
    setBannerIndex((index + BANNERS.length) % BANNERS.length);
  }, []);

  const showPrevBanner = useCallback(() => {
    showBanner(bannerIndex - 1);
  }, [bannerIndex, showBanner]);

  const showNextBanner = useCallback(() => {
    showBanner(bannerIndex + 1);
  }, [bannerIndex, showBanner]);

  return (
    <div className="dexcentral-root">
      <LandingNav current="portfolio" />
      <div className="portfolio-page">
      <div className="wrap">
        <header className="portfolio-hero" aria-label="DexCentral leadership">
          <div className="portfolio-hero-viewport">
            <div
              className="portfolio-hero-track"
              style={{ transform: `translateX(-${heroIndex * 100}%)` }}
            >
              {HERO_PROFILES.map((profile, index) => (
                <article
                  key={profile.id}
                  className="portfolio-hero-slide"
                  aria-hidden={index !== heroIndex}
                >
                  <div className="pos">
                    <span><b>{profile.coords}</b></span>
                    <span>{profile.location}</span>
                    <span>{profile.meta}</span>
                  </div>
                  <h1>
                    {profile.nameLine1} <span>{profile.nameLine2}</span>
                  </h1>
                  <p className="lede">{profile.lede}</p>
                </article>
              ))}
            </div>
          </div>
          <div className="portfolio-hero-actions">
            <div className="links">
              {HERO_PROFILES[heroIndex].links.map((link) => (
                <a
                  key={link.label}
                  className={`btn${link.primary ? ' primary' : ''}`}
                  href={link.href}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {link.label}
                </a>
              ))}
            </div>
            <div
              className="portfolio-hero-dots"
              role="tablist"
              aria-label="Leadership profiles"
            >
              {HERO_PROFILES.map((profile, index) => (
                <button
                  key={profile.id}
                  type="button"
                  role="tab"
                  className={`portfolio-hero-dot${index === heroIndex ? ' is-active' : ''}`}
                  aria-label={`${profile.nameLine1} ${profile.nameLine2}`}
                  aria-selected={index === heroIndex}
                  onClick={() => showHero(index)}
                />
              ))}
            </div>
          </div>
        </header>

        <section id="dexcentral">
          <div className="sec-head">
            <h2>DexCentral</h2>
            <span className="label">Co-Founder · Global Business Ops</span>
          </div>
          <div className="dex">
            <div className="body">
              <span className="status"><i aria-hidden="true" />Design-partner programme open</span>
              <h3>One ship management platform for crewing, vessels, operations, finance and compliance.</h3>
              <p>
                Most ship managers run crewing in one system, maintenance in another and procurement in a third, then fill the gaps with spreadsheets, shared inboxes and WhatsApp. DexCentral replaces that with one platform where every department, and every outside partner, works from the same record.
              </p>
              <ul className="modules" aria-label="Core modules">
                {MODULES.map((mod) => (
                  <li key={mod}>{mod}</li>
                ))}
              </ul>
              <p>
                Manning agents, port agents and seafarers each get their own portal, so candidate documents, crew-change logistics, disbursement accounts and payslips move through the platform instead of email. Compliance reporting for STCW, MLC 2006, ISM, CII and EU ETS comes out of the data teams already enter.
              </p>
              <p>
                In development since January 2023 and not yet running a customer fleet. We say that openly. Design partners get the full system, direct access to the team that built it, and a say in what ships next.
              </p>
              <p>
                Co-founded with{' '}
                <a href="https://www.dexcentral.net/gary/" target="_blank" rel="noopener noreferrer">
                  Capt. Gary Glover
                </a>
                , Master Mariner, whom Ganesh has worked alongside since POSH in Saudi Arabia in 2018.
              </p>
              <blockquote>
                <p>
                  &ldquo;Ship management is not a generic enterprise problem. The people who understand it best are the ones running fleets today. We would rather build the next version with them than for them.&rdquo;
                </p>
                <cite>Ganesh Yenugandhula, quoted in Inside Marine</cite>
              </blockquote>
            </div>
            <div className="figs" aria-label="DexCentral at a glance">
              {FIGS.map(({ value, label }) => (
                <div key={label}>
                  <strong>{value}</strong>
                  <span>{label}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="portfolio-banner" aria-label="DexCentral leadership">
          <div className="portfolio-banner-viewport">
            <div
              className="portfolio-banner-track"
              style={{ transform: `translateX(-${bannerIndex * 100}%)` }}
            >
              {BANNERS.map(({ src, alt }) => (
                <figure key={src} className="portfolio-banner-slide">
                  <img src={src} alt={alt} loading="lazy" />
                </figure>
              ))}
            </div>
          </div>
          <div className="portfolio-banner-controls">
            <button
              type="button"
              className="portfolio-banner-nav"
              aria-label="Previous banner"
              onClick={showPrevBanner}
            >
              ‹
            </button>
            <div className="portfolio-banner-dots" role="tablist" aria-label="Banner slides">
              {BANNERS.map(({ alt }, index) => (
                <button
                  key={alt}
                  type="button"
                  role="tab"
                  aria-selected={bannerIndex === index}
                  aria-label={`Show banner ${index + 1}`}
                  className={`portfolio-banner-dot${bannerIndex === index ? ' is-active' : ''}`}
                  onClick={() => showBanner(index)}
                />
              ))}
            </div>
            <button
              type="button"
              className="portfolio-banner-nav"
              aria-label="Next banner"
              onClick={showNextBanner}
            >
              ›
            </button>
          </div>
        </section>

        <section id="press-ventures">
          <div className="sec-head">
            <h2>Press &amp; Ventures</h2>
          </div>
          <div className="pair">
            <article className="card">
              <span className="label">Inside Marine · News</span>
              <h3>Australian maritime software company opens integrated ship management platform to design-partner fleets</h3>
              <p>
                Coverage of DexCentral&apos;s launch to design partners: seven functions in one system, 37 role-based portals, and a plain statement of where the product stands.
              </p>
              <a
                className="more"
                href="https://insidemarine.com/australian-maritime-software-company-opens-integrated-ship-management-platform-to-design-partner-fleets/"
                target="_blank"
                rel="noopener noreferrer"
              >
                Read the article →
              </a>
            </article>
            <article className="card">
              <span className="label">SkyNav · Co-Founder · 2026</span>
              <h3>Flight and travel booking for public and seafarer fares</h3>
              <p>
                Built on Amadeus GDS, covering flights, hotels and visas, plus scenic air tours over Western Australia. Crew travel is the most time-critical part of a crew change, and SkyNav is built with that in mind.
              </p>
              <a className="more" href="https://www.sky-nav.net" target="_blank" rel="noopener noreferrer">
                Visit SkyNav →
              </a>
            </article>
          </div>
        </section>

        <section id="log">
          <div className="sec-head">
            <h2>Career Log</h2>
            <span className="label">Most recent first</span>
          </div>
          <div className="log-wrap">
            <table className="log">
              <thead>
                <tr>
                  <th scope="col">Period</th>
                  <th scope="col">Role</th>
                  <th scope="col">Company</th>
                  <th scope="col">Location</th>
                </tr>
              </thead>
              <tbody>
                {CAREER_LOG.map((row) => (
                  <tr key={`${row.period}-${row.company}`} className={row.current ? 'now' : undefined}>
                    <td className="period">{row.period}</td>
                    <td className="role">
                      {row.role}
                      <small>{row.detail}</small>
                    </td>
                    <td>{row.company}</td>
                    <td className="place">{row.place}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        <section id="expertise">
          <div className="sec-head">
            <h2>Core Expertise</h2>
          </div>
          <div className="skills">
            {EXPERTISE.map(({ title, items }) => (
              <div key={title}>
                <h3>{title}</h3>
                <ul>
                  {items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </section>

        <section id="writing">
          <div className="sec-head">
            <h2>Writing</h2>
            <span className="label">LinkedIn newsletter</span>
          </div>
          <div className="nme">
            <div className="intro">
              <p className="title">Navigating Marine Excellence</p>
              <p>
                Short essays on the forces reshaping global shipping: data, trust, leadership and uncertainty. Written for people who work in the industry, not about it.
              </p>
              <p style={{ marginTop: 14 }}>
                <a
                  href="https://www.linkedin.com/in/ganesh-yenugandhula-26a907286/recent-activity/all/"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Read on LinkedIn →
                </a>
              </p>
            </div>
            <ol className="articles">
              {ARTICLES.map((title) => (
                <li key={title}>{title}</li>
              ))}
            </ol>
          </div>
        </section>
      </div>
      </div>
      <LandingFooter />
    </div>
  );
}
