import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import LandingFooter from '../LandingFooter'
import ProductPreviewModal from '../ProductPreviewModal'
import { openProductPreview } from '../productPreviewBus'
import { runDexCentralScripts } from '../scripts'
import { AppIcon } from '../icons'
import '../landing.css'

const LOGO = '/logo_dex.png?v=3'

const PLATFORM_MODULES = [
  { num: '01', id: 'ch-hr', icon: 'users', label: 'HR & Crewing' },
  { num: '02', id: 'ch-vessel', icon: 'ship', label: 'Vessel Management' },
  { num: '03', id: 'ch-ops', icon: 'settings', label: 'Operations & Technical' },
  { num: '04', id: 'ch-finance', icon: 'wallet', label: 'Finance' },
  { num: '05', id: 'ch-qhse', icon: 'shield', label: 'QHSE' },
  { num: '06', id: 'ch-wh', icon: 'package', label: 'Warehouse' },
  { num: '07', id: 'ch-pur', icon: 'cart', label: 'Purchasing' },
]

const PLATFORM_STATS = [
  { val: '7', lbl: 'Core Modules' },
  { val: '3', lbl: 'Partner Portals' },
  { val: '4–6 weeks', lbl: 'Target Go-Live' },
]

const DEMO_TAG = 'Demonstration data'

const PAGE_TITLE = 'DexCentral — Marine SaaS Platform | Ship Management Software'
const PAGE_DESCRIPTION =
  'DexCentral is a marine SaaS platform — integrated HR/crewing, vessel management, QHSE, finance, purchasing and warehouse in one maritime ERP. In development since January 2023.'

function useDocumentMeta() {
  useEffect(() => {
    document.title = PAGE_TITLE

    let desc = document.querySelector('meta[name="description"]')
    if (!desc) {
      desc = document.createElement('meta')
      desc.name = 'description'
      document.head.appendChild(desc)
    }
    desc.content = PAGE_DESCRIPTION

    let icon = document.querySelector('link[rel="icon"]')
    if (!icon) {
      icon = document.createElement('link')
      icon.rel = 'icon'
      document.head.appendChild(icon)
    }
    icon.type = 'image/png'
    icon.href = LOGO
  }, [])
}

export default function Home() {
  const bootedRef = useRef(false)
  const [mobileNavOpen, setMobileNavOpen] = useState(false)
  useDocumentMeta()

  const closeMobileNav = () => setMobileNavOpen(false)

  useEffect(() => {
    if (bootedRef.current) return
    bootedRef.current = true
    const cleanup = runDexCentralScripts()
    const params = new URLSearchParams(window.location.search)
    if (params.get('apply') === '1') {
      const t = setTimeout(() => {
        if (window.openCrewModal) window.openCrewModal()
        window.history.replaceState({}, '', '/')
      }, 600)
      return () => {
        clearTimeout(t)
        bootedRef.current = false
        if (cleanup) cleanup()
      }
    }
    return () => {
      bootedRef.current = false
      if (cleanup) cleanup()
    }
  }, [])

  return (
    <div className="dexcentral-root">
      {/* ══ NAV ══ */}
      <nav id="nav" className={mobileNavOpen ? 'nav-open' : ''}>
        <a href="#" className="logo" onClick={closeMobileNav}>
          <img
            src={LOGO}
            alt="DexCentral — Connecting Maritime Operations"
            className="logo-img"
          />
        </a>
        <ul className="nav-links">
          <li><a href="#modules" onClick={closeMobileNav}>Platform</a></li>
          <li><a href="#portals" onClick={closeMobileNav}>Portals</a></li>
          <li><a href="#showcase" onClick={closeMobileNav}>Role Impact</a></li>
          <li><Link to="/portfolio" onClick={closeMobileNav}>Portfolio</Link></li>
          <li><a href="#contact" onClick={closeMobileNav}>Contact</a></li>
        </ul>
        <div className="nav-actions">
          <button
            type="button"
            className="nav-cta"
            onClick={() => {
              closeMobileNav()
              openProductPreview()
            }}
          >
            Product Preview
          </button>
        </div>
        <button
          type="button"
          className="nav-mobile-toggle"
          aria-label={mobileNavOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={mobileNavOpen}
          onClick={() => setMobileNavOpen((open) => !open)}
        >
          <span />
          <span />
          <span />
        </button>
      </nav>
      {mobileNavOpen ? (
        <button
          type="button"
          className="nav-mobile-backdrop"
          aria-label="Close menu"
          onClick={closeMobileNav}
        />
      ) : null}

      {/* ══ CREW REGISTRATION MODAL ══ */}
      <div className="crew-modal" id="crewModal">
        <div className="cm-backdrop" onClick={() => window.closeCrewModal && window.closeCrewModal()}></div>
        <div className="cm-panel">
          <div className="cm-header">
            <div className="cm-header-left">
              <div className="cm-logo">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="5" r="3" />
                  <line x1="12" y1="22" x2="12" y2="8" />
                  <path d="M5 12H2a10 10 0 0 0 20 0h-3" />
                </svg>
              </div>
              <div>
                <div className="cm-title">Seafarer Job Application</div>
                <div className="cm-sub">DexCentral Manning Pool — All Ranks Welcome</div>
              </div>
            </div>
            <button className="cm-close" onClick={() => window.closeCrewModal && window.closeCrewModal()} aria-label="Close">
              <AppIcon name="x" size={18} />
            </button>
          </div>

          <div className="cm-body" id="crewFormBody">
            <form
              id="crewForm"
              onSubmit={(e) => window.submitCrewForm && window.submitCrewForm(e)}
            >
              {/* Personal Information */}
              <div className="cm-section">
                <div className="cm-sec-title">Personal Information</div>
                <div className="cm-row cols2">
                  <div className="cm-group">
                    <label>First Name <span className="req">*</span></label>
                    <input type="text" id="cf_fname" placeholder="John" required />
                  </div>
                  <div className="cm-group">
                    <label>Last Name <span className="req">*</span></label>
                    <input type="text" id="cf_lname" placeholder="Smith" required />
                  </div>
                </div>
                <div className="cm-row cols3">
                  <div className="cm-group">
                    <label>Date of Birth</label>
                    <input type="date" id="cf_dob" />
                  </div>
                  <div className="cm-group">
                    <label>Nationality <span className="req">*</span></label>
                    <select id="cf_nationality" defaultValue="" required>
                      <option value="">Select</option>
                      <option>Filipino</option><option>Indian</option><option>Ukrainian</option>
                      <option>Russian</option><option>Indonesian</option><option>Myanmar</option>
                      <option>Chinese</option><option>Croatian</option><option>Polish</option>
                      <option>Greek</option><option>Turkish</option><option>British</option>
                      <option>Norwegian</option><option>Other</option>
                    </select>
                  </div>
                  <div className="cm-group">
                    <label>Gender</label>
                    <select id="cf_gender" defaultValue="Male">
                      <option>Male</option><option>Female</option><option>Prefer not to say</option>
                    </select>
                  </div>
                </div>
                <div className="cm-row cols2">
                  <div className="cm-group">
                    <label>Email Address <span className="req">*</span></label>
                    <input type="email" id="cf_email" placeholder="you@email.com" required />
                  </div>
                  <div className="cm-group">
                    <label>Phone / WhatsApp <span className="req">*</span></label>
                    <input type="tel" id="cf_phone" placeholder="+63 912 345 6789" required />
                  </div>
                </div>
                <div className="cm-row cols1">
                  <div className="cm-group">
                    <label>Home City / Country</label>
                    <input type="text" id="cf_address" placeholder="Manila, Philippines" />
                  </div>
                </div>
              </div>

              {/* Rank & Availability */}
              <div className="cm-section">
                <div className="cm-sec-title">Position &amp; Availability</div>
                <div className="cm-row cols2">
                  <div className="cm-group">
                    <label>Rank Applying For <span className="req">*</span></label>
                    <select id="cf_rank" defaultValue="" required>
                      <option value="">Select Rank</option>
                      <optgroup label="Deck Officers">
                        <option>Master / Captain</option><option>Chief Officer (C/O)</option>
                        <option>Second Officer (2/O)</option><option>Third Officer (3/O)</option>
                      </optgroup>
                      <optgroup label="Engine Officers">
                        <option>Chief Engineer (C/E)</option><option>Second Engineer (2/E)</option>
                        <option>Third Engineer (3/E)</option><option>Fourth Engineer (4/E)</option>
                        <option>Electrician (ETO)</option>
                      </optgroup>
                      <optgroup label="Ratings">
                        <option>Bosun</option><option>Able Seaman (A/B)</option>
                        <option>Ordinary Seaman (O/S)</option><option>Pumpman</option>
                        <option>Motorman / Oiler</option><option>Wiper / Fitter</option>
                        <option>Cook / Steward</option><option>Cadet (Deck)</option><option>Cadet (Engine)</option>
                      </optgroup>
                    </select>
                  </div>
                  <div className="cm-group">
                    <label>Availability</label>
                    <select id="cf_emptype" defaultValue="Available Immediately">
                      <option>Available Immediately</option>
                      <option>Available in 1 Month</option>
                      <option>Available in 3 Months</option>
                      <option>Looking for Long-Term Contract</option>
                      <option>Looking for Short-Term Contract</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Sea Experience */}
              <div className="cm-section">
                <div className="cm-sec-title">Sea Experience</div>
                <div className="cm-row cols3">
                  <div className="cm-group">
                    <label>Years at Sea</label>
                    <select id="cf_years" defaultValue="Less than 1 year">
                      <option>Less than 1 year</option><option>1–2 years</option>
                      <option>3–5 years</option><option>6–10 years</option>
                      <option>10–15 years</option><option>15+ years</option>
                    </select>
                  </div>
                  <div className="cm-group">
                    <label>Last Rank Held</label>
                    <input type="text" id="cf_lastrank" placeholder="e.g. Chief Officer" />
                  </div>
                  <div className="cm-group">
                    <label>Last Company</label>
                    <input type="text" id="cf_lastcompany" placeholder="e.g. V. Group" />
                  </div>
                </div>
                <div className="cm-row cols2">
                  <div className="cm-group">
                    <label>Last Vessel Name</label>
                    <input type="text" id="cf_lastvessel" placeholder="e.g. dexcentral-lion" />
                  </div>
                  <div className="cm-group">
                    <label>Last Vessel Type</label>
                    <select id="cf_lasttype" defaultValue="">
                      <option value="">Select</option>
                      <option>Container</option><option>Bulk Carrier</option>
                      <option>Tanker (Product)</option><option>Tanker (Crude)</option>
                      <option>Chemical Tanker</option><option>LNG Carrier</option>
                      <option>RORO</option><option>General Cargo</option>
                      <option>Offshore</option><option>Other</option>
                    </select>
                  </div>
                </div>
                <div className="cm-group" style={{ marginBottom: '.85rem' }}>
                  <label>Vessel Types Experienced</label>
                  <div className="cm-check-grid">
                    {['Container','Bulk Carrier','Product Tanker','Crude Tanker','Chemical Tanker','LNG / LPG','RORO','General Cargo','Offshore / AHTS'].map(v => (
                      <label className="cm-chk" key={v}><input type="checkbox" /> {v}</label>
                    ))}
                  </div>
                </div>
                <div className="cm-row cols1">
                  <div className="cm-group">
                    <label>Brief About Yourself</label>
                    <textarea id="cf_notes" rows="2" placeholder="Specialisations, voyage areas, anything you'd like our crewing team to know..."></textarea>
                  </div>
                </div>
              </div>

              {/* CV Upload */}
              <div className="cm-section">
                <div className="cm-sec-title">Upload CV / Resume</div>
                <div className="cv-dropzone" id="cvDropzone">
                  <input
                    type="file"
                    id="cvFile"
                    accept=".pdf,.doc,.docx"
                    onChange={(e) => window.handleCVUpload && window.handleCVUpload(e.currentTarget)}
                  />
                  <div className="cv-ico"><AppIcon name="file" size={32} /></div>
                  <div className="cv-label">Drop your CV here or tap to browse</div>
                  <div className="cv-sub">PDF, DOC or DOCX · Max 5MB</div>
                  <div className="cv-file-name" id="cvFileName" style={{ display: 'none' }}></div>
                </div>
              </div>

              {/* Consent + Submit */}
              <div className="cm-section" style={{ marginBottom: 0 }}>
                <div className="cm-group" style={{ marginBottom: '1.25rem' }}>
                  <label
                    style={{
                      display: 'flex',
                      alignItems: 'flex-start',
                      gap: '.6rem',
                      cursor: 'pointer',
                      textTransform: 'none',
                      letterSpacing: 0,
                    }}
                  >
                    <input
                      type="checkbox"
                      id="cf_consent"
                      style={{ marginTop: 3, accentColor: '#22c55e', flexShrink: 0 }}
                      required
                    />
                    <span
                      style={{
                        fontSize: '.78rem',
                        color: 'var(--muted)',
                        lineHeight: 1.6,
                        fontFamily: "'Inter',sans-serif",
                      }}
                    >
                      I consent to DexCentral storing my personal information and sharing it with approved shipping companies for employment placement, as described in the{' '}
                      <a href="/privacy" target="_blank" rel="noopener noreferrer" style={{ color: 'var(--blue2)', textDecoration: 'underline' }}>Privacy Policy</a>
                      . All information provided is accurate and true.
                    </span>
                  </label>
                </div>
                <button
                  type="submit"
                  className="cm-submit"
                  id="crewSubmitBtn"
                  style={{ width: '100%', justifyContent: 'center', padding: 14, fontSize: '.95rem' }}
                >
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                  Submit to Manning Pool
                </button>
              </div>
            </form>
          </div>

          {/* Manning Pool Success Screen */}
          <div className="mp-success" id="mpSuccess">
            <div className="mp-pool-icon"><AppIcon name="waves" size={64} /></div>
            <div className="mp-ref" id="mpRef">POOL-REF: DC-2026-000000</div>
            <div className="mp-status-badge"><span className="mp-status-dot"></span>Added to Manning Pool</div>
            <div className="mp-title">Welcome to<br />DexCentral Manning Pool</div>
            <p className="mp-msg">
              Your profile has been submitted. Our crewing team will review your application and contact you within{' '}
              <strong style={{ color: '#22c55e' }}>48 hours</strong> if your profile matches an open position.
            </p>
            <div className="mp-profile-card" id="mpProfileCard">
              <div className="mp-card-header">
                <div className="mp-avatar"><AppIcon name="user" size={24} /></div>
                <div>
                  <div className="mp-card-name" id="mpName">—</div>
                  <div className="mp-card-rank" id="mpRank">—</div>
                </div>
              </div>
              <div className="mp-card-fields">
                <div className="mp-field"><div className="mp-field-lbl">Nationality</div><div className="mp-field-val" id="mpNat">—</div></div>
                <div className="mp-field"><div className="mp-field-lbl">Experience</div><div className="mp-field-val" id="mpExp">—</div></div>
                <div className="mp-field"><div className="mp-field-lbl">Email</div><div className="mp-field-val" id="mpEmail">—</div></div>
                <div className="mp-field"><div className="mp-field-lbl">Availability</div><div className="mp-field-val" id="mpAvail">—</div></div>
              </div>
            </div>
            <button
              onClick={() => window.closeCrewModal && window.closeCrewModal()}
              style={{
                background: 'rgba(255,255,255,.08)',
                border: '1px solid rgba(255,255,255,.15)',
                color: 'var(--text)',
                padding: '10px 28px',
                borderRadius: 8,
                cursor: 'pointer',
                fontFamily: "'Inter',sans-serif",
                fontSize: '.88rem',
                fontWeight: 600,
              }}
            >
              Close &amp; Return to Site
            </button>
          </div>
        </div>
      </div>

      {/* ══ HERO ══ */}
      <section className="hero" id="home">
        <div className="site-container hero-inner">
          <div className="hero-left">
            <h1 className="hero-h1">
              Run Your Entire <span className="hero-accent">Maritime</span> Operation in One Place.
            </h1>
            <p className="hero-p">
              DexCentral brings crewing, vessels, operations, finance, QHSE, warehouse, and purchasing together in a single, role-aware platform. Seven tools, one clean system — built for ship managers, not generic enterprise software.
            </p>
            <div className="hero-btns">
              <a href="#modules" className="btn-primary btn-hero-platform">
                See the Platform
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="dash-frame">
              <div className="dash-bar">
                <span className="dash-label">Fleet Operations Center</span>
                <span className="demo-tag">{DEMO_TAG}</span>
              </div>
              <div className="dash-body">
                <div className="dash-chart">
                  <div className="dash-chart-l">Fleet OPEX — Last 8 Months (USD)</div>
                  <div className="bars">
                    {[42, 58, 51, 72, 65, 88, 76, 94].map((h, i) => (
                      <div className="bar" key={i} style={{ height: `${Math.round(h * 1.6)}px` }}></div>
                    ))}
                  </div>
                </div>
                <div className="dash-list">
                  <div className="dash-list-l">Live Fleet Status</div>
                  <div className="drow"><span className="dn">dexcentral-lion</span><span className="dt dt-g">At Sea</span></div>
                  <div className="drow"><span className="dn">dexcentral-eagle</span><span className="dt dt-a">Dry Dock</span></div>
                  <div className="drow"><span className="dn">dexcentral-whale</span><span className="dt dt-b">Loading</span></div>
                  <div className="drow"><span className="dn">dexcentral-falcon</span><span className="dt dt-g">At Sea</span></div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TRUST STRIP ══ */}
      <div className="ticker">
        <div className="site-container ticker-track">
          <span className="ticker-item"><strong>37</strong> portals</span>
          <span className="ticker-item"><strong>7</strong> core modules</span>
          <span className="ticker-item"><strong>3</strong> partner portals</span>
          <span className="ticker-item">Integrated mail system</span>
          <span className="ticker-item">B2B travel integration</span>
          <span className="ticker-item">Target go-live: 4–6 weeks</span>
        </div>
      </div>

      {/* ══ MODULES INTRO ══ */}
      <div className="modules-intro" id="modules">
        <div className="site-container">
          <div className="modules-intro-header">
            <div className="modules-intro-copy">
              <div className="eyebrow">The Platform</div>
              <h2 className="display">Seven Modules.<br />One Connected Truth.</h2>
              <p className="section-sub">
                Every team gets a purpose-built workspace, and everything they do flows across the platform in real time. No silos, no duplicate entry, no broken handoffs — just one system that moves with your fleet.
              </p>
              <p className="section-sub" style={{ marginTop: '1rem' }}>
                Seven modules, and 37 portals. Every person in the chain gets a workspace built for their job — from the Master and Chief Engineer down to the AB on deck, across every shore department, and out to the manning agents, vendors and port agents who were never in the system at all.
              </p>
            </div>
            <div className="platform-stats">
              {PLATFORM_STATS.map((s) => (
                <div className="platform-stat" key={s.lbl}>
                  <div className="platform-stat-val">{s.val}</div>
                  <div className="platform-stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="modules-intro-pills">
            {PLATFORM_MODULES.map((m) => (
              <a key={m.id} href={`#${m.id}`} className="mod-pill">
                <span className="mod-pill-num">{m.num}</span>
                <span className="mod-pill-ico"><AppIcon name={m.icon} size={22} /></span>
                <span className="mod-pill-label">{m.label}</span>
              </a>
            ))}
          </div>
        </div>
      </div>

      <Chapters />
      <RoleImpactMatrix />

      <PortalsSection />

      <RbacSection />

      <IntegrationsSection />

      <ProcessSection />

      <DesignPartnerSection />

      <ContactSection />

      <ProductPreviewModal />
      <LandingFooter />
    </div>
  )
}

/* ───────────────────────────── CHAPTERS ───────────────────────────── */
function Chapters() {
  const chapters = [
    {
      id: 'ch-hr',
      num: '01',
      tag: 'HR & Crewing Management Software',
      title: <>Manage Every Seafarer<br />from <em>Hire to Repatriation.</em></>,
      body:
        'The complete maritime crew management lifecycle — candidate sourcing, STCW and MLC 2006 verification, contract generation, onboard sign-on/sign-off, real-time certificate compliance tracking, multi-currency payroll, allotment management, P&I medical records, and repatriation — all inside one audit-ready system that satisfies flag state, class society, and P&I Club requirements in a single structured record.',
      feats: [
        ['Crew Planning & Rotation Scheduling', "Build rotation plans months in advance. Auto-calculate relief dates based on contract duration, flag-state rest hour limits, and the vessel's operational calendar. Relief alerts fire 60 days before every contract expiry."],
        ['STCW & Certificate Compliance Matrix', 'Track every certificate, endorsement, medical, ENG1/ML5, and flag endorsement per rank and vessel type. Automated alerts at 90, 60, and 30 days before expiry ensure no seafarer boards with an invalid document.'],
        ['Multi-Currency Payroll & Allotment Management', 'Process wages in USD, EUR, PHP, INR, or any currency with live exchange rate feeds. Configure allotments to multiple family accounts and generate MLC-compliant wage account statements on demand.'],
        ['MLC 2006 Compliance Dashboard', 'Monitor rest hours, wage payment timelines, repatriation entitlements, and onboard welfare provisions across the entire fleet. One fleet-wide view of every obligation.'],
        ['Manning Agent Portal Integration', 'Your approved agents get a dedicated external workspace to submit candidates, upload documents, coordinate reliefs, and track deployment — so candidate documents, relief coordination and status updates move through the portal instead of the crewing inbox.'],
      ],
      screen: {
        icon: 'user-cog',
        title: 'Crew Management — dexcentral-lion',
        badge: '18/20 Complement',
        rows: [
          ['g', 'Capt. A. Sharma — Master', 'g', 'On Board'],
          ['b', 'Ch. Eng. R. Patel — Chief Engineer', 'b', 'On Board'],
          ['a', 'A/B J. Santos — Able Seaman', 'a', 'Relief Due 12d'],
          ['g', '2/O K. Nakamura — 2nd Officer', 'g', 'On Board'],
          ['a', 'Elec. M. Fernandez — Electrician', 'a', 'Cert Expiring 28d'],
          ['g', 'Bosun T. Ibarra — Bosun', 'g', 'On Board'],
          ['g', 'C/O L. Andersson — Chief Officer', 'g', 'On Board'],
          ['b', '3/E P. Okonkwo — 3rd Engineer', 'b', 'On Board'],
          ['g', 'Cook M. Reyes — Chief Cook', 'g', 'On Board'],
          ['a', 'O/S D. Kim — Ordinary Seaman', 'a', 'On Leave'],
          ['g', '1/O S. Berg — 1st Officer', 'g', 'On Board'],
          ['b', '2/E A. Kowalski — 2nd Engineer', 'b', 'On Board'],
          ['g', 'A/B R. Silva — Able Seaman', 'g', 'On Board'],
          ['a', 'Wiper J. Cruz — Wiper', 'a', 'Relief Due 45d'],
        ],
      },
    },
    {
      id: 'ch-vessel',
      num: '02',
      tag: 'Vessel Management Portal',
      title: <>Complete Fleet Oversight.<br /><em>Every Ship. Every Day.</em></>,
      body:
        'A cloud-based ship management system giving fleet managers, superintendents, and technical managers a single authoritative view of the entire fleet. Fleet registry, PMS job cards, dry-dock planning, bunker management, CII emissions tracking, and the full vessel document library — live, searchable, and linked to technical budgets, procurement, and crew data in real time.',
      feats: [
        ['Fleet Registry & Vessel Particulars', 'IMO number, flag state, class society, GRT/NRT, cargo capacity, engine specs, and all statutory certificates with automatic renewal reminders linked to the purchasing module for pre-planned spares orders.'],
        ['Planned Maintenance System (PMS)', 'Component-level maintenance plans with running-hour or calendar-based triggers. Assign job cards to onboard engineers and track completion status from shore in real time. Non-compliance escalates automatically to superintendents.'],
        ['Dry-Dock & Special Survey Planning', 'Full dry-dock repair lists, class society survey item tracking, contractor work order management, and progress monitoring against baseline schedule and budget throughout the docking period.'],
        ['Bunker Management & CII Performance', 'Record bunker liftings and ROB by fuel type. Auto-calculate EEOI, CII operational scores, EU ETS reportable emissions, and FuelEU Maritime obligations per vessel and voyage.'],
        ['Document Library with Version Control', 'SMS manuals, class certificates, flag state documents, drawings, and circulars stored with full revision history, read-receipt tracking, and controlled distribution to onboard masters.'],
      ],
      screen: {
        icon: 'ship',
        title: 'Fleet Overview',
        badge: '0 Vessels Active',
        rows: [
          ['g', 'dexcentral-lion — Container', 'g', 'At Sea'],
          ['g', 'dexcentral-whale — Bulk Carrier', 'b', 'In Port'],
          ['a', 'dexcentral-eagle — Tanker', 'a', 'Dry Dock D+0'],
          ['b', 'dexcentral-falcon — RORO', 'b', 'Loading'],
          ['g', 'dexcentral-tiger — Gas Carrier', 'g', 'At Sea'],
        ],
      },
    },
    {
      id: 'ch-ops',
      num: '03',
      tag: 'Operations & Technical Management',
      title: <>From Port Order<br />to <em>Final Voyage Report.</em></>,
      body:
        'Operations controllers and technical managers share one vessel timeline — eliminating the miscommunication that causes costly delays. Voyage nominations, port call coordination, laytime calculations, defect escalations, spare parts requisitions, and technical budgets are managed in one system. The Port Agent Portal connects every port worldwide into this single operational thread.',
      feats: [
        ['Voyage Planning & Live Tracking', 'Create voyage orders from fixture recap, monitor vessel position and ETAs, and issue pre-arrival instructions directly to the Port Agent Portal for each port of call — all from one screen.'],
        ['Charter Party Compliance & Laytime', 'Input C/P terms once; the system calculates laytime, demurrage/despatch, NOR tendering compliance, and cargo documentation deadlines automatically for every voyage.'],
        ['Technical Budget Management', 'Build vessel-level annual OPEX budgets with line-item granularity. Real-time actuals from approved POs, invoices, and port DAs feed the budget tracker — budget consumption updates as POs are approved and invoices posted.'],
        ['Defect Reporting & Root Cause Analysis', 'Masters and engineers submit defect reports with photos and severity classification. Shore teams respond, assign contractors, track close-out — full TMSA-compliant audit trail per defect.'],
        ['Fuel & Emissions Performance', 'Daily fuel consumption reports, charter party warranty comparisons, CII rating per voyage, and auto-generated IMO DCS and EU MRV submissions.'],
      ],
      screen: {
        icon: 'map-pin',
        title: 'Live Voyage Tracker',
        badge: '0 Active Voyages',
        rows: [
          ['g', 'VOY-001 Rotterdam → Singapore', 'b', 'Day 0/0'],
          ['b', 'VOY-003 Houston → Cape Town', 'g', 'Departed'],
          ['a', 'VOY-007 Shanghai → Hamburg', 'a', 'Port Delay'],
          ['g', 'VOY-009 Tokyo → Sydney', 'g', 'On Schedule'],
          ['b', 'VOY-012 Lagos → Antwerp', 'b', 'Anchorage'],
        ],
      },
    },
    {
      id: 'ch-finance',
      num: '04',
      tag: 'Ship Management Finance Software',
      title: <>Ship Finance Built for<br /><em>the Complexity of the Sea.</em></>,
      body:
        'Standard accounting software breaks under the weight of multi-owner, multi-vessel, multi-currency ship management finance. DexCentral handles disbursement account management, vessel-level P&L per owner, multi-currency AP/AR, crew payroll integration, port cost allocation, and auditor-ready financial statements — in a closed-loop system where every dollar traces back to its source document.',
      feats: [
        ['Multi-Currency AP & AR', 'Process vendor invoices, crew wages, port disbursements, and owner receipts in any currency. Live exchange rate feeds ensure accurate USD-equivalent reporting at every moment of the period.'],
        ['Vessel-Level P&L & Owner Reporting', 'Monthly and annual P&L per vessel, per owner, and per fleet segment. Owners receive branded digital reports with drill-down to individual transaction level.'],
        ['Port Disbursement Account (DA) Management', 'Receive, review, and approve port agent DAs with supporting invoices attached. Compare actuals vs estimates, flag variances, and push approved amounts to AP — full documentation stored per port call.'],
        ['Technical & Operational Budget Control', 'Annual OPEX budgets at vessel and cost-category level. Real-time consumption tracking as POs are approved and invoices posted — budget consumption updates live for fleet managers or owners.'],
        ['Audit Trail & Compliance Reporting', 'Every financial entry is time-stamped, user-attributed, and immutable. Generate GAAP-compliant trial balances, aged debtor/creditor reports, and tax summaries for external auditors.'],
      ],
      screen: {
        icon: 'wallet',
        title: 'Financial Dashboard',
        badge: 'Demo fleet',
        finRows: [
          ['Total Fleet OPEX (MTD)', '$0', '#fff'],
          ['Outstanding Payables', '$0', '#f59e0b'],
          ['DA Accounts Pending', '18 accounts', 'var(--blue-text)'],
          ['Budget Variance (YTD)', '0%', 'var(--green-text)'],
          ['Owner Reports Due', '6 this month', 'var(--blue-text)'],
        ],
      },
    },
    {
      id: 'ch-qhse',
      num: '05',
      tag: 'Maritime QHSE Management Software',
      title: <>Every Finding.<br /><em>Tracked to Closure.</em></>,
      body:
        "DexCentral's QHSE portal replaces paper ISM systems, scattered audit spreadsheets, and emailed near-miss reports with a structured digital platform that tracks every safety obligation. ISM audits, MLC inspections, PSC findings, MARPOL records, CII scoring, EU ETS submissions, drill management, and safety KPI dashboards — all in one system. Every inspection, finding and corrective action is logged against the vessel, the MoU and the PSCO code — so a deficiency closed on one ship is visible across the fleet.",
      feats: [
        ['Incident, Near-Miss & Hazard Reporting', 'Crew submit reports digitally with photographs. Shore safety teams assign root causes, responsible parties, and corrective actions. LTI events automatically escalate to DPA and senior management per ISM Code requirements.'],
        ['ISM, ISO 9001 & MLC Audit Management', 'Schedule audits, assign lead auditors, generate checklists from your SMS, record findings, raise non-conformities, and track close-out evidence — full documentary trail per finding, per vessel, per audit cycle.'],
        ['Port State Control (PSC) Records', 'Log every inspection by MoU, flag, port, and PSCO code. Track deficiency rectification to closure. Monitor fleet KPIs — detention rate, deficiency frequency, and inspection score trends across the fleet.'],
        ['Environmental Compliance — MARPOL, CII & EU ETS', 'Maintain ORB, GRB, and Garbage Records digitally. Calculate CII operational scores per voyage. Generate EU ETS verified emissions reports and FuelEU Maritime compliance documents automatically.'],
        ['Safety KPI & Leading Indicator Dashboards', 'Track LTI frequency rate, near-miss reporting rate, audit finding close-out rate, and drill completion rates per vessel. Benchmark against OCIMF TMSA KPI standards in real time.'],
      ],
      screen: {
        icon: 'shield',
        title: 'QHSE Fleet Overview',
        badge: 'Demo fleet',
        finRows: [
          ['Open Near-Miss Reports', '0', '#22c55e'],
          ['Audit Findings Open', '0', '#f59e0b'],
          ['PSC Inspections (YTD)', '0', 'var(--blue2)'],
          ['Fleet CII Rating (Avg)', '0', '#22c55e'],
          ['Drill Completion Rate', '0%', '#22c55e'],
        ],
      },
    },
    {
      id: 'ch-wh',
      num: '06',
      tag: 'Marine Inventory & Warehouse Management',
      title: <>Ship Stores &amp; Spare Parts.<br /><em>Tracked to the Last Bolt.</em></>,
      body:
        'DexCentral solves the persistent operational headache of maritime inventory management: knowing exactly what you have, where it is, and when to reorder — across dozens of vessels and multiple shore warehouses simultaneously. Vessel officers submit requisitions digitally. Shore warehouses pick, pack, and dispatch against those requisitions. Hazardous materials are IMDG-classified. Every stock movement traces to its originating PO for cost allocation and insurance purposes.',
      feats: [
        ['Multi-Location Bin-Level Inventory', 'Real-time stock levels across shore warehouses in Singapore, Dubai, Rotterdam, or any hub. Bin-level location tracking means staff locate any item in seconds during time-sensitive vessel departures.'],
        ['Vessel Requisition & Onboard Stock Management', 'Masters and engineers submit stores requisitions electronically. Onboard ROB updates automatically after each dispatch — shore teams see an accurate inventory picture without waiting for vessel reports.'],
        ['Automated Reorder Points & Min-Stock Alerts', 'Set thresholds for critical spares, safety equipment, and consumables. DexCentral auto-generates a purchase requisition when stock falls below the reorder point.'],
        ['IMDG Hazmat Classification & Dangerous Goods Compliance', 'All hazardous materials catalogued with UN numbers, IMDG class, packing group, and handling instructions. Dangerous goods declarations for vessel loading generated automatically.'],
        ['Full Cost Audit Trail to PO Level', 'Every stock movement links to the original PO and vendor invoice. Finance teams allocate inventory costs to specific vessels, voyages, or maintenance jobs with a single click.'],
      ],
      screen: {
        icon: 'package',
        title: 'Inventory — Singapore Hub',
        badge: 'Demo fleet',
        finRows: [
          ['Engine Spare Parts', '1,248 SKUs', '#fff'],
          ['Safety Equipment', '342 SKUs', '#fff'],
          ['Low Stock Alerts', '14 items', '#f59e0b'],
          ['Pending Dispatches', '7 vessels', 'var(--blue-text)'],
          ['Open Requisitions', '23 pending', 'var(--green-text)'],
        ],
      },
    },
    {
      id: 'ch-pur',
      num: '07',
      tag: 'Marine Procurement & Purchasing Software',
      title: <>End-to-End Procurement.<br /><em>From Requisition to Payment.</em></>,
      body:
        'DexCentral transforms marine procurement from a chaotic mix of emails and spreadsheets into a fully auditable digital workflow. Vessel officers raise requisitions online. Buyers send RFQs to pre-approved vendors and compare quotes side by side. POs route through configurable multi-level approval workflows. Three-way matching handles goods receipts and vendor invoices automatically — and approved invoices post directly to Finance. Complete procure-to-pay in one structured workflow.',
      feats: [
        ['Digital Req → RFQ → PO → GRN → Invoice Workflow', 'Every procurement step is structured, date-stamped, and role-attributed. Vessel officers track requisition status in real time — no more calls to shore asking "where is my order?"'],
        ['Approved Vendor Registry & Performance Scoring', 'Centralised vendor database with approval status, trade categories, delivery performance scores, and quality ratings. Non-approved vendors are automatically blocked from PO creation.'],
        ['Value-Based Multi-Level Approval Matrix', 'Configure thresholds by PO value, cost category, and vessel. A $500 paint order may need only buyer approval; a $50,000 engine spare requires GM sign-off — enforced automatically without IT configuration.'],
        ['Spend Analytics by Vessel, Category & Vendor', 'Analyse spend across every dimension — top vendor per vessel, spend by category, YTD vs budget, seasonal purchase patterns — to identify savings opportunities and consolidate contracts.'],
        ['Three-Way Matching & Finance Integration', 'DexCentral automatically matches PO, GRN, and vendor invoice before Finance posting. Discrepancies flag for buyer resolution before anything reaches Finance.'],
      ],
      screen: {
        icon: 'cart',
        title: 'Active Purchase Orders',
        badge: '0 Open POs',
        rows: [
          ['a', 'PO-2406-0881 — Engine Spares', 'a', 'Awaiting Approval'],
          ['g', 'PO-2406-0879 — Safety Equipment', 'g', 'Approved'],
          ['b', 'PO-2406-0875 — Provisions', 'b', 'Shipped'],
          ['a', 'PO-2406-0870 — Deck Stores', 'a', 'RFQ Open'],
          ['g', 'PO-2406-0865 — Lube Oils', 'g', 'GRN Received'],
        ],
      },
    },
  ]

  return (
    <>
      {chapters.map((ch) => (
        <div className="chapter" data-num={ch.num} id={ch.id} key={ch.id}>
          <div className="site-container chapter-inner">
            <div className="ch-info">
              <div className="ch-meta">
                <div className="ch-tag">{ch.tag}</div>
                <div className="ch-num">CHAPTER {ch.num} / 07</div>
              </div>
              <h3>{ch.title}</h3>
              <p>{ch.body}</p>
              <ul className="feat-list">
                {ch.feats.map(([t, body], i) => (
                  <li key={i}>
                    <span><strong>{t}</strong> — {body}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="ch-screen">
              <div className="scr-hdr">
                <span className="scr-title">
                  <AppIcon name={ch.screen.icon} size={14} />
                  {ch.screen.title}
                </span>
                <span className="scr-badge-wrap">
                  <span className="demo-tag">{DEMO_TAG}</span>
                  <span className="scr-badge">{ch.screen.badge}</span>
                </span>
              </div>
              {ch.screen.rows &&
                ch.screen.rows.map(([, name, tag, tagTxt], i) => (
                  <div className="scr-row" key={i}>
                    <span className="sr-n">{name}</span>
                    <span className={`sr-t t-${tag}`}>{tagTxt}</span>
                  </div>
                ))}
              {ch.screen.finRows &&
                ch.screen.finRows.map(([lbl, val, color], i) => (
                  <div className="scr-row" key={i}>
                    <span className="sr-n" style={{ color: 'var(--muted)' }}>{lbl}</span>
                    <span style={{ color, fontWeight: 800, fontSize: '.8rem' }}>{val}</span>
                  </div>
                ))}

            </div>
          </div>
        </div>
      ))}
    </>
  )
}

/* ───────────────────────────── ROLE IMPACT MATRIX ───────────────────────────── */
function RimCardsCarousel({ deptId, items }) {
  const trackRef = useRef(null)
  const [activeIndex, setActiveIndex] = useState(0)
  const [isMobile, setIsMobile] = useState(false)

  useEffect(() => {
    const media = window.matchMedia('(max-width: 640px)')
    const sync = () => setIsMobile(media.matches)
    sync()
    media.addEventListener('change', sync)
    return () => media.removeEventListener('change', sync)
  }, [])

  useEffect(() => {
    setActiveIndex(0)
    if (trackRef.current) trackRef.current.scrollLeft = 0
  }, [deptId])

  useEffect(() => {
    if (!isMobile || !trackRef.current) return undefined
    const track = trackRef.current
    const onScroll = () => {
      const cards = track.querySelectorAll('.rim-card')
      if (!cards.length) return
      const trackLeft = track.scrollLeft
      let nearest = 0
      let nearestDist = Infinity
      cards.forEach((card, i) => {
        const dist = Math.abs(card.offsetLeft - trackLeft)
        if (dist < nearestDist) {
          nearestDist = dist
          nearest = i
        }
      })
      setActiveIndex(nearest)
    }
    track.addEventListener('scroll', onScroll, { passive: true })
    return () => track.removeEventListener('scroll', onScroll)
  }, [isMobile, items.length])

  const scrollToIndex = (nextIndex) => {
    const track = trackRef.current
    if (!track) return
    const cards = track.querySelectorAll('.rim-card')
    const target = cards[nextIndex]
    if (!target) return
    target.scrollIntoView({ behavior: 'smooth', inline: 'start', block: 'nearest' })
    setActiveIndex(nextIndex)
  }

  const activeRole = items[activeIndex]?.[1] || ''

  return (
    <div className="rim-cards-carousel">
      {isMobile && items.length > 1 && (
        <div className="rim-carousel-toolbar">
          <button
            type="button"
            className="rim-carousel-btn"
            onClick={() => scrollToIndex(Math.max(0, activeIndex - 1))}
            disabled={activeIndex === 0}
            aria-label="Previous role"
          >
            ←
          </button>
          <div className="rim-carousel-meta">
            <span className="rim-carousel-role">{activeRole}</span>
            <span className="rim-carousel-count">
              {activeIndex + 1} / {items.length}
            </span>
            <span className="rim-carousel-hint">Swipe to read each role</span>
          </div>
          <button
            type="button"
            className="rim-carousel-btn"
            onClick={() => scrollToIndex(Math.min(items.length - 1, activeIndex + 1))}
            disabled={activeIndex >= items.length - 1}
            aria-label="Next role"
          >
            →
          </button>
        </div>
      )}
      <div className="rim-cards" id={`cards-${deptId}`} ref={trackRef}>
        {items.map((c, i) => (
          <RoleCard
            key={`${deptId}-${c[1]}-${i}`}
            icon={c[0]}
            role={c[1]}
            tag={c[2]}
            pain={c[3]}
            gain={c[4]}
          />
        ))}
      </div>
    </div>
  )
}

function RoleCard({ icon, role, tag, pain, gain }) {
  const portal = `${String(role).toUpperCase()} PORTAL — ONE OF 37 PORTALS`
  return (
    <div className="rim-card">
      <div className="rc-head">
        <div className="rc-icon"><AppIcon name={icon} /></div>
        <div>
          <div className="rc-role">{role}</div>
          <div className="rc-dept-tag">{tag}</div>
        </div>
      </div>
      <div className="rc-body">
        <div>
          <div className="rc-section-lbl pain">Without DexCentral</div>
          <div className="rc-items">
            {pain.map((p, i) => <div className="rc-item" key={i}>{p}</div>)}
          </div>
        </div>
        <div>
          <div className="rc-section-lbl gain">With DexCentral</div>
          <div className="rc-items">
            {gain.map((g, i) => <div className="rc-item gain-item" key={i}>{g}</div>)}
          </div>
        </div>
        <div className="rc-metric rc-metric--portal">
          <div className="rc-metric-val">{portal}</div>
        </div>
      </div>
    </div>
  )
}

function RoleImpactMatrix() {
  const depts = [
    { id: 'hr', icon: 'users', label: 'HR & Crewing' },
    { id: 'vessel', icon: 'ship', label: 'Vessel Mgmt' },
    { id: 'ops', icon: 'settings', label: 'Operations' },
    { id: 'finance', icon: 'wallet', label: 'Finance' },
    { id: 'qhse', icon: 'shield', label: 'QHSE' },
    { id: 'warehouse', icon: 'package', label: 'Warehouse' },
    { id: 'purchasing', icon: 'cart', label: 'Purchasing' },
  ]

  const deptHeads = {
    hr: ['users', 'HR & Crewing Department', 'Coordinating reliefs, STCW checks, payroll & agent networks.'],
    vessel: ['ship', 'Vessel Side', 'Every rank on board, from Master to Chief Cook.'],
    ops: ['settings', 'Operations & Technical', 'Seven shore portals covering voyage, technical and marine.'],
    finance: ['wallet', 'Finance Department', 'Handling multi-currency payroll, allotments & disbursements.'],
    qhse: ['shield', 'QHSE Department', 'ISM compliance, incident reports & environmental metrics.'],
    warehouse: ['package', 'Warehouse Department', 'Real-time bin-level stock, dispatches & minimum limits.'],
    purchasing: ['cart', 'Purchasing Department', 'Complete procure-to-pay cycles, approvals & RFQ grids.'],
  }

  const cards = {
    hr: [
      ['briefcase', 'MD Director', 'Executive · Fleet-Wide Oversight',
        ['Month-end fleet reports compiled by hand across departments', 'Reviews escalations via email chains with no approval audit trail', 'No single view of compliance, OPEX, and crew status simultaneously'],
        ['Live executive dashboard — fleet-wide vessel status, OPEX vs budget, crew complement and CII in one view', 'One-click board reports auto-generated from live data', 'Insights surface risks before they become incidents']],
      ['ship', 'Fleet Director', 'Fleet Operations · Performance',
        ['Fleet status collated from email threads and phone calls', 'CII and emissions data computed manually from vessel noon reports', 'No predictive view of maintenance or crew cost overruns'],
        ['Live vessel map with real-time positions, status, and performance scores', 'Automated CII calculation per vessel, EU ETS reports auto-filed', 'Predictive OPEX forecasting per vessel segment']],
      ['building', 'HR Director', 'HR Strategy · Workforce Analytics',
        ['Monthly headcount and retention reports take days to compile from spreadsheets', 'STCW compliance checked manually, seafarer by seafarer, across the whole pool', 'No visibility into subordinate team workloads or approval backlogs'],
        ['Live crew analytics: headcount trends, turnover by reason, nationality breakdown', 'Automated STCW compliance matrix — flags non-compliance instantly', 'Staff workload dashboard — see every team member\'s open task queue']],
      ['users', 'Crewing Manager', 'Crewing Operations · Team Management',
        ['Pending approvals scattered across email with no priority order', 'Crew rotation planned manually on spreadsheets — errors cause last-minute scrambles', 'No real-time view of which officer has capacity or is overloaded'],
        ['Priority-ranked approval queue with one-click approval flows', 'Visual Gantt rotation planner — vessel-wise, rank-wise, with conflict detection', 'Staff workload distribution dashboard — real-time task counts per officer']],
      ['anchor', 'Crewing Superintendent', 'Vessel Crew · Flag State Oversight',
        ['Coordinates vessel crew changes via WhatsApp — no documented audit trail', 'Certificate expiry tracked by hand across every assigned vessel', 'Relief planning done reactively — missed reliefs discovered too late'],
        ['Vessel-linked crew profiles with automated certificate expiry alerts at 90/60/30 days', 'Proactive relief calendar — structured ahead of each relief', 'All communications through the platform — full audit trail per vessel']],
      ['medal', 'Senior Crewing Officer', 'Senior Crew Ops · STCW Compliance',
        ['Sign-on/sign-off paperwork processed manually', 'Chases flag endorsements and medicals from agents via email and phone', 'STCW compliance verified by manually checking each document'],
        ['Digital sign-on/off workflows — fully documented', 'Manning agent portal: agents submit all documents digitally', 'Auto-STCW compliance check runs on every crew change confirmation']],
      ['user-cog', 'Crewing Officer', 'Day-to-Day Crew Management',
        ['A crewing inbox that fills faster than it empties', 'Seafarer files tracked across Excel — error-prone and slow', 'Travel bookings coordinated via separate travel agency by phone and email'],
        ['Manning agent portal: documents submitted digitally, tracked live', 'Searchable crew database with STCW matrix, payroll, and travel — one screen', 'B2B travel integration: flights and hotels booked from inside the crewing module']],
      ['clipboard', 'Crewing Coordinator', 'Documentation · Admin · Logistics',
        ['Manually processes joining/leaving documentation — physical paper records filed', 'Coordinates pre-employment medicals by phone — appointment tracking in a notebook', 'Certificate data entered manually from scanned images'],
        ['Digital joining/leaving workflows — all records stored, searchable, audit-ready', 'Medical tracking with automated appointment reminders to seafarers', 'Certificate data extracted from uploaded scans into the crew profile']],
    ],
    vessel: [
      ['anchor', 'Master', 'Overall Command · SMS · Port Clearance',
        ['Crew lists, port documents and noon reports signed off across separate systems and email', 'Standing orders, night orders and master\'s reviews kept in paper files the office never sees', 'Approves requisitions and defects without the budget or maintenance history behind them'],
        ['One command view — crew complement, certificate status, open defects, PMS due, port call state', 'Approvals carry their context: the requisition shows budget, the defect shows component history', 'Everything signed on board reaches the office the same second, with a full audit trail', 'Launches the PMS panel from inside his own portal']],
      ['compass', 'Chief Officer', 'Cargo · Stability · Deck Maintenance',
        ['Cargo plans, stability and ballast records kept apart from the maintenance system', 'Deck work assigned verbally — no record of what was done or by whom', 'Deck LSA and FFE inspections logged on paper and filed in the ship\'s office'],
        ['Deck job orders raised, assigned to the Bosun and closed out with evidence on one screen', 'Cargo, ballast and tank cleaning records linked to the voyage they belong to', 'Launches PMS from inside his portal — deck machinery history without switching systems']],
      ['wrench', 'Chief Engineer', 'Machinery · PMS · Bunkers · Spares',
        ['Defect reports emailed ashore with no way to know if they were read or actioned', 'Running hours written in the engine log, then re-typed into the PMS separately', 'Spares requisitions raised blind — no view of what is already on board or in transit'],
        ['Raises a defect with running hours and photographs; the superintendent sees it and its history immediately', 'PMS launches from inside the portal, component history and job cards attached', 'Requisitions show current ROB and open orders before he raises a new one']],
      ['settings', 'Second Engineer', 'Main Engine · Work Orders · Engine Team',
        ['Job cards printed, worked, signed and filed — close-out evidence rarely reaches shore', 'Maintenance assigned to the engine team verbally at the morning meeting', 'Readings written in the log and entered into the system days later'],
        ['Work orders assigned to 3/E, Oiler and Wiper with completion tracked per person', 'Readings entered once — running hours, temperatures, pressures — and PMS triggers update from them', 'Launches PMS from his own portal; overdue jobs visible without asking the Chief Engineer']],
      ['map', '2nd Officer', 'Navigation · Passage Planning · GMDSS',
        ['Passage plans built separately from the voyage the office is tracking', 'Chart and publication corrections logged in a paper record', 'GMDSS and equipment tests recorded on forms nobody ashore sees until an audit'],
        ['Passage plan sits against the same voyage record Operations is watching ashore', 'Navigation equipment checks and chart corrections logged with dates and evidence', 'Launches PMS for bridge and navigation equipment from his own portal']],
      ['cog', '3rd Engineer', 'Auxiliary Machinery · Generators · Purifiers',
        ['Auxiliary engine and purifier maintenance tracked apart from the main PMS', 'Generator and boiler running hours recorded by hand each watch', 'Completed jobs reported verbally to the 2/E with no record'],
        ['Job cards for auxiliaries, boiler, purifiers and compressors assigned directly to him', 'Records running hours and readings against the component, not on a sheet', 'Launches PMS from his own portal — sees what is due before it becomes overdue']],
      ['shield', '3rd Officer', 'Safety Officer · LSA / FFE · Drills',
        ['Drill records, muster lists and LSA/FFE inspections kept in separate paper files', 'Safety equipment certificate expiry tracked by hand against a wall chart', 'PSC preparation means assembling records from three places under time pressure'],
        ['Drills scheduled, recorded and evidenced — visible to the DPA ashore as they happen', 'LSA and FFE inspection schedules run on the same PMS engine as machinery', 'Launches PMS for safety equipment from his portal; expiry alerts fire before the survey']],
      ['zap', 'ETO', 'Electrical · Automation · Nav Electronics',
        ['Insulation resistance and megger readings recorded in a personal notebook', 'Automation and alarm faults reported by email with no defect history', 'On many vessels electrical maintenance is not in the ship\'s PMS at all'],
        ['Electrical components sit in the same PMS as machinery, with readings recorded against each', 'Raises automation and alarm defects with the same trail as any other defect', 'Launches PMS from his own portal — insulation resistance trends visible over time']],
      ['users', 'Bosun', 'Deck Crew · Maintenance Execution · Stores',
        ['Receives the day\'s work verbally from the Chief Officer with no record of what was completed', 'Deck stores and consumables tracked on a clipboard', 'Work done by the deck crew never appears in the maintenance record'],
        ['Sees his assigned deck jobs for the day on his own portal and closes them out with photographs', 'Deck stores consumption recorded against the requisition it came from', 'Launches PMS for deck machinery — winches, cranes, hatch covers — from his portal']],
      ['droplet', 'Oiler / Wiper', 'Engine Room Rounds · Readings · Assisted Maintenance',
        ['Engine room rounds and readings written on a sheet and re-typed by someone else later', 'Assigned work passed on verbally with no record of who did what', 'Rest hours completed on a monthly form, often from memory'],
        ['Records rounds and readings directly — no re-typing, no lost sheets', 'Sees his assigned jobs and marks them complete on his own portal', 'Launches PMS for the equipment he is working on, so he sees the job card and not just the instruction']],
      ['user', 'AB / OS', 'Watchkeeping · Mooring · Deck Tasks',
        ['Ratings have no access to any ship system — everything comes through the Bosun verbally', 'Rest hours filled in at month end, often reconstructed', 'Certificates, contract and payslips only visible by asking the Master'],
        ['A real portal, not a form — assigned tasks, rest hours, certificates, contract, payslips', 'Records rest hours as they happen, so the MLC record reflects what actually occurred', 'No PMS access — deck ratings work to job cards issued by the Bosun']],
      ['utensils', 'Chief Cook', 'Provisions · Victualling · MLC Food Safety',
        ['Provisions ordered by email to the agent with no running record of what is aboard', 'Victualling budget tracked by the Master on a spreadsheet', 'Food safety and hygiene records kept on paper for the next MLC inspection'],
        ['Raises provision requisitions against the port call with current stock visible', 'Victualling spend tracked against budget as orders are approved', 'Food safety, temperature and hygiene records logged and available to the DPA and inspectors', 'No PMS access — galley equipment defects raised to the ETO or Chief Engineer']],
      ['calendar', 'PMS Portal', 'Planned Maintenance · Component Library · Job Cards',
        ['PMS is a separate system with its own login, used mainly by the Chief Engineer and 2nd Engineer', 'Ratings and junior officers work from printed job cards with no system access', 'Shore sees compliance status only when someone asks for a report'],
        ['One maintenance record for the whole vessel — machinery, deck, safety and electrical', 'Ten ranks launch it from inside their own portal: Master, C/E, C/O, 2/E, 2/O, 3/E, 3/O, ETO, Bosun, Oiler', 'Overdue and upcoming jobs visible ashore continuously, not on request']],
    ],
    ops: [
      ['briefcase', 'Tech Director', 'Fleet Technical · Budgets · Class Strategy',
        ['Fleet technical status assembled from superintendent reports, each in a different format', 'CAPEX and OPEX tracked in spreadsheets updated after month-end close', 'Dry dock strategy planned without a consolidated view of deferred defects across the fleet'],
        ['Fleet-wide technical view — PMS compliance, open defects, class survey status and budget position per vessel', 'OPEX and CAPEX update as requisitions are approved and invoices posted', 'Deferred defects across every vessel visible when building dry dock scope']],
      ['settings', 'Ops Manager', 'Voyage · Bunkers · Port Calls',
        ['Voyage data re-keyed from noon reports into a separate tracking sheet', 'Bunker planning done apart from the voyage it belongs to', 'Port agents coordinated entirely by email, instructions buried in threads'],
        ['A noon report from the bridge updates voyage, bunker plan and analytics at once', 'Pre-arrival instructions issued to the Port Agent Portal with acknowledgement recorded', 'An ETA deviation reaches Ops, Port Captain and Master at the same moment']],
      ['wrench', 'Tech Superintendent', 'Assigned Vessels · PMS · Defects · Repairs',
        ['Defect reports arrive by email and are tracked in a notebook or an inbox folder', 'PMS compliance checked by asking the Chief Engineer for a report', 'Repair orders and vendor correspondence live outside the maintenance record'],
        ['A defect raised on board appears immediately with its full component history attached', 'PMS status across assigned vessels visible continuously, overdue jobs flagged', 'Repair orders issued to the Vendor Portal and tracked against the defect that caused them']],
      ['anchor', 'Port Captain', 'Cargo Operations · Port Calls · Stowage',
        ['Cargo operations monitored through phone calls to the vessel and the agent', 'Stowage plans and cargo documents circulated as email attachments', 'Laytime and NOR events recorded afterwards from the agent\'s report'],
        ['Live port call state — berth, cargo progress, ullage, documentation — on one screen', 'Cargo and stowage records attached to the voyage, not to an email thread', 'The port agent submits events and documents into the same record the office is watching']],
      ['map-pin', 'Port Engineer', 'Vessel Attendance · Repairs in Port · Riding Squads',
        ['Arrives at the vessel with a job list assembled from emails and phone calls', 'No view of a component\'s maintenance history before opening the job', 'Work completed in port reported back by email, rarely closing the original defect'],
        ['Opens the vessel\'s defect list and PMS history before he boards', 'Closes jobs against the defect record with evidence, on the spot', 'Spares and vendor attendance for that port call visible against the same job']],
      ['clipboard', 'Assist Technical Manager', 'Technical Support · Documentation · Follow-Up',
        ['Chases superintendents for status updates to compile the weekly technical report', 'Certificate and survey due dates tracked on a separate spreadsheet', 'Documents distributed to vessels by email with no read confirmation'],
        ['Technical reports generate from live data instead of being assembled by hand', 'Class and statutory survey windows tracked with alerts, per vessel', 'Controlled document distribution with read receipts recorded per vessel']],
      ['ship', 'Marine Superintendent', 'Nautical · Vetting · Incident Investigation',
        ['Navigation audit findings filed separately from the vessel record', 'SIRE, TMSA and vetting preparation assembled from several systems under deadline', 'Incident investigations tracked apart from the defects and NCRs they relate to'],
        ['Navigation audits, findings and close-out evidence held against the vessel', 'Vetting and inspection readiness assembled from live certificate, NCR and PMS data', 'Investigations linked to the defect, NCR or near-miss that triggered them']],
    ],
    finance: [
      ['wallet', 'Finance Director', 'Fleet P&L · Owner Reporting · Strategy',
        ['Vessel-level P&L requires manual consolidation from 5 separate data sources monthly', 'Owner reports take 3 staff members 2 days to compile and format per owner', 'Budget variances discovered only after month-end close — too late to act'],
        ['Live vessel-level P&L per owner — freight, OPEX, DA, payroll, and crew costs consolidated automatically', 'Owner reports auto-generated with branded formatting — one click, distributed via Owner Portal', 'Real-time budget consumption — alerts when any vessel exceeds threshold']],
      ['chart', 'Accounts Payable Manager', 'Vendor Invoices · DA Payments · AP',
        ['Vendor invoices arrive by email — manually matched to POs in Excel before payment', 'Duplicate payments happen because no system enforces three-way matching', 'DA final accounts take 5-7 days to approve and post — agents follow up constantly'],
        ['Automated three-way matching: PO vs GRN vs invoice — discrepancies flagged before payment', 'Zero duplicate payments — system blocks posting without matched PO reference', 'DA digital submission via Port Agent Portal — review and approval same day']],
      ['anchor', 'DA Officer', 'Port Disbursement Accounts',
        ['Receives DA estimates and finals by email — matched manually to port call records', 'DA disputes with agents take weeks because documentation is scattered across emails', '50+ open DAs tracked in a spreadsheet — easy to lose track of outstanding items'],
        ['All DAs submitted digitally via Port Agent Portal — linked to voyage, vessel, and port call record', 'Estimated vs actual DA comparison built in — variances flagged for review automatically', 'DA status dashboard — open, under review, approved, paid — one screen, zero lost items']],
      ['credit-card', 'Payroll Manager', 'Crew Wages · Allotments · MLC',
        ['Payroll calculated manually from sign-on/off records and CBA rates in spreadsheets', 'Allotment payments processed individually by bank transfer — one by one for 500+ seafarers', 'MLC wage payment compliance evidenced by paper records — audit preparation takes days'],
        ['Payroll auto-calculated from digital sign-on/off records, CBA terms, and contract data', 'Batch allotment processing with currency conversion — 500 seafarers processed in minutes', 'MLC compliance audit pack generated in one click — all wage records, dates, and amounts']],
      ['clipboard', 'Auditor (Read-Only)', 'Financial Audit · Compliance Review',
        ['Audit evidence requested from multiple departments — weeks of back-and-forth emails', 'No single system of record — auditors receive files from 6 different people in different formats', 'Audit trail gaps discovered only during audit — embarrassing and risky'],
        ['Read-only auditor access — every transaction, approval, and user action is time-stamped and immutable', 'Complete audit trail from PO creation to invoice payment — one continuous log', 'GAAP-compliant financial reports, trial balances, and aged debtors — exportable in any format']],
    ],
    qhse: [
      ['shield', 'DPA', 'ISM Compliance · Safety Management',
        ['ISM non-conformities tracked in spreadsheets — close-out status unknown until next audit', 'Incident reports arrive by email — root cause and corrective action tracking is informal', 'PSC readiness assessed manually — no fleet-wide risk score exists before inspector boards'],
        ['ISM NCR register with responsible party, close-out deadline, and evidence attachment — always current', 'Incident reporting workflow: photos, root cause categories, corrective actions — all tracked to closure', 'PSC risk score per vessel — DPA knows which vessels need attention before the port call']],
      ['search', 'Fleet Safety Officer', 'Near-Miss · Drills · Safety Culture',
        ['Near-miss reports submitted on paper — shore team receives them monthly in a bundle', 'Drill completion tracked via vessel reports emailed monthly — data always 4 weeks old', 'LTIF and safety KPIs calculated manually quarterly — reactive, not proactive'],
        ['Digital near-miss reporting — submitted onboard, visible on shore within minutes', 'Drill scheduler: plans, records, scores, and debrief notes — real-time compliance per vessel', 'Live safety KPI dashboard: LTIF, near-miss rate, drill completion — updated continuously']],
      ['pen', 'QHSE Manager', 'Audit Scheduling · Findings · ISO',
        ['ISM, ISO 9001, and MLC audit schedules managed in a shared calendar — no structured follow-up', 'Audit findings emailed to responsible parties — response and close-out tracking is informal', 'Preparing for certification renewal requires 2 weeks of document gathering'],
        ['Audit planner with ISM, ISO, and MLC checklists — findings raised digitally with deadline and responsible party', 'Finding close-out tracked automatically — escalated if overdue, evidence attached per finding', 'Certification renewal pack generated in one click — all evidence compiled from the QHSE module']],
      ['lock', 'PSC Coordinator', 'Port State Control · Deficiency Tracking',
        ['PSC inspection results received by email — manually entered into a spreadsheet after each inspection', 'Deficiency rectification tracked informally — no assurance every item is closed before next port call', 'Fleet PSC performance statistics compiled manually once per quarter'],
        ['Port Agent Portal: PSC reports filed directly — deficiencies automatically entered into the tracker', 'Each deficiency assigned responsible party with close-out deadline — evidence required before marking closed', 'Fleet PSC dashboard: detention rate, deficiency frequency, MoU performance — updated after every inspection']],
      ['leaf', 'Environmental Officer', 'MARPOL · CII · EU ETS · FuelEU',
        ['MARPOL Oil Record Book maintained on paper per vessel — shore team has no visibility until vessel calls port', 'CII scores calculated manually from voyage reports — time-consuming and prone to error', 'EU ETS verified emissions reports compiled manually by external consultant — expensive and slow'],
        ['Digital ORB, GRB, and Garbage Record Books — entries made onboard, visible on shore immediately', 'CII score auto-calculated per voyage from fuel consumption and distance data', 'EU ETS and FuelEU Maritime compliance reports auto-generated — no external consultant needed']],
    ],
    warehouse: [
      ['package', 'Warehouse Manager', 'Inventory Control · Multi-Location',
        ['Stock levels across 3 warehouse locations reconciled manually monthly — rarely accurate mid-month', 'Vessel stockout emergencies happen because reorder triggers don\'t exist — last-minute air freight costs', 'IMDG dangerous goods lists updated manually for each vessel departure'],
        ['Real-time bin-level stock across all locations — updated instantly with every goods movement', 'Automated reorder triggers: when stock falls below minimum, purchase requisition raised automatically', 'IMDG classifications stored per item — dangerous goods declarations auto-generated for vessel loading']],
      ['tag', 'Store Keeper', 'Goods Receipt · Dispatch · Inspection',
        ['Goods received against paper delivery notes — PO matching done manually hours later', 'Dispatch confirmations sent by email — vessel ROB not updated until next monthly report', 'Quality discrepancies reported via WhatsApp — no formal rejection process linked to purchasing'],
        ['Digital GRN against PO — quantity, quality, and condition recorded, discrepancies flagged to purchasing instantly', 'Dispatch confirmation updates vessel ROB automatically — shore team sees current stock without waiting for reports', 'Rejection workflows linked directly to vendor records — poor quality logged against vendor performance score']],
      ['refresh', 'Inventory Controller', 'Reorder Management · Stock Analytics',
        ['Minimum stock levels set once per year — never reviewed or adjusted for seasonality', 'Slow-moving and dead stock identified only during annual physical stocktake', 'Inventory cost allocation to vessels done manually at month-end from delivery records'],
        ['Dynamic minimum stock levels — configurable per item with automated reorder generation', 'Slow-moving stock report available anytime — reduce over-stocking before capital is tied up', 'Every stock movement linked to originating PO — vessel cost allocation done automatically in real time']],
      ['truck', 'Dispatch Coordinator', 'Vessel Delivery · Logistics',
        ['Vessel requisitions arrive by email from masters — consolidated manually before warehouse is contacted', 'Dispatch timing coordinated by phone with port agents — no structured delivery confirmation', 'Air freight costs soar when urgent deliveries are needed because planning is reactive'],
        ['Vessel requisitions submitted digitally — automatically routed to warehouse and purchasing based on stock', 'Delivery coordination via Port Agent Portal — dispatch schedule linked to port call dates', 'Proactive dispatch planning: upcoming port calls visible weeks ahead — zero last-minute air freight']],
    ],
    purchasing: [
      ['cart', 'Purchasing Manager', 'Spend Analytics · Vendor Management',
        ['Annual spend analytics done by exporting POs to Excel quarterly — always out of date', 'Vendor performance tracked informally — no data to support contract renegotiation', 'Procurement policy compliance unverifiable — buyers approve their own orders in some cases'],
        ['Live spend analytics: top vendors, spend by category, vessel, and budget line — updated with every PO', 'Vendor performance scores: delivery reliability, quality ratings, price competitiveness — data-backed negotiations', 'Value-based approval matrix enforced by the system — no buyer can approve their own order']],
      ['chart', 'Senior Buyer', 'RFQ Management · Vendor Comparison',
        ['RFQs sent individually by email to each vendor — quote comparison done manually in Excel', 'Vendor responses arrive across different email threads — easy to miss submissions or mix up quotes', 'Purchase history per vendor not accessible when negotiating — buyers negotiate blind'],
        ['RFQ sent to all approved vendors in one click — quotes received in the platform, compared side-by-side', 'Vendor quote comparison matrix: price, delivery time, quality rating, and previous performance', 'Full purchase history per vendor accessible during negotiation — data-backed conversations']],
      ['pen', 'Buyer', 'Day-to-Day Procurement · PO Processing',
        ['Vessel requisitions arrive by email — manually transcribed into PO system, errors common', 'Approval status tracked by chasing managers — no structured visibility into where a PO is stuck', 'Vessel officers have no visibility into their requisitions once submitted — constant follow-up calls'],
        ['Digital requisition to PO — no transcription, no email, vessel officer tracks status live', 'Approval workflow dashboard — see exactly where each PO is in the approval chain', 'Vessel officers receive automatic status updates — zero follow-up calls to shore']],
      ['check', 'Approval Authority', 'Value-Based Approval · Budget Control',
        ['Approvals arrive by email — no context about budget remaining or vendor history', 'Approving without seeing whether budget is available in real time — overspend risk', 'No audit trail — impossible to prove who approved what and when after the fact'],
        ['Approval request shows: budget line remaining, vendor history, comparable POs — all context in one screen', 'Budget availability checked automatically before PO reaches approver — no overspend risk', 'Immutable approval audit trail — every decision time-stamped, user-attributed, and permanent']],
      ['factory', 'Vendor Manager', 'Vendor Registry · Performance · Onboarding',
        ['Approved vendor list maintained in a shared Excel file — updated irregularly, version conflicts common', 'Non-approved vendors used by buyers because the approved list is hard to find and check', 'New vendor onboarding done by email — documentation collected in folders with no structured process'],
        ['Centralised vendor registry: approval status, categories, performance scores — enforced at PO creation', 'Buyers can only raise POs to approved vendors — system blocks non-approved vendor selection', 'Digital vendor onboarding workflow: document submission, review, and approval — all tracked to completion']],
    ],
  }

  return (
    <section className="section showcase-section" id="showcase">
      <div className="site-container">
        <div className="section-head section-head--center">
          <div>
            <div className="eyebrow">Department Impact Matrix</div>
            <h2 className="display">How DexCentral Changes<br />Your Daily Operation.</h2>
            <p className="section-sub">
              Select a department below to see how DexCentral replaces manual processes, email chains, and Excel spreadsheets with streamlined digital workflows and real-time analytics.
            </p>
          </div>
        </div>
        <div className="rim-tabs-wrap">
          <div className="rim-tabs">
            <div className="rim-tabs-col">
              {depts.slice(0, 4).map((d, i) => (
                <button
                  className={`rim-dtab${i === 0 ? ' active' : ''}`}
                  key={d.id}
                  data-dept={d.id}
                  type="button"
                >
                  <AppIcon name={d.icon} size={16} />
                  {d.label}
                </button>
              ))}
            </div>
            <div className="rim-tabs-col">
              {depts.slice(4).map((d) => (
                <button
                  className="rim-dtab"
                  key={d.id}
                  data-dept={d.id}
                  type="button"
                >
                  <AppIcon name={d.icon} size={16} />
                  {d.label}
                </button>
              ))}
            </div>
          </div>
        </div>
        <div className="rim-panels-wrap">
          {depts.map((d, i) => (
            <div
              className={`rim-panel${i === 0 ? ' active' : ''}`}
              key={d.id}
              data-dept={d.id}
            >
              <div className="rim-dept-head">
                <div className="rim-dept-main">
                  <div className="rim-dept-icon"><AppIcon name={deptHeads[d.id][0]} size={24} /></div>
                  <div className="rim-dept-title">{deptHeads[d.id][1]}</div>
                </div>
                <div className="rim-dept-meta">{deptHeads[d.id][2]}</div>
              </div>
              <RimCardsCarousel deptId={d.id} items={cards[d.id]} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────────── PORTALS ───────────────────────────── */
function PortalsSection() {
  const portals = [
    {
      ico: 'briefcase',
      type: 'Manning Agent Portal',
      title: 'Manning Agent Portal',
      p: 'Ship management companies work with dozens of manning agents across the Philippines, India, Eastern Europe, and Southeast Asia. Managing those relationships through email is where critical information gets lost — wrong certificates, delayed sign-ons, missing medicals. The Manning Agent Portal gives every approved crewing agent a secure workspace to collaborate with your HR team in real time. Candidate documents, relief coordination and status updates move through the portal instead of the crewing inbox — scoped so each agent sees only their own assigned vessels and vacancies.',
      feats: [
        'Submit seafarer candidates with complete document packages — STCW, passport, medical, CDC, flag endorsements — in one structured upload against open vacancies',
        'Track each candidate from submission through contract issuance and travel booking with real-time status visibility',
        'Coordinate crew sign-on and relief dates directly with your crewing team; automated notifications on schedule changes',
        'Submit agency invoices and track payment status via Finance module integration — no separate billing correspondence',
        'Receive automated certificate expiry alerts for seafarers in their pool — proactive renewals before they affect deployment eligibility',
      ],
      delay: 'd1',
    },
    {
      ico: 'anchor',
      type: 'Port Agent Portal',
      title: 'Port Agent Portal',
      p: 'A vessel calling port generates a cascade of time-sensitive communications: pre-arrival instructions, berthing arrangements, fresh water orders, crew change coordination, bunker nominations, customs documentation, and disbursement account submission and approval. All of this typically flows through email — creating disorganised threads where critical instructions get missed and DA disputes arise weeks after the port call. The Port Agent Portal replaces that chaos with a structured, port-call-specific workflow connecting your worldwide agents into your operations system in real time.',
      feats: [
        'Receive pre-arrival port call instructions structured by vessel, voyage, and port — with immediate digital acknowledgement receipts recorded in the system',
        'Submit estimated and final disbursement accounts with supporting invoices attached; track approval status through the Finance module in real time',
        'Coordinate crew change logistics — crew lists, visa requirements, transport, and hotel bookings — linked to the HR crewing module automatically',
        'File PSC and ISPS inspection reports immediately post-inspection; findings visible to DPA and QHSE team on shore within seconds',
        'Manage bunker stem coordination, fresh water nominations, and chandler orders with automated confirmation workflows between agent, vessel master, and shore ops',
      ],
      delay: 'd2',
    },
    {
      ico: 'user',
      type: 'Seafarer Self-Service Portal',
      title: 'Seafarer Self-Service Portal',
      p: 'Seafarers are the most underserved users in ship management technology. They spend months at sea with limited access to their own payslips, certificate status, and employment records — and when they need information, they call your HR team, creating constant administrative burden on shore staff. The DexCentral Seafarer Portal gives every mariner in their pool their own secure digital profile accessible from any device, anywhere in the world. Payslips, certificate status, leave applications and joining instructions are available to the seafarer directly — the questions that currently reach your HR inbox by email and WhatsApp.',
      feats: [
        'Download monthly payslips in PDF, view allotment payment confirmations, and review full wage account history per contract — 24/7 without contacting HR',
        'View all certificates with expiry dates, upload renewal documents for HR review, and receive automated reminders before certificates expire',
        'Submit leave applications and relief requests with supporting documentation; track approval status in real time',
        'View confirmed joining dates, flight itinerary, hotel bookings, and joining instructions — pushed automatically from the crewing module when travel is arranged',
        "Communicate securely with the crewing team through the platform's integrated messaging — replacing WhatsApp and personal email with a traceable, recorded channel",
      ],
      delay: 'd3',
    },
  ]
  return (
    <section className="section portals-section" id="portals">
      <div className="site-container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Partner Portals</div>
            <h2 className="display">Your Ecosystem,<br />All In One Place.</h2>
          </div>
          <p className="section-sub section-sub--inline">
            Three purpose-built portals connect your manning agents, port agents, and seafarers into one live workspace. Each partner sees exactly what they need — nothing more, nothing less.
          </p>
        </div>
        <div className="portals-grid">
          {portals.map((p) => (
            <div className={`p-card ${p.delay}`} key={p.title}>
              <div className="p-ico"><AppIcon name={p.ico} /></div>
              <div className="p-type">{p.type}</div>
              <h3>{p.title}</h3>
              <p>{p.p}</p>
              <ul className="p-feats">
                {p.feats.map((f, i) => <li key={i}><span>{f}</span></li>)}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────────── RBAC ───────────────────────────── */
function RbacSection() {
  const layers = [
    ['users', 'HR / Crewing', true],
    ['ship', 'Vessel Management', false],
    ['settings', 'Operations & Technical', false],
    ['wallet', 'Finance', false],
    ['shield', 'QHSE', false],
    ['package', 'Warehouse', false],
    ['cart', 'Purchasing', false],
  ]
  const rows = [
    ['Platform Admin', ['py','py','py','py','py','py']],
    ['HR Manager', ['py','py','py','py','py','pn']],
    ['Crewing Officer', ['py','py','py','pn','pr','pn']],
    ['Payroll Admin', ['pr','py','py','pn','pr','pn']],
    ['Auditor (Read-only)', ['py','pn','pn','pn','py','pn']],
    ['Manning Agent', ['pr','pr','pn','pn','pn','pn']],
  ]
  const cellTxt = { py: '✓', pn: '—', pr: 'R' }
  return (
    <section className="section rbac-section" id="rbac">
      <div className="site-container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Role-Based Access</div>
            <h2 className="display">The Right People See<br />the Right Things.</h2>
          </div>
          <p className="section-sub section-sub--inline">
            Payroll shouldn&apos;t see purchasing budgets. Manning agents shouldn&apos;t see financials. Auditors should see everything but change nothing. DexCentral enforces those boundaries per module, per vessel, per action — with a full audit trail ready for ISM, ISO 9001, MLC and financial reviews.
          </p>
        </div>
        <div className="rbac-inner">
          <div className="rbac-text">
            <h3>Mirror Your Org Structure.<br />Down to Every Permission.</h3>
            <p>
              DexCentral's permission architecture operates at five levels simultaneously: Platform (entire system), Department (e.g., Finance only), Module (e.g., AP invoices only), Vessel (e.g., only assigned ships), and Action (view / create / edit / approve / export / admin). Combine those five dimensions and you can express any access rule your organisation requires — without writing a single line of code. Roles are assigned by your Platform Admin, take effect immediately across all sessions, and every change is logged in the audit trail.
            </p>
            <div className="layer-list">
              {layers.map(([ic, lbl, on], i) => (
                <div className={`layer${on ? ' on' : ''}`} key={i}>
                  <span className="layer-ico"><AppIcon name={ic} /></span>
                  <span className="layer-lbl">{lbl}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rbac-matrix">
            <div className="mx-title">Permission matrix — HR / Crewing module</div>
            <table className="mx-table">
              <thead>
                <tr>
                  <th>Role</th><th>View</th><th>Create</th><th>Edit</th>
                  <th>Approve</th><th>Export</th><th>Admin</th>
                </tr>
              </thead>
              <tbody>
                {rows.map(([role, perms], i) => (
                  <tr key={i}>
                    <td>{role}</td>
                    {perms.map((p, j) => (
                      <td key={j}><span className={`perm ${p}`}>{cellTxt[p]}</span></td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mx-legend">
              ✓ Full access &nbsp;·&nbsp; R Restricted scope &nbsp;·&nbsp; — No access
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────────── INTEGRATIONS ───────────────────────────── */
function IntegrationsSection() {
  const cards = [
    { ico: 'mail', title: 'Integrated Internal & External Mail System', delay: 'd1',
      body: "Most ship management companies run communications on Outlook folders, WhatsApp groups, and shared inboxes — making it impossible to track who said what, when, and to whom. DexCentral's integrated mail system works in two directions simultaneously. Internally, all departments communicate through thread-based messaging automatically linked to the relevant vessel, voyage, or workflow record. Externally, inbound emails from vessels, manning agents, port agents, vendors, and flag state authorities are parsed and routed directly into the relevant module — a defect report from the Chief Engineer auto-creates a defect record in Vessel Management; a DA from a port agent appears in Finance for review; a certificate from a manning agent lands in the crew member's HR profile. Every communication, whether internal or external, is searchable, auditable, and permanently linked to its operational context." },
    { ico: 'plane', title: 'B2B Travel Partner Integration', delay: 'd2',
      body: "Crew travel is one of the most operationally complex activities in ship management. Every crew change involves flights from multiple countries, transit hotels, visa coordination, airport transfers, and documentation — under time pressure because vessels don't wait for delayed seafarers. DexCentral integrates a B2B travel partner integration directly inside the HR & Crewing module. When a crewing officer confirms a joining date and port, the platform initiates a travel booking request to approved travel partners with all details pre-populated — name, nationality, passport number, joining port, and required arrival time. Partners respond with itinerary options inside the platform. The crewing officer selects and confirms. Tickets auto-attach to the seafarer's profile and appear in the Seafarer Portal. All costs code to the relevant vessel and voyage and post to Finance." },
    { ico: 'link', title: 'Cross-Module Workflow Automation', delay: 'd1',
      body: "The real power of DexCentral is not any single module in isolation — it is what happens when all seven modules work together without human handoffs. When a crewing officer confirms a relief date in HR, the system automatically sends a crew change instruction to the Port Agent Portal for the joining port, generates a travel booking request to the travel partner integration, creates a stores requisition for joining crew cabin stores in Purchasing, initiates payroll for the departing seafarer's final wages in Finance, and sends joining instructions to the seafarer through their self-service portal — all without the crewing officer making a single additional click. The same intelligence applies across every major operational event in the platform, creating a genuinely connected maritime management system rather than just shared data storage." },
    { ico: 'chart', title: 'Unified Fleet Analytics & Owner Reporting', delay: 'd2',
      body: "Ship owners, investors, and board-level executives need a clear, consolidated view of fleet performance without wading through operational detail. DexCentral's analytics layer pulls live data from every module — OPEX vs budget by vessel, crew complement percentage, QHSE KPIs, PSC rates, procurement spend by category, inventory turnover, and CII scores — presented in configurable dashboards filterable by fleet, vessel type, owner, or date range. For third-party ship managers, DexCentral generates monthly owner reports automatically — formatted to your brand, populated with actual operational and financial data, with drill-down to individual transaction level." },
  ]
  return (
    <section className="section int-section">
      <div className="site-container">
        <div className="section-head">
          <div>
            <div className="eyebrow">Built-In Integrations</div>
            <h2 className="display">Mail, Travel &amp;<br />Automation — Included.</h2>
          </div>
          <p className="section-sub section-sub--inline">
            Integrated mail, a B2B travel network for crew bookings, and smart cross-module automation — all ship with the platform. Nothing to bolt on, nothing extra to license.
          </p>
        </div>
        <div className="int-grid">
          {cards.map((c) => (
            <div className={`int-card ${c.delay}`} key={c.title}>
              <div className="int-ico"><AppIcon name={c.ico} /></div>
              <div>
                <h3>{c.title}</h3>
                <p>{c.body}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────────── PROCESS ───────────────────────────── */
function ProcessSection() {
  const steps = [
    ['01', 'Discovery & Workflow Mapping', 'We spend time with your department heads mapping every existing workflow — crew rotations, PO approvals, DA processing, audit tracking — before writing a single configuration rule. We document your approval hierarchy and design your full RBAC permission matrix before configuration begins.', 'd1'],
    ['02', 'Data Migration & Validation', 'We migrate your existing data — crew profiles, STCW certificate records, vessel particulars, PMS histories, vendor master data, open POs, financial chart of accounts, and historical transactions — with full validation checks. Migration scope and timeline are agreed with you up front, and every migrated record is validated against the source before sign-off.', 'd2'],
    ['03', 'Configuration & RBAC Setup', 'We configure every module to your specific workflows — approval thresholds, notification rules, document templates, reporting formats, and external portal access for your agents. Your complete RBAC permission matrix is built and tested with UAT conducted by your department heads before any data goes live.', 'd1'],
    ['04', 'Training, Go-Live & Hypercare', 'Department-specific training using your actual data in a sandbox environment. Go-live is supported directly by the team that built the platform. After go-live you keep a named contact on our side — not a ticket queue.', 'd2'],
  ]
  return (
    <section className="section process-section">
      <div className="site-container">
        <div className="section-head section-head--center">
          <div>
            <div className="eyebrow">Onboarding</div>
            <h2 className="display">Target go-live:<br />4–6 weeks.</h2>
            <p className="section-sub">
              Whether you run 3 vessels or 300, our four-step rollout is delivered by the team that built the platform — not generic software consultants.
            </p>
          </div>
        </div>
        <div className="steps-grid">
          {steps.map(([n, t, p, d]) => (
            <div className={`step ${d}`} key={n}>
              <div className="step-num">{n}</div>
              <h3>{t}</h3>
              <p>{p}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────────── DESIGN PARTNERS ───────────────────────────── */
function DesignPartnerSection() {
  return (
    <section className="section design-partner-section" id="design-partners">
      <div className="site-container">
        <div className="section-head section-head--center">
          <div>
            <div className="eyebrow">Design Partner Programme</div>
            <h2 className="display">Opening to Our First<br />Design-Partner Fleets.</h2>
            <p className="section-sub">
              DexCentral has been in development since January 2023. It is not yet running a customer fleet — and we would rather say that than pretend otherwise.
            </p>
            <p className="section-sub" style={{ marginTop: '1rem' }}>
              We are opening the platform to a small number of design-partner fleets. You get the full system, direct access to the team that built it, and real influence over what ships next. We get the thing no amount of development substitutes for: your operation, running on it, telling us where it breaks.
            </p>
            <p className="section-sub" style={{ marginTop: '1rem' }}>
              If your crewing runs in one system, your maintenance in another, and everything else runs on email — we would like to talk.
            </p>
            <div className="hero-btns" style={{ justifyContent: 'center', marginTop: '1.5rem' }}>
              <a href="#contact" className="btn-primary">Talk to us about design partnership</a>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────────── CONTACT ───────────────────────────── */
function ContactSection() {
  return (
    <section className="section contact-section" id="contact">
      <div className="site-container">
        <div className="contact-grid">
          <div className="contact-left">
            <div className="eyebrow">Get in Touch</div>
            <h2 className="display">See DexCentral<br />in Action.</h2>
            <p className="contact-lead">
              Tell us a bit about your fleet and we'll set up a live walkthrough of the modules that matter most to you — no slides, no sales pressure, just the product.
            </p>

            <div className="contact-details">
              <div className="cd-item">
                <div className="cd-icon"><AppIcon name="mail" /></div>
                <div>
                  <div className="cd-label">Email Us</div>
                  <a href="mailto:hello@dexcentral.net" className="cd-val">hello@dexcentral.net</a>
                </div>
              </div>
              <div className="cd-item">
                <div className="cd-icon"><AppIcon name="globe" /></div>
                <div>
                  <div className="cd-label">Address</div>
                  <div className="cd-val">
                    12 Maranoa St,<br />
                    Parramatta Park, Cairns QLD 4870,<br />
                    Australia
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="contact-right">
            <div className="contact-form-wrap">
              <div className="form-header">
                <div className="form-title">Book Your Demo</div>
                <div className="form-sub">A maritime specialist will reach out within one business day.</div>
              </div>
              <form
                className="contact-form"
                id="contactForm"
                onSubmit={(e) => window.handleFormSubmit && window.handleFormSubmit(e)}
              >
                <div className="form-row">
                  <div className="form-group"><label>Full Name *</label><input type="text" placeholder="Capt. John Smith" required /></div>
                  <div className="form-group"><label>Job Title *</label><input type="text" placeholder="Fleet Manager" required /></div>
                </div>
                <div className="form-row">
                  <div className="form-group"><label>Company *</label><input type="text" placeholder="ABC Ship Management" required /></div>
                  <div className="form-group">
                    <label>Fleet Size</label>
                    <select defaultValue="">
                      <option value="">Select fleet size</option>
                      <option>1–5 vessels</option>
                      <option>6–15 vessels</option>
                      <option>16–30 vessels</option>
                      <option>30–50 vessels</option>
                      <option>50+ vessels</option>
                    </select>
                  </div>
                </div>
                <div className="form-group"><label>Work Email *</label><input type="email" placeholder="you@company.com" required /></div>
                <div className="form-group">
                  <label>Departments you want to see</label>
                  <div className="dept-check-grid">
                    <label className="dept-chk"><input type="checkbox" defaultChecked /> HR &amp; Crewing</label>
                    <label className="dept-chk"><input type="checkbox" /> Vessel Management</label>
                    <label className="dept-chk"><input type="checkbox" /> Operations &amp; Tech</label>
                    <label className="dept-chk"><input type="checkbox" /> Finance</label>
                    <label className="dept-chk"><input type="checkbox" /> QHSE</label>
                    <label className="dept-chk"><input type="checkbox" /> Warehouse</label>
                    <label className="dept-chk"><input type="checkbox" /> Purchasing</label>
                    <label className="dept-chk"><input type="checkbox" /> All Modules</label>
                  </div>
                </div>
                <div className="form-group">
                  <label>Anything specific?</label>
                  <textarea placeholder="e.g. We manage 12 vessels and need to replace our crewing software..." rows="3"></textarea>
                </div>
                <button type="submit" className="btn-primary form-submit">
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                  Send Request
                </button>
              </form>
              <div className="form-success" id="formSuccess" style={{ display: 'none' }}>
                <div className="success-ico"><AppIcon name="check" size={48} /></div>
                <div className="success-title">Request Sent!</div>
                <p>A DexCentral maritime specialist will contact you within one business day.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

