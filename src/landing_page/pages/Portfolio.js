import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { useLocation } from 'react-router-dom';
import LandingFooter from '../LandingFooter';
import LandingNav from '../LandingNav';
import '../landing.css';
import '../portfolio.css';

const PRESS_URL =
  'https://insidemarine.com/australian-maritime-software-company-opens-integrated-ship-management-platform-to-design-partner-fleets/';

const MODULES = [
  'HR & Crewing',
  'Vessel Management',
  'Operations & Technical',
  'Finance',
  'QHSE',
  'Warehouse',
  'Purchasing',
];

const HERO_PROFILES = [
  {
    id: 'gary',
    coords: '16°55′S 145°46′E',
    location: 'Cairns, Queensland, Australia',
    meta: 'At sea from 1997 · ashore from 2016',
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

const PROFILE_PAGES = {
  gary: {
    documentTitle: 'Capt. Gary Glover | Master Mariner, Founder of DexCentral',
    documentDescription:
      'Master Mariner with 20 years in command at Farstad Shipping, then port and superintendent roles ashore. Founder of DexCentral and Charter Fleet Marine.',
    dexcentral: {
      label: 'Founder',
      title: 'One ship management platform, designed by people who have run ships.',
      showModules: false,
      paragraphs: [
        'Crewing in one system, maintenance in another, procurement in a third, and email holding it all together. Gary spent twenty years on the receiving end of that as a Master, and four more managing it from shore. DexCentral puts HR & crewing, vessel management, operations & technical, finance, QHSE, warehouse and purchasing into one platform with 37 role-specific portals.',
        'Every action is tied to a vessel, a component and a role. When a defect is logged, the same record carries it through spares search, approvals, vendor quotes and the audit trail, with no one retyping the evidence into another inbox.',
        'In development since January 2023 and not yet running a customer fleet. Design partners get the full system, direct access to the team that built it, and a say in what ships next.',
      ],
      quoteFirst: true,
      quote: {
        text: 'We would rather be straight about where we are. We have built the system we believe ship managers actually need. What no amount of development substitutes for is a real operation running on it and telling us where it breaks.',
        cite: 'Capt. Gary Glover, quoted in Inside Marine',
      },
      cofounder: {
        href: 'https://www.dexcentral.net/ganesh/',
        name: 'Ganesh Yenugandhula',
        detail: 'who worked alongside Gary at POSH in Saudi Arabia from 2018 and now at Charter Fleet Marine.',
      },
      figsLabel: 'Gary Glover at a glance',
      figs: [
        { value: '20', label: 'years with Farstad Shipping, 1997–2016' },
        { value: 'Class 1', label: 'Master, Australian Maritime College' },
        { value: '2016', label: 'came ashore: port manager, then marine superintendent' },
        { value: '2020', label: 'founded Charter Fleet Marine' },
        { value: '7', label: 'DexCentral core modules' },
        { value: '37', label: 'role-specific portals' },
      ],
    },
    press: {
      threeCol: true,
      cards: [
        {
          label: 'Inside Marine · News',
          title:
            'Australian maritime software company opens integrated ship management platform to design-partner fleets',
          body: 'Coverage of DexCentral’s launch to design partners, with Gary quoted as founder on why the company states its maturity openly.',
          href: PRESS_URL,
          more: 'Read the article →',
        },
        {
          label: 'Charter Fleet Marine · Founder · 2020',
          title: 'Vessel management, crewing, yacht relocation and offshore support',
          body: 'The Cairns-based marine services company Gary founded after coming ashore. DexCentral grew out of the problems its team handled every day.',
        },
        {
          label: 'SkyNav · Founder',
          title: 'Flight and travel booking for public and seafarer fares',
          body: 'Built on Amadeus GDS, covering flights, hotels and visas. Crew data and crew travel belong in the same flow, so SkyNav is designed to sit alongside DexCentral.',
          href: 'https://www.sky-nav.net',
          more: 'Visit SkyNav →',
        },
      ],
    },
    career: [
      {
        period: 'Feb 2026 – now',
        role: 'Founder',
        detail:
          'Integrated ship management platform: crewing, vessels, operations, finance, QHSE, warehouse, purchasing',
        company: 'DexCentral',
        place: 'Cairns, QLD',
        current: true,
      },
      {
        period: 'Jun 2020 – now',
        role: 'Founder & Vessel Manager',
        detail: 'Vessel management and operations, crew management, yacht relocation and offshore support',
        company: 'Charter Fleet Marine',
        place: 'Australia',
        current: true,
      },
      {
        period: 'Mar 2018 – Jun 2020',
        role: 'Marine Superintendent',
        detail: 'Offshore fleet operations and compliance',
        company: 'POSH Saudi Co. Ltd.',
        place: 'Saudi Arabia',
        current: false,
      },
      {
        period: 'Dec 2016 – Mar 2018',
        role: 'Port Manager',
        detail: null,
        company: 'Topaz Energy and Marine',
        place: 'Saudi Arabia',
        current: false,
      },
      {
        period: 'Jan 1997 – Nov 2016',
        role: 'Captain',
        detail:
          'Offshore vessels in remote locations and adverse conditions; ISM safety management, ISPS Ship Security Officer, statutory certification, vessel budgets',
        company: 'Farstad Shipping ASA',
        place: 'International',
        current: false,
      },
    ],
    expertise: [
      {
        title: 'Command at sea',
        items: [
          'Offshore vessel operations',
          'Station-keeping in adverse conditions',
          'Port entry without pilot assistance',
          'Onboard training and crew leadership',
        ],
      },
      {
        title: 'Safety & compliance',
        items: [
          'ISM and Safety Management Systems',
          'ISPS, Ship Security Officer',
          'Statutory certificate renewals',
          'Incident and non-conformity reporting',
        ],
      },
      {
        title: 'Shore management',
        items: [
          'Port management',
          'Marine superintendency',
          'Vessel budgets and technical management',
          'Maritime SaaS design',
        ],
      },
    ],
    writing: {
      sectionId: 'notes',
      sectionTitle: 'Field Notes',
      sectionLabel: 'From LinkedIn',
      introTitle: 'Written from the bridge',
      intro:
        'Posts on why maritime software keeps failing the people who use it, and what a system built around real operations looks like.',
      linkedinUrl: 'https://www.linkedin.com/in/gary-glover-02384277/recent-activity/all/',
      articles: [
        'It’s 0435 hours. The engine room calls: a defect-to-vendor workflow in seven scenes',
        'Why SFI no longer fits modern maritime operations',
        'One workforce, one movement, one platform: crew data and crew travel together',
      ],
    },
    reference: {
      text: 'Capt Gary displayed great talents in skill to manage ship operational, technical matter… his understanding of ship operation grew far more than that of his peers.',
      cite: 'Capt. Yulfri E. P., Master Mariner / SDPO, LinkedIn recommendation, 2020',
    },
    contact: {
      heading: 'Running fleets on spreadsheets and inboxes?',
      body: 'If your crewing, maintenance and finance live in separate systems, we’d like to show you what one connected system looks like. We’re taking on a small number of design-partner fleets.',
      items: [
        { label: 'DexCentral', value: 'hello@dexcentral.net', copy: true },
        {
          label: 'LinkedIn',
          value: 'in/gary-glover',
          href: 'https://www.linkedin.com/in/gary-glover-02384277/',
        },
        {
          label: 'Office',
          value: '12 Maranoa St, Parramatta Park, Cairns QLD 4870, Australia',
        },
      ],
    },
  },
  ganesh: {
    documentTitle: 'Ganesh Yenugandhula | Co-Founder, DexCentral',
    documentDescription:
      'Co-founder of DexCentral. Crewing and marine operations since 2018, now building one ship management platform for crewing, vessels, operations, finance and compliance.',
    dexcentral: {
      label: 'Co-Founder · Global Business Ops',
      title: 'One ship management platform for crewing, vessels, operations, finance and compliance.',
      showModules: true,
      paragraphs: [
        'Most ship managers run crewing in one system, maintenance in another and procurement in a third, then fill the gaps with spreadsheets, shared inboxes and WhatsApp. DexCentral replaces that with one platform where every department, and every outside partner, works from the same record.',
        'Manning agents, port agents and seafarers each get their own portal, so candidate documents, crew-change logistics, disbursement accounts and payslips move through the platform instead of email. Compliance reporting for STCW, MLC 2006, ISM, CII and EU ETS comes out of the data teams already enter.',
        'In development since January 2023 and not yet running a customer fleet. We say that openly. Design partners get the full system, direct access to the team that built it, and a say in what ships next.',
      ],
      quoteFirst: false,
      quote: {
        text: 'Ship management is not a generic enterprise problem. The people who understand it best are the ones running fleets today. We would rather build the next version with them than for them.',
        cite: 'Ganesh Yenugandhula, quoted in Inside Marine',
      },
      cofounder: {
        href: 'https://www.dexcentral.net/gary/',
        name: 'Capt. Gary Glover',
        detail: 'Master Mariner, whom Ganesh has worked alongside since POSH in Saudi Arabia in 2018.',
      },
      figsLabel: 'DexCentral at a glance',
      figs: [
        { value: '7', label: 'core modules' },
        { value: '37', label: 'role-specific portals' },
        { value: '3', label: 'partner portals: manning agent, port agent, seafarer' },
        { value: '4–6', label: 'weeks, target go-live' },
        { value: '5', label: 'levels of access control: platform, department, module, vessel, action' },
        { value: '2023', label: 'development started' },
      ],
    },
    press: {
      threeCol: false,
      cards: [
        {
          label: 'Inside Marine · News',
          title:
            'Australian maritime software company opens integrated ship management platform to design-partner fleets',
          body: 'Coverage of DexCentral’s launch to design partners: seven functions in one system, 37 role-based portals, and a plain statement of where the product stands.',
          href: PRESS_URL,
          more: 'Read the article →',
        },
        {
          label: 'SkyNav · Co-Founder · 2026',
          title: 'Flight and travel booking for public and seafarer fares',
          body: 'Built on Amadeus GDS, covering flights, hotels and visas, plus scenic air tours over Western Australia. Crew travel is the most time-critical part of a crew change, and SkyNav is built with that in mind.',
          href: 'https://www.sky-nav.net',
          more: 'Visit SkyNav →',
        },
      ],
    },
    career: [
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
        detail:
          'Full crew lifecycle, rotation planning, crew budgets, STCW / MLC 2006 compliance, vessel support at sea',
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
    ],
    expertise: [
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
    ],
    writing: {
      sectionId: 'writing',
      sectionTitle: 'Writing',
      sectionLabel: 'LinkedIn newsletter',
      introTitle: 'Navigating Marine Excellence',
      intro:
        'Short essays on the forces reshaping global shipping: data, trust, leadership and uncertainty. Written for people who work in the industry, not about it.',
      linkedinUrl:
        'https://www.linkedin.com/in/ganesh-yenugandhula-26a907286/recent-activity/all/',
      articles: [
        'The Maritime Industry Is Becoming a Data Business',
        'Why the Most Valuable Maritime Asset May Be Trust',
        'The Next Generation of Maritime Leaders May Never Go to Sea',
        'What Happens If Globalisation Goes Into Reverse?',
        'The Biggest Risk in Shipping Isn\'t What Most People Think',
        'Remembering Three Seafarers',
      ],
    },
    reference: null,
    contact: null,
  },
};

function useDocumentMeta({ title, description }) {
  useEffect(() => {
    const prevTitle = document.title;
    document.title = title;

    const metaDesc = document.querySelector('meta[name="description"]');
    const prevDesc = metaDesc?.getAttribute('content') ?? '';
    if (metaDesc) {
      metaDesc.setAttribute('content', description);
    }

    return () => {
      document.title = prevTitle;
      if (metaDesc) metaDesc.setAttribute('content', prevDesc);
    };
  }, [title, description]);
}

function CopyMailButton({ email }) {
  const [label, setLabel] = useState('Copy');

  const handleCopy = () => {
    const reset = () => {
      window.setTimeout(() => setLabel('Copy'), 2000);
    };

    const selectFallback = () => {
      setLabel('Selected');
      reset();
    };

    try {
      navigator.clipboard.writeText(email).then(
        () => {
          setLabel('Copied');
          reset();
        },
        selectFallback
      );
    } catch {
      selectFallback();
    }
  };

  return (
    <>
      <span>{email}</span>
      <button className="copy" type="button" onClick={handleCopy}>
        {label}
      </button>
    </>
  );
}

function profileIndexFromPath(pathname) {
  if (pathname.endsWith('/ganesh')) return 1;
  return 0;
}

export default function Portfolio() {
  const { pathname } = useLocation();
  const routeProfileIndex = useMemo(() => profileIndexFromPath(pathname), [pathname]);
  const [heroIndex, setHeroIndex] = useState(routeProfileIndex);
  const [bannerIndex, setBannerIndex] = useState(routeProfileIndex);

  useEffect(() => {
    setHeroIndex(routeProfileIndex);
  }, [routeProfileIndex]);

  const activeProfile = HERO_PROFILES[heroIndex];
  const page = PROFILE_PAGES[activeProfile.id];

  useDocumentMeta({
    title: page.documentTitle,
    description: page.documentDescription,
  });

  const showHero = useCallback((index) => {
    setHeroIndex((index + HERO_PROFILES.length) % HERO_PROFILES.length);
  }, []);

  useEffect(() => {
    setBannerIndex(heroIndex);
  }, [heroIndex]);

  const showPrevHero = useCallback(() => {
    showHero(heroIndex - 1);
  }, [heroIndex, showHero]);

  const showNextHero = useCallback(() => {
    showHero(heroIndex + 1);
  }, [heroIndex, showHero]);

  const showBanner = useCallback((index) => {
    setBannerIndex((index + BANNERS.length) % BANNERS.length);
    setHeroIndex((index + HERO_PROFILES.length) % HERO_PROFILES.length);
  }, []);

  const showPrevBanner = useCallback(() => {
    showBanner(bannerIndex - 1);
  }, [bannerIndex, showBanner]);

  const showNextBanner = useCallback(() => {
    showBanner(bannerIndex + 1);
  }, [bannerIndex, showBanner]);

  const { dexcentral } = page;
  const prevProfile =
    HERO_PROFILES[(heroIndex - 1 + HERO_PROFILES.length) % HERO_PROFILES.length];
  const nextProfile = HERO_PROFILES[(heroIndex + 1) % HERO_PROFILES.length];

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
                      <span>
                        <b>{profile.coords}</b>
                      </span>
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
                {activeProfile.links.map((link) => (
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
              <div className="portfolio-hero-nav-pill" aria-label="Leadership profiles">
                <button
                  type="button"
                  className="portfolio-hero-arrow"
                  aria-label={`Previous: ${prevProfile.nameLine1} ${prevProfile.nameLine2}`}
                  onClick={showPrevHero}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                    <path
                      d="M9 2.5 5.5 7 9 11.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
                <button
                  type="button"
                  className="portfolio-hero-arrow"
                  aria-label={`Next: ${nextProfile.nameLine1} ${nextProfile.nameLine2}`}
                  onClick={showNextHero}
                >
                  <svg width="14" height="14" viewBox="0 0 14 14" aria-hidden="true">
                    <path
                      d="m5 2.5 3.5 4.5L5 11.5"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.5"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </header>

          <section id="dexcentral">
            <div className="sec-head">
              <h2>DexCentral</h2>
              <span className="label">{dexcentral.label}</span>
            </div>
            <div className="dex">
              <div className="body">
                <span className="status">
                  <i aria-hidden="true" />
                  Design-partner programme open
                </span>
                <h3>{dexcentral.title}</h3>
                {dexcentral.paragraphs.map((paragraph, index) => (
                  <React.Fragment key={paragraph.slice(0, 40)}>
                    <p>{paragraph}</p>
                    {dexcentral.showModules && index === 0 && (
                      <ul className="modules" aria-label="Core modules">
                        {MODULES.map((mod) => (
                          <li key={mod}>{mod}</li>
                        ))}
                      </ul>
                    )}
                  </React.Fragment>
                ))}
                {dexcentral.quoteFirst && dexcentral.quote && (
                  <blockquote>
                    <p>&ldquo;{dexcentral.quote.text}&rdquo;</p>
                    <cite>{dexcentral.quote.cite}</cite>
                  </blockquote>
                )}
                {dexcentral.cofounder && (
                  <p>
                    Co-founded with{' '}
                    <a
                      href={dexcentral.cofounder.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {dexcentral.cofounder.name}
                    </a>
                    , {dexcentral.cofounder.detail}
                  </p>
                )}
                {!dexcentral.quoteFirst && dexcentral.quote && (
                  <blockquote>
                    <p>&ldquo;{dexcentral.quote.text}&rdquo;</p>
                    <cite>{dexcentral.quote.cite}</cite>
                  </blockquote>
                )}
              </div>
              <div className="figs" aria-label={dexcentral.figsLabel}>
                {dexcentral.figs.map(({ value, label }) => (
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
            <div className={`pair${page.press.threeCol ? ' three' : ''}`}>
              {page.press.cards.map((card) => (
                <article key={card.title} className="card">
                  <span className="label">{card.label}</span>
                  <h3>{card.title}</h3>
                  <p>{card.body}</p>
                  {card.href && (
                    <a
                      className="more"
                      href={card.href}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      {card.more}
                    </a>
                  )}
                </article>
              ))}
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
                  {page.career.map((row) => (
                    <tr
                      key={`${row.period}-${row.company}`}
                      className={row.current ? 'now' : undefined}
                    >
                      <td className="period">{row.period}</td>
                      <td className="role">
                        {row.role}
                        {row.detail && <small>{row.detail}</small>}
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
              {page.expertise.map(({ title, items }) => (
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

          <section id={page.writing.sectionId}>
            <div className="sec-head">
              <h2>{page.writing.sectionTitle}</h2>
              <span className="label">{page.writing.sectionLabel}</span>
            </div>
            <div className="nme">
              <div className="intro">
                <p className="title">{page.writing.introTitle}</p>
                <p>{page.writing.intro}</p>
                <p style={{ marginTop: 14 }}>
                  <a href={page.writing.linkedinUrl} target="_blank" rel="noopener noreferrer">
                    Read on LinkedIn →
                  </a>
                </p>
              </div>
              <ol className="articles">
                {page.writing.articles.map((title) => (
                  <li key={title}>{title}</li>
                ))}
              </ol>
            </div>
          </section>

          {page.reference && (
            <section id="reference">
              <div className="sec-head">
                <h2>Reference</h2>
              </div>
              <blockquote>
                <p>&ldquo;{page.reference.text}&rdquo;</p>
                <cite>{page.reference.cite}</cite>
              </blockquote>
            </section>
          )}

          {page.contact && (
            <section className="contact" id="contact">
              <div>
                <h2>{page.contact.heading}</h2>
                <p>{page.contact.body}</p>
              </div>
              <dl>
                {page.contact.items.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>
                      {item.copy ? (
                        <CopyMailButton email={item.value} />
                      ) : item.href ? (
                        <a href={item.href} target="_blank" rel="noopener noreferrer">
                          {item.value}
                        </a>
                      ) : (
                        item.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </section>
          )}
        </div>
      </div>
      <LandingFooter />
    </div>
  );
}
