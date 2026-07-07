import { useEffect, useRef, useState } from 'react'
import { Link } from 'react-router-dom'
import { runDexCentralScripts } from '../scripts'
import { AppIcon } from '../icons'
import '../landing.css'

const LOGO = '/logo_dex.png'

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
  { val: '47', lbl: 'Vessels Managed' },
  { val: '1,284', lbl: 'Crew On Platform' },
  { val: '4 Wks', lbl: 'Avg. Go-Live' },
]

const PAGE_TITLE = 'DexCentral — Marine SaaS Platform | Ship Management Software'
const PAGE_DESCRIPTION =
  'DexCentral is the leading marine SaaS platform — integrated HR/crewing, vessel management, QHSE, finance, purchasing and warehouse in one maritime ERP.'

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

    if (!document.querySelector('link[rel="icon"]')) {
      const icon = document.createElement('link')
      icon.rel = 'icon'
      icon.type = 'image/jpeg'
      icon.href = LOGO
      document.head.appendChild(icon)
    }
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
    return () => {
      bootedRef.current = false
      if (cleanup) cleanup()
    }
  }, [])

  return (
    <div className="dexcentral-root">
      {/* ══ PRELOADER ══ */}
      <div id="preloader">
        <div className="pl-logo">
          <div className="pl-logo-ring"></div>
          <div className="pl-logo-ring pl-logo-ring2"></div>
          <img src={LOGO} alt="DexCentral" />
        </div>
        <div className="pl-progress">
          <div className="pl-progress-fill" id="plBar"></div>
        </div>
      </div>

      <div id="noise"></div>
      <canvas
        id="hero-canvas"
        style={{
          position: 'fixed',
          inset: 0,
          width: '100%',
          height: '100%',
          zIndex: 0,
          pointerEvents: 'none',
        }}
      ></canvas>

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
          <li><a href="#contact" onClick={closeMobileNav}>Contact</a></li>
        </ul>
        <div className="nav-actions">
          <button
            className="crew-apply-btn"
            onClick={() => window.openCrewModal && window.openCrewModal()}
            title="Seafarers — Apply for a Position"
          >
            <AppIcon name="anchor" size={16} />
            <span className="crew-apply-label">Apply Job</span>
          </button>
          <a href="#contact" className="nav-cta" onClick={closeMobileNav}>Request Demo</a>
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
                    <input type="text" id="cf_lastvessel" placeholder="e.g. MV Atlantic Crown" />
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
                        fontFamily: "'Space Grotesk',sans-serif",
                      }}
                    >
                      I consent to DexCentral storing my personal information and sharing it with approved shipping companies for employment placement. All information provided is accurate and true.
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
                fontFamily: "'Space Grotesk',sans-serif",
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
        <div className="hero-ocean">
          <div className="wave"></div>
          <div className="wave2"></div>
          <div className="wave3"></div>
        </div>

        <div className="radar-wrap">
          <div className="radar-cross"></div>
          <div className="radar-ring"></div>
          <div className="radar-ring"></div>
          <div className="radar-ring"></div>
          <div className="radar-sweep"></div>
        </div>

        <div className="site-container hero-inner">
          <div className="hero-left">
            <div className="hero-chip">
              <span className="pulse"></span>One Platform for Modern Ship Management
            </div>
            <h1 className="hero-h1">
              <span className="line"><span>Run Your Entire</span></span>
              <span className="line">
                <span style={{
                  background: 'linear-gradient(135deg,#0284c7,#0ea5e9)',
                  WebkitBackgroundClip: 'text',
                  WebkitTextFillColor: 'transparent',
                }}>Maritime</span>
              </span>
              <span className="line"><span>Operation in</span></span>
              <span className="line"><span>One Place.</span></span>
            </h1>
            <p className="hero-p">
              DexCentral brings crewing, vessels, operations, finance, QHSE, warehouse, and purchasing together in a single, role-aware platform. Seven tools, one clean system — built for ship managers, not generic enterprise software.
            </p>
            <div className="hero-btns">
              <a href="#contact" className="btn-primary">
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                  <polygon points="5,3 19,12 5,21" />
                </svg>
                Book a Live Demo
              </a>
              <a href="#modules" className="btn-outline">
                See the Platform
                <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  <path d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </a>
            </div>
          </div>

          <div className="hero-right">
            <div className="dash-frame">
              <div className="dash-bar">
                <span className="dash-label">DexCentral // Fleet Operations Center</span>
              </div>
              <div className="kpi-row">
                <div className="kpi"><div className="kpi-l">Active Vessels</div><div className="kpi-v">24</div><div className="kpi-c">↑ +3 this month</div></div>
                <div className="kpi"><div className="kpi-l">Crew Onboard</div><div className="kpi-v">612</div><div className="kpi-c">↑ 98.4% fill</div></div>
                <div className="kpi"><div className="kpi-l">Open POs</div><div className="kpi-v">148</div><div className="kpi-c">↓ 12 pending</div></div>
                <div className="kpi"><div className="kpi-l">QHSE Score</div><div className="kpi-v">96.2</div><div className="kpi-c">↑ +4.1 QTD</div></div>
              </div>
              <div className="dash-body">
                <div className="dash-chart">
                  <div className="dash-chart-l">Fleet OPEX — Last 8 Months (USD)</div>
                  <div className="bars">
                    {[55, 70, 48, 85, 60, 78, 90, 100].map((h, i) => (
                      <div className="bar" key={i} style={{ height: `${h}%` }}></div>
                    ))}
                  </div>
                </div>
                <div className="dash-list">
                  <div className="dash-list-l">Live Fleet Status</div>
                  <div className="drow"><span className="dn">MV Atlantic Crown</span><span className="dt dt-g">At Sea</span></div>
                  <div className="drow"><span className="dn">MT Arctic Wind</span><span className="dt dt-a">Dry Dock</span></div>
                  <div className="drow"><span className="dn">MV Pacific Star</span><span className="dt dt-b">Loading</span></div>
                  <div className="drow"><span className="dn">MV Nordic Bay</span><span className="dt dt-g">At Sea</span></div>
                </div>
              </div>
            </div>

            <div className="hero-badges">
              <div className="hbadge"><span className="bd"></span>24 VESSELS ACTIVE</div>
              <div className="hbadge"><span className="bd"></span>MV ATLANTIC CROWN — AT SEA</div>
              <div className="hbadge"><span className="bd"></span>CREW COMPLEMENT 98.4%</div>
              <div className="hbadge"><span className="bd"></span>PSC DETENTIONS: 0 &nbsp;|&nbsp; CII RATING: B</div>
            </div>
          </div>
        </div>
      </section>

      {/* ══ TICKER ══ */}
      <div className="ticker">
        <div className="ticker-track">
          {[...Array(2)].map((_, dup) => (
            <span key={dup} style={{ display: 'contents' }}>
              <span className="ticker-item"><strong>7</strong> Core Modules</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-item"><strong>3</strong> External Portals</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-item">Integrated <strong>Mail System</strong></span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-item">B2B <strong>Travel Partner</strong> Network</span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-item">Enterprise <strong>RBAC</strong></span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-item">Go-Live in <strong>4 Weeks</strong></span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-item">ISM / MLC / MARPOL <strong>Compliant</strong></span>
              <span className="ticker-sep">✦</span>
              <span className="ticker-item"><strong>STCW</strong> Certificate Tracking</span>
              <span className="ticker-sep">✦</span>
            </span>
          ))}
        </div>
      </div>

      {/* ══ MODULES INTRO ══ */}
      <div className="modules-intro" id="modules">
        <div className="site-container">
          <div className="modules-intro-header reveal">
            <div className="modules-intro-copy">
              <div className="eyebrow">The Platform</div>
              <h2 className="display">Seven Modules.<br />One Connected Truth.</h2>
              <p className="section-sub">
                Every team gets a purpose-built workspace, and everything they do flows across the platform in real time. No silos, no duplicate entry, no broken handoffs — just one system that moves with your fleet.
              </p>
            </div>
            <div className="platform-stats reveal d1">
              {PLATFORM_STATS.map((s) => (
                <div className="platform-stat" key={s.lbl}>
                  <div className="platform-stat-val">{s.val}</div>
                  <div className="platform-stat-lbl">{s.lbl}</div>
                </div>
              ))}
            </div>
          </div>
          <div className="modules-intro-pills reveal d2">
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
      <div className="glow-line"></div>

      <RoleImpactMatrix />

      <PortalsSection />

      <div className="glow-line"></div>

      <RbacSection />

      <div className="glow-line"></div>

      <IntegrationsSection />

      <div className="glow-line"></div>

      <ProcessSection />

      <div className="glow-line"></div>

      <ContactSection />

      <FooterSection />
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
        'The complete maritime crew management lifecycle — candidate sourcing, STCW and MLC 2006 verification, contract generation, onboard sign-on/sign-off, real-time certificate compliance tracking, multi-currency payroll, allotment management, P&I medical records, and repatriation — all inside one audit-ready system that satisfies flag state, class society, and P&I Club requirements without a single spreadsheet.',
      feats: [
        ['Crew Planning & Rotation Scheduling', "Build rotation plans months in advance. Auto-calculate relief dates based on contract duration, flag-state rest hour limits, and the vessel's operational calendar. Relief alerts fire 60 days before every contract expiry."],
        ['STCW & Certificate Compliance Matrix', 'Track every certificate, endorsement, medical, ENG1/ML5, and flag endorsement per rank and vessel type. Automated alerts at 90, 60, and 30 days before expiry ensure no seafarer boards with an invalid document.'],
        ['Multi-Currency Payroll & Allotment Management', 'Process wages in USD, EUR, PHP, INR, or any currency with live exchange rate feeds. Configure allotments to multiple family accounts and generate MLC-compliant wage account statements on demand.'],
        ['MLC 2006 Compliance Dashboard', 'Monitor rest hours, wage payment timelines, repatriation entitlements, and onboard welfare provisions across the entire fleet. One view. Zero blind spots.'],
        ['Manning Agent Portal Integration', 'Your approved agents get a dedicated external workspace to submit candidates, upload documents, coordinate reliefs, and track deployment — eliminating 200+ emails per week from your crewing inbox.'],
      ],
      screen: {
        icon: 'user-cog',
        title: 'Crew Management — MV Atlantic Crown',
        badge: '26/26 Complement',
        rows: [
          ['g', 'Capt. A. Sharma — Master', 'g', 'On Board'],
          ['b', 'Ch. Eng. R. Patel — Chief Engineer', 'b', 'On Board'],
          ['a', 'A/B J. Santos — Able Seaman', 'a', 'Relief Due 12d'],
          ['g', '2/O K. Nakamura — 2nd Officer', 'g', 'On Board'],
          ['r', 'Elec. M. Fernandez — Electrician', 'a', 'Cert Expiring 18d'],
          ['g', 'Bosun T. Ibarra', 'g', 'On Board'],
        ],
        stats: [
          ['26', 'On Board'],
          ['3', 'Cert Alerts', '#f59e0b'],
          ['2', 'Reliefs Due'],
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
        badge: '12 Vessels Active',
        rows: [
          ['g', 'MV Atlantic Crown — Container', 'g', 'At Sea'],
          ['g', 'MV Pacific Star — Bulk Carrier', 'b', 'In Port'],
          ['a', 'MT Arctic Wind — Tanker', 'a', 'Dry Dock D+14'],
          ['b', 'MV Nordic Bay — RORO', 'b', 'Loading'],
          ['g', 'MV Southern Cross — Gas Carrier', 'g', 'At Sea'],
        ],
        stats: [['8', 'At Sea'], ['1', 'Dry Dock', '#f59e0b'], ['14', 'PMS Due']],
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
        ['Technical Budget Management', 'Build vessel-level annual OPEX budgets with line-item granularity. Real-time actuals from approved POs, invoices, and port DAs feed the budget tracker — zero end-of-month surprises.'],
        ['Defect Reporting & Root Cause Analysis', 'Masters and engineers submit defect reports with photos and severity classification. Shore teams respond, assign contractors, track close-out — full TMSA-compliant audit trail per defect.'],
        ['Fuel & Emissions Performance', 'Daily fuel consumption reports, charter party warranty comparisons, CII rating per voyage, and auto-generated IMO DCS and EU MRV submissions.'],
      ],
      screen: {
        icon: 'map-pin',
        title: 'Live Voyage Tracker',
        badge: '5 Active Voyages',
        rows: [
          ['g', 'VOY-001 Rotterdam → Singapore', 'b', 'Day 12/28'],
          ['b', 'VOY-003 Houston → Cape Town', 'g', 'Departed'],
          ['a', 'VOY-007 Shanghai → Hamburg', 'a', 'Port Delay'],
          ['g', 'VOY-009 Tokyo → Sydney', 'g', 'On Schedule'],
          ['b', 'VOY-012 Lagos → Antwerp', 'b', 'Anchorage'],
        ],
        stats: [['5', 'Active'], ['2', 'Defects', '#ef4444'], ['1', 'Delayed']],
      },
    },
    {
      id: 'ch-finance',
      num: '04',
      tag: 'Ship Management Finance Software',
      title: <>Ship Finance Built for<br /><em>the Complexity of the Sea.</em></>,
      body:
        'Standard accounting software breaks under the weight of multi-owner, multi-vessel, multi-currency ship management finance. DexCentral handles disbursement account management, vessel-level P&L per owner, multi-currency AP/AR, crew payroll integration, port cost allocation, and auditor-ready financial statements — in a closed-loop system where every dollar traces back to its source document without a single spreadsheet export.',
      feats: [
        ['Multi-Currency AP & AR', 'Process vendor invoices, crew wages, port disbursements, and owner receipts in any currency. Live exchange rate feeds ensure accurate USD-equivalent reporting at every moment of the period.'],
        ['Vessel-Level P&L & Owner Reporting', 'Monthly and annual P&L per vessel, per owner, and per fleet segment. Owners receive branded digital reports via the Owner Reporting Portal with drill-down to individual transaction level.'],
        ['Port Disbursement Account (DA) Management', 'Receive, review, and approve port agent DAs with supporting invoices attached. Compare actuals vs estimates, flag variances, and push approved amounts to AP — full documentation stored per port call.'],
        ['Technical & Operational Budget Control', 'Annual OPEX budgets at vessel and cost-category level. Real-time consumption tracking as POs are approved and invoices posted — zero end-of-month surprises for fleet managers or owners.'],
        ['Audit Trail & Compliance Reporting', 'Every financial entry is time-stamped, user-attributed, and immutable. Generate GAAP-compliant trial balances, aged debtor/creditor reports, and tax summaries for external auditors.'],
      ],
      screen: {
        icon: 'wallet',
        title: 'Financial Dashboard — June 2026',
        badge: 'Reconciled',
        finRows: [
          ['Total Fleet OPEX (MTD)', '$2,847,320', '#fff'],
          ['Outstanding Payables', '$412,880', '#f59e0b'],
          ['DA Accounts Pending', '18 accounts', 'var(--blue2)'],
          ['Budget Variance (YTD)', '+2.3% under', '#22c55e'],
          ['Owner Reports Due', '6 this month', 'var(--blue2)'],
        ],
        stats: [['+2.3%', 'Under Budget', '#22c55e'], ['18', 'DA Pending'], ['6', 'Owner Reports']],
      },
    },
    {
      id: 'ch-qhse',
      num: '05',
      tag: 'Maritime QHSE Management Software',
      title: <>Zero Detentions.<br /><em>Zero Compliance Gaps.</em></>,
      body:
        "DexCentral's QHSE portal replaces paper ISM systems, scattered audit spreadsheets, and emailed near-miss reports with a structured digital platform that tracks every safety obligation. ISM audits, MLC inspections, PSC findings, MARPOL records, CII scoring, EU ETS submissions, drill management, and safety KPI dashboards — all in one system. Our customers report a 40% reduction in PSC deficiencies within the first 12 months.",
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
        badge: 'ISM Compliant',
        finRows: [
          ['Open Near-Miss Reports', '3', '#22c55e'],
          ['Audit Findings Open', '12 (0 overdue)', '#f59e0b'],
          ['PSC Inspections (YTD)', '28 — 0 Detentions', 'var(--blue2)'],
          ['Fleet CII Rating (Avg)', 'B Rating', '#22c55e'],
          ['Drill Completion Rate', '97.8%', '#22c55e'],
        ],
        stats: [['0', 'Detentions', '#22c55e'], ['B', 'CII Rating'], ['28', 'PSC Checks']],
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
        ['Automated Reorder Points & Min-Stock Alerts', 'Set thresholds for critical spares, safety equipment, and consumables. DexCentral auto-generates purchase requisitions when stock falls below reorder points — eliminating critical stockouts that delay departures.'],
        ['IMDG Hazmat Classification & Dangerous Goods Compliance', 'All hazardous materials catalogued with UN numbers, IMDG class, packing group, and handling instructions. Dangerous goods declarations for vessel loading generated automatically.'],
        ['Full Cost Audit Trail to PO Level', 'Every stock movement links to the original PO and vendor invoice. Finance teams allocate inventory costs to specific vessels, voyages, or maintenance jobs with a single click.'],
      ],
      screen: {
        icon: 'package',
        title: 'Inventory — Singapore Hub',
        badge: 'Live Sync',
        finRows: [
          ['Engine Spare Parts', '1,248 SKUs', '#fff'],
          ['Safety Equipment', '342 SKUs', '#fff'],
          ['Low Stock Alerts', '14 items', '#f59e0b'],
          ['Pending Dispatches', '7 vessels', 'var(--blue2)'],
          ['Open Requisitions', '23 pending', '#22c55e'],
        ],
        stats: [['1,590', 'Total SKUs'], ['14', 'Low Stock', '#f59e0b'], ['7', 'Dispatches']],
      },
    },
    {
      id: 'ch-pur',
      num: '07',
      tag: 'Marine Procurement & Purchasing Software',
      title: <>End-to-End Procurement.<br /><em>From Requisition to Payment.</em></>,
      body:
        'DexCentral transforms marine procurement from a chaotic mix of emails and spreadsheets into a fully auditable digital workflow. Vessel officers raise requisitions online. Buyers send RFQs to pre-approved vendors and compare quotes side by side. POs route through configurable multi-level approval workflows. Three-way matching handles goods receipts and vendor invoices automatically — and approved invoices post directly to Finance. Complete procure-to-pay, zero manual relay.',
      feats: [
        ['Digital Req → RFQ → PO → GRN → Invoice Workflow', 'Every procurement step is structured, date-stamped, and role-attributed. Vessel officers track requisition status in real time — no more calls to shore asking "where is my order?"'],
        ['Approved Vendor Registry & Performance Scoring', 'Centralised vendor database with approval status, trade categories, delivery performance scores, and quality ratings. Non-approved vendors are automatically blocked from PO creation.'],
        ['Value-Based Multi-Level Approval Matrix', 'Configure thresholds by PO value, cost category, and vessel. A $500 paint order may need only buyer approval; a $50,000 engine spare requires GM sign-off — enforced automatically without IT configuration.'],
        ['Spend Analytics by Vessel, Category & Vendor', 'Analyse spend across every dimension — top vendor per vessel, spend by category, YTD vs budget, seasonal purchase patterns — to identify savings opportunities and consolidate contracts.'],
        ['Three-Way Matching & Finance Integration', 'DexCentral automatically matches PO, GRN, and vendor invoice before Finance posting. Discrepancies flag for buyer resolution — eliminating duplicate payments that cost ship managers millions annually.'],
      ],
      screen: {
        icon: 'cart',
        title: 'Active Purchase Orders',
        badge: '148 Open POs',
        rows: [
          ['a', 'PO-2406-0881 — Engine Spares', 'a', 'Awaiting Approval'],
          ['g', 'PO-2406-0879 — Safety Equipment', 'g', 'Approved'],
          ['b', 'PO-2406-0875 — Provisions', 'b', 'Shipped'],
          ['a', 'PO-2406-0870 — Deck Stores', 'a', 'RFQ Open'],
          ['g', 'PO-2406-0865 — Lube Oils', 'g', 'GRN Received'],
        ],
        stats: [['148', 'Open POs'], ['$168K', 'Pending Appvl', '#f59e0b'], ['42', 'Vendors']],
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
                <span className="scr-badge">{ch.screen.badge}</span>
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
              <div className="scr-stats">
                {ch.screen.stats.map(([n, l, color], i) => (
                  <div className="scr-stat" key={i}>
                    <div className="ss-n" style={color ? { color } : undefined}>{n}</div>
                    <div className="ss-l">{l}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      ))}
    </>
  )
}

/* ───────────────────────────── ROLE IMPACT MATRIX ───────────────────────────── */
function RoleCard({ icon, role, tag, pain, gain, metric, metricLbl }) {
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
        <div className="rc-metric">
          <div className="rc-metric-val">{metric}</div>
          <div className="rc-metric-lbl" dangerouslySetInnerHTML={{ __html: metricLbl }} />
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
    vessel: ['ship', 'Vessel Management Department', 'Tracking maintenance, surveys, registry & class certificates.'],
    ops: ['settings', 'Operations Department', 'Managing voyages, laytime compliance & agent portals.'],
    finance: ['wallet', 'Finance Department', 'Handling multi-currency payroll, allotments & disbursements.'],
    qhse: ['shield', 'QHSE Department', 'ISM compliance, incident reports & environmental metrics.'],
    warehouse: ['package', 'Warehouse Department', 'Real-time bin-level stock, dispatches & minimum limits.'],
    purchasing: ['cart', 'Purchasing Department', 'Complete procure-to-pay cycles, approvals & RFQ grids.'],
  }

  const cards = {
    hr: [
      ['briefcase', 'MD Director', 'Executive · Fleet-Wide Oversight',
        ['Waits 4 days for month-end fleet reports compiled manually by 4 departments', 'Reviews escalations via email chains with no approval audit trail', 'No single view of compliance, OPEX, and crew status simultaneously'],
        ['Live executive dashboard: 47 vessels, 1,284 crew, OPEX vs budget, CII — all real-time', 'One-click board reports auto-generated from live data', 'AI Insights surface risks before they become incidents'],
        '8+ hrs', 'Saved per week<br>on reporting alone'],
      ['ship', 'Fleet Director', 'Fleet Operations · Performance',
        ['Collates fleet status from 10+ email threads and phone calls daily', 'CII and emissions data computed manually from vessel noon reports', 'No predictive view of maintenance or crew cost overruns'],
        ['Live vessel map with real-time positions, status, and performance scores', 'Automated CII calculation per vessel, EU ETS reports auto-filed', 'Predictive OPEX forecasting per vessel segment'],
        '3 hrs/day', 'Recovered on<br>fleet status collation'],
      ['building', 'HR Director', 'HR Strategy · Workforce Analytics',
        ['Monthly headcount and retention reports take 3 days to compile from spreadsheets', 'STCW compliance checked manually per seafarer — 1,284 records', 'No visibility into subordinate team workloads or approval backlogs'],
        ['Live crew analytics: headcount trends, turnover by reason, nationality breakdown', 'Automated STCW compliance matrix — flags non-compliance instantly', 'Staff workload dashboard — see every team member\'s open task queue'],
        '4 days → 0', 'Monthly HR reporting<br>cycle eliminated'],
      ['users', 'Crewing Manager', 'Crewing Operations · Team Management',
        ['Manages 50+ pending approvals scattered across email — no priority order', 'Crew rotation planned manually on spreadsheets — errors cause last-minute scrambles', 'No real-time view of which officer has capacity or is overloaded'],
        ['Priority-ranked approval queue with one-click approval flows', 'Visual Gantt rotation planner — vessel-wise, rank-wise, with AI conflict detection', 'Staff workload distribution dashboard — real-time task counts per officer'],
        '3× capacity', 'Crew managed without<br>adding headcount'],
      ['anchor', 'Crewing Superintendent', 'Vessel Crew · Flag State Oversight',
        ['Coordinates vessel crew changes via WhatsApp — no documented audit trail', 'Manually tracks certificate expiry for 200+ crew across assigned vessels', 'Relief planning done reactively — missed reliefs discovered too late'],
        ['Vessel-linked crew profiles with automated certificate expiry alerts at 90/60/30 days', 'Proactive relief calendar — zero last-minute scrambles', 'All communications through the platform — full audit trail per vessel'],
        '2 hrs/day', 'Saved per superintendent<br>on manual tracking'],
      ['medal', 'Senior Crewing Officer', 'Senior Crew Ops · STCW Compliance',
        ['Processes sign-on/sign-off paperwork manually — 45+ minutes per crew change', 'Chases flag endorsements and medicals from agents via email and phone', 'STCW compliance verified by manually checking each document'],
        ['Digital sign-on/off workflows — 5 minutes, fully documented', 'Manning agent portal: agents submit all documents digitally — zero chasing', 'Auto-STCW compliance check runs on every crew change confirmation'],
        '2× throughput', 'Crew changes processed<br>per day per officer'],
      ['user-cog', 'Crewing Officer', 'Day-to-Day Crew Management',
        ['200+ emails/day about crew documents, certificates, and agent coordination', 'Tracks 50+ seafarer files across Excel spreadsheets — error-prone and slow', 'Travel bookings coordinated via separate travel agency by phone and email'],
        ['Manning agent portal eliminates agent email — documents submitted digitally, tracked live', 'Searchable crew database with STCW matrix, payroll, and travel — one screen', 'B2B travel integration: flights and hotels booked from inside the crewing module'],
        '3 hrs/day', 'Recovered from email<br>elimination per officer'],
      ['clipboard', 'Crewing Coordinator', 'Documentation · Admin · Logistics',
        ['Manually processes joining/leaving documentation — physical paper records filed', 'Coordinates pre-employment medicals by phone — appointment tracking in a notebook', 'AI OCR non-existent — certificate data entered manually from scanned images'],
        ['Digital joining/leaving workflows — all records stored, searchable, audit-ready', 'Medical tracking with automated appointment reminders to seafarers', 'AI OCR auto-extracts certificate data from uploaded scans — zero manual entry'],
        '40% more volume', 'Crew movements handled<br>without extra staff'],
      ['globe', 'Manning Agent', 'External Partner · Crew Supply',
        ['Sends CVs and documents by email — no confirmation of receipt or review status', 'No visibility into open vacancies or which positions are actively recruiting', 'Invoice submission and payment status tracked via phone calls'],
        ['Dedicated external portal — submit candidates with full document packages in one upload', 'Real-time placement tracking — see candidate status from submission to vessel sign-on', 'Digital invoice submission and live payment status — zero phone calls needed'],
        '60% faster', 'Crew placement cycle<br>vs email-based process'],
    ],
    vessel: [
      ['ship', 'Fleet Manager', 'Fleet Registry · Performance',
        ['Vessel status compiled from 12 superintendent reports every Monday morning', 'PMS compliance tracked per vessel via separate Excel files per superintendent', 'No consolidated CII/emissions view — computed quarterly by external consultant'],
        ['Live fleet dashboard — all vessels, PMS status, certificate validity, emissions in one view', 'Automated PMS compliance reporting — overdue jobs flagged to fleet manager instantly', 'Real-time CII scoring per vessel, auto-updated after every noon report'],
        '4 hrs/week', 'Status reporting<br>eliminated entirely'],
      ['wrench', 'Technical Superintendent', 'Vessel Technical · PMS · Defects',
        ['Defect reports arrive via email — tracked in personal notebook, easy to lose', 'PMS job cards assigned verbally to Chief Engineers — no tracking or close-out record', 'Technical budget tracked in Excel — actuals updated once a month at best'],
        ['Digital defect management — photos, severity, contractor assignment, and close-out tracked per defect', 'PMS job cards assigned and tracked digitally — completion confirmed onboard, visible from shore', 'Real-time technical budget consumption — live actuals as POs are approved'],
        'Zero lost', 'Defect reports — every<br>issue tracked to closure'],
      ['ruler', 'Class & Survey Coordinator', 'Class Society · Statutory Surveys',
        ['Class certificate renewals tracked in a shared calendar — frequently missed or late', 'Survey items communicated to vessels by email — no structured follow-up', 'Dry-dock repair lists compiled manually from surveyor emails and Excel files'],
        ['All class certificates tracked with automated renewal reminders 90/60/30 days before expiry', 'Survey item database — each item assigned, tracked, and confirmed closed before surveys', 'Digital dry-dock repair list — contractor work orders managed in the platform'],
        '0 missed', 'Class certificate<br>renewals — ever'],
      ['ship-dock', 'Dry-Dock Planner', 'Dry-Dock · Special Survey · Budget',
        ['Dry-dock budget tracked in Excel — no connection to actual contractor invoices', 'Progress updates received by email — no structured timeline tracking', 'Owner reports on dry-dock compiled manually from contractor emails at month-end'],
        ['Full dry-dock module: budget line items, contractor work orders, progress % per item, daily updates', 'Actual spend tracked against budget in real-time as invoices are approved', 'Automated owner progress reports generated from live dry-dock data'],
        '100% visibility', 'Dry-dock budget vs<br>actuals — live'],
      ['folder', 'Document Controller', 'SMS Documents · Vessel Distribution',
        ['SMS manuals distributed to vessels by email — no confirmation that masters read them', 'Revision control tracked in a shared folder — version conflicts common', 'ISM auditors request document evidence manually — 2-day turnaround for audit packs'],
        ['Controlled document library — one current version per document, automatically distributed to all vessels', 'Read receipt tracking — confirm every Master has acknowledged updated procedures', 'One-click ISM audit document pack — all evidence compiled instantly'],
        '2 days → mins', 'ISM audit document<br>pack preparation'],
    ],
    ops: [
      ['radio', 'Operations Director', 'Fleet Ops Strategy · P&L Oversight',
        ['Voyage P&L compiled manually from chartering, port, and technical data sources', 'Fleet operational performance reviewed from 6 separate reports each morning', 'Off-hire and delays not quantified until month-end financial close'],
        ['Live voyage P&L per vessel — freight income vs OPEX, DA, and off-hire costs in real time', 'Single operations dashboard — all voyages, defects, port calls, and fleet KPIs', 'Off-hire tracker — delays logged as they happen, impact on P&L calculated instantly'],
        'Real-time P&L', 'Per voyage — not<br>end-of-month only'],
      ['map', 'Voyage Operations Manager', 'Voyage Planning · Port Coordination',
        ['Port call instructions emailed to agents — no structured acknowledgement or tracking', 'Laytime calculations done manually from NOR and LAYTIME emails after each voyage', 'Vessel ETA changes communicated via WhatsApp — not logged anywhere structured'],
        ['Port Agent Portal: pre-arrival instructions sent directly, acknowledgement recorded instantly', 'Automated laytime calculator — input C/P terms once, system calculates demurrage/despatch per voyage', 'Live voyage tracker — ETA updates logged, visible to all stakeholders in real time'],
        '90% less email', 'Port coordination via<br>structured portal'],
      ['settings', 'Technical Manager', 'Technical Budget · Defect Management',
        ['Technical budget consumed in spreadsheets — overspend only discovered at month-end', 'Defect escalations arrive via email — no structured priority or close-out tracking', 'Contractor coordination done via phone and email — no PO or invoice control'],
        ['Real-time technical budget: every approved PO and invoice updates actuals instantly', 'Defect register with severity classification, contractor assignment, and closure confirmation', 'Full procure-to-pay: PO raised, approved, GRN confirmed, invoice matched — all in one system'],
        'Zero surprises', 'Technical budget<br>overspends — ever'],
      ['construction', 'Port Coordinator', 'Port Calls · DA Management · Agents',
        ['Manages 40+ active port calls via email — instructions, DAs, and updates all in separate threads', 'DA approvals delayed 3-5 days waiting for email sign-off from finance and management', 'PSC inspection results received by email — not linked to vessel defect records'],
        ['Port Agent Portal: all port calls in one structured view, DAs submitted digitally with invoices attached', 'DA approval workflow in Finance module — one-click approval, auto-posted to accounts payable', 'PSC findings automatically linked to QHSE deficiency tracker and vessel record'],
        '3-5 days → same day', 'DA approval cycle<br>time reduction'],
      ['file', 'Charter Party Officer', 'C/P Compliance · Laytime · Claims',
        ['C/P terms transcribed manually into separate laytime spreadsheets per voyage', 'Cargo documentation deadlines missed because no automated reminder system exists', 'Demurrage claims compiled manually from port agent emails — data often incomplete'],
        ['Input C/P terms once — laytime, demurrage/despatch, and NOR compliance calculated automatically', 'Automated cargo documentation deadline alerts before each port call', 'Full voyage log linked to each C/P — demurrage evidence compiled in one click'],
        '100% capture', 'Demurrage claims — no<br>missed recoveries'],
    ],
    finance: [
      ['wallet', 'Finance Director', 'Fleet P&L · Owner Reporting · Strategy',
        ['Vessel-level P&L requires manual consolidation from 5 separate data sources monthly', 'Owner reports take 3 staff members 2 days to compile and format per owner', 'Budget variances discovered only after month-end close — too late to act'],
        ['Live vessel-level P&L per owner — freight, OPEX, DA, payroll, and crew costs consolidated automatically', 'Owner reports auto-generated with branded formatting — one click, distributed via Owner Portal', 'Real-time budget consumption — alerts when any vessel exceeds threshold'],
        '2 days → 1 click', 'Owner report<br>generation time'],
      ['chart', 'Accounts Payable Manager', 'Vendor Invoices · DA Payments · AP',
        ['Vendor invoices arrive by email — manually matched to POs in Excel before payment', 'Duplicate payments happen because no system enforces three-way matching', 'DA final accounts take 5-7 days to approve and post — agents follow up constantly'],
        ['Automated three-way matching: PO vs GRN vs invoice — discrepancies flagged before payment', 'Zero duplicate payments — system blocks posting without matched PO reference', 'DA digital submission via Port Agent Portal — review and approval same day'],
        '$0 duplicates', 'Duplicate payments<br>prevented by 3-way match'],
      ['anchor', 'DA Officer', 'Port Disbursement Accounts',
        ['Receives DA estimates and finals by email — matched manually to port call records', 'DA disputes with agents take weeks because documentation is scattered across emails', '50+ open DAs tracked in a spreadsheet — easy to lose track of outstanding items'],
        ['All DAs submitted digitally via Port Agent Portal — linked to voyage, vessel, and port call record', 'Estimated vs actual DA comparison built in — variances flagged for review automatically', 'DA status dashboard — open, under review, approved, paid — one screen, zero lost items'],
        '50+ DAs managed', 'Without spreadsheets or<br>email chains'],
      ['credit-card', 'Payroll Manager', 'Crew Wages · Allotments · MLC',
        ['Payroll calculated manually from sign-on/off records and CBA rates in spreadsheets', 'Allotment payments processed individually by bank transfer — one by one for 500+ seafarers', 'MLC wage payment compliance evidenced by paper records — audit preparation takes days'],
        ['Payroll auto-calculated from digital sign-on/off records, CBA terms, and contract data', 'Batch allotment processing with currency conversion — 500 seafarers processed in minutes', 'MLC compliance audit pack generated in one click — all wage records, dates, and amounts'],
        'Days → minutes', 'Monthly payroll run<br>for 500+ seafarers'],
      ['clipboard', 'Auditor (Read-Only)', 'Financial Audit · Compliance Review',
        ['Audit evidence requested from multiple departments — weeks of back-and-forth emails', 'No single system of record — auditors receive files from 6 different people in different formats', 'Audit trail gaps discovered only during audit — embarrassing and risky'],
        ['Read-only auditor access — every transaction, approval, and user action is time-stamped and immutable', 'Complete audit trail from PO creation to invoice payment — one continuous log', 'GAAP-compliant financial reports, trial balances, and aged debtors — exportable in any format'],
        'Zero gaps', 'In financial audit trail<br>— every action logged'],
    ],
    qhse: [
      ['shield', 'DPA', 'ISM Compliance · Safety Management',
        ['ISM non-conformities tracked in spreadsheets — close-out status unknown until next audit', 'Incident reports arrive by email — root cause and corrective action tracking is informal', 'PSC readiness assessed manually — no fleet-wide risk score exists before inspector boards'],
        ['ISM NCR register with responsible party, close-out deadline, and evidence attachment — always current', 'Incident reporting workflow: photos, root cause categories, corrective actions — all tracked to closure', 'PSC risk score per vessel — DPA knows which vessels need attention before the port call'],
        '40% fewer', 'PSC deficiencies<br>within 12 months'],
      ['search', 'Fleet Safety Officer', 'Near-Miss · Drills · Safety Culture',
        ['Near-miss reports submitted on paper — shore team receives them monthly in a bundle', 'Drill completion tracked via vessel reports emailed monthly — data always 4 weeks old', 'LTIF and safety KPIs calculated manually quarterly — reactive, not proactive'],
        ['Digital near-miss reporting — submitted onboard, visible on shore within minutes', 'Drill scheduler: plans, records, scores, and debrief notes — real-time compliance per vessel', 'Live safety KPI dashboard: LTIF, near-miss rate, drill completion — updated continuously'],
        'Real-time LTIF', 'Safety KPIs — not<br>quarterly calculations'],
      ['pen', 'QHSE Manager', 'Audit Scheduling · Findings · ISO',
        ['ISM, ISO 9001, and MLC audit schedules managed in a shared calendar — no structured follow-up', 'Audit findings emailed to responsible parties — response and close-out tracking is informal', 'Preparing for certification renewal requires 2 weeks of document gathering'],
        ['Audit planner with ISM, ISO, and MLC checklists — findings raised digitally with deadline and responsible party', 'Finding close-out tracked automatically — escalated if overdue, evidence attached per finding', 'Certification renewal pack generated in one click — all evidence compiled from the QHSE module'],
        '2 weeks → 1 click', 'Audit evidence pack<br>preparation time'],
      ['lock', 'PSC Coordinator', 'Port State Control · Deficiency Tracking',
        ['PSC inspection results received by email — manually entered into a spreadsheet after each inspection', 'Deficiency rectification tracked informally — no assurance every item is closed before next port call', 'Fleet PSC performance statistics compiled manually once per quarter'],
        ['Port Agent Portal: PSC reports filed directly — deficiencies automatically entered into the tracker', 'Each deficiency assigned responsible party with close-out deadline — evidence required before marking closed', 'Fleet PSC dashboard: detention rate, deficiency frequency, MoU performance — updated after every inspection'],
        '0 detentions', 'Goal achievable with<br>Deficiency tracking'],
      ['leaf', 'Environmental Officer', 'MARPOL · CII · EU ETS · FuelEU',
        ['MARPOL Oil Record Book maintained on paper per vessel — shore team has no visibility until vessel calls port', 'CII scores calculated manually from voyage reports — time-consuming and prone to error', 'EU ETS verified emissions reports compiled manually by external consultant — expensive and slow'],
        ['Digital ORB, GRB, and Garbage Record Books — entries made onboard, visible on shore immediately', 'CII score auto-calculated per voyage from fuel consumption and distance data', 'EU ETS and FuelEU Maritime compliance reports auto-generated — no external consultant needed'],
        '100% automated', 'MARPOL records<br>and CII reporting'],
    ],
    warehouse: [
      ['package', 'Warehouse Manager', 'Inventory Control · Multi-Location',
        ['Stock levels across 3 warehouse locations reconciled manually monthly — rarely accurate mid-month', 'Vessel stockout emergencies happen because reorder triggers don\'t exist — last-minute air freight costs', 'IMDG dangerous goods lists updated manually for each vessel departure'],
        ['Real-time bin-level stock across all locations — updated instantly with every goods movement', 'Automated reorder triggers: when stock falls below minimum, purchase requisition raised automatically', 'IMDG classifications stored per item — dangerous goods declarations auto-generated for vessel loading'],
        'Zero stockouts', 'Critical spares — auto-<br>reorder prevents vessel delays'],
      ['tag', 'Store Keeper', 'Goods Receipt · Dispatch · Inspection',
        ['Goods received against paper delivery notes — PO matching done manually hours later', 'Dispatch confirmations sent by email — vessel ROB not updated until next monthly report', 'Quality discrepancies reported via WhatsApp — no formal rejection process linked to purchasing'],
        ['Digital GRN against PO — quantity, quality, and condition recorded, discrepancies flagged to purchasing instantly', 'Dispatch confirmation updates vessel ROB automatically — shore team sees current stock without waiting for reports', 'Rejection workflows linked directly to vendor records — poor quality logged against vendor performance score'],
        'Instant ROB updates', 'Vessel inventory accurate<br>in real-time'],
      ['refresh', 'Inventory Controller', 'Reorder Management · Stock Analytics',
        ['Minimum stock levels set once per year — never reviewed or adjusted for seasonality', 'Slow-moving and dead stock identified only during annual physical stocktake', 'Inventory cost allocation to vessels done manually at month-end from delivery records'],
        ['Dynamic minimum stock levels — configurable per item with automated reorder generation', 'Slow-moving stock report available anytime — reduce over-stocking before capital is tied up', 'Every stock movement linked to originating PO — vessel cost allocation done automatically in real time'],
        '15-25%', 'Inventory cost reduction<br>through optimised reorders'],
      ['truck', 'Dispatch Coordinator', 'Vessel Delivery · Logistics',
        ['Vessel requisitions arrive by email from masters — consolidated manually before warehouse is contacted', 'Dispatch timing coordinated by phone with port agents — no structured delivery confirmation', 'Air freight costs soar when urgent deliveries are needed because planning is reactive'],
        ['Vessel requisitions submitted digitally — automatically routed to warehouse and purchasing based on stock', 'Delivery coordination via Port Agent Portal — dispatch schedule linked to port call dates', 'Proactive dispatch planning: upcoming port calls visible weeks ahead — zero last-minute air freight'],
        'Air freight eliminated', 'Through proactive<br>port-call aligned dispatch'],
    ],
    purchasing: [
      ['cart', 'Purchasing Manager', 'Spend Analytics · Vendor Management',
        ['Annual spend analytics done by exporting POs to Excel quarterly — always out of date', 'Vendor performance tracked informally — no data to support contract renegotiation', 'Procurement policy compliance unverifiable — buyers approve their own orders in some cases'],
        ['Live spend analytics: top vendors, spend by category, vessel, and budget line — updated with every PO', 'Vendor performance scores: delivery reliability, quality ratings, price competitiveness — data-backed negotiations', 'Value-based approval matrix enforced by the system — no buyer can approve their own order'],
        '8-12% savings', 'Procurement cost reduction<br>through spend visibility'],
      ['chart', 'Senior Buyer', 'RFQ Management · Vendor Comparison',
        ['RFQs sent individually by email to each vendor — quote comparison done manually in Excel', 'Vendor responses arrive across different email threads — easy to miss submissions or mix up quotes', 'Purchase history per vendor not accessible when negotiating — buyers negotiate blind'],
        ['RFQ sent to all approved vendors in one click — quotes received in the platform, compared side-by-side', 'Vendor quote comparison matrix: price, delivery time, quality rating, and previous performance', 'Full purchase history per vendor accessible during negotiation — data-backed conversations'],
        '3× faster RFQ', 'Quote comparison vs<br>manual email process'],
      ['pen', 'Buyer', 'Day-to-Day Procurement · PO Processing',
        ['Vessel requisitions arrive by email — manually transcribed into PO system, errors common', 'Approval status tracked by chasing managers — no structured visibility into where a PO is stuck', 'Vessel officers have no visibility into their requisitions once submitted — constant follow-up calls'],
        ['Digital requisition to PO — no transcription, no email, vessel officer tracks status live', 'Approval workflow dashboard — see exactly where each PO is in the approval chain', 'Vessel officers receive automatic status updates — zero follow-up calls to shore'],
        'Zero transcription', 'Errors from requisition<br>to PO process'],
      ['check', 'Approval Authority', 'Value-Based Approval · Budget Control',
        ['Approvals arrive by email — no context about budget remaining or vendor history', 'Approving without seeing whether budget is available in real time — overspend risk', 'No audit trail — impossible to prove who approved what and when after the fact'],
        ['Approval request shows: budget line remaining, vendor history, comparable POs — all context in one screen', 'Budget availability checked automatically before PO reaches approver — no overspend risk', 'Immutable approval audit trail — every decision time-stamped, user-attributed, and permanent'],
        'Full context', 'Budget and vendor data<br>visible at point of approval'],
      ['factory', 'Vendor Manager', 'Vendor Registry · Performance · Onboarding',
        ['Approved vendor list maintained in a shared Excel file — updated irregularly, version conflicts common', 'Non-approved vendors used by buyers because the approved list is hard to find and check', 'New vendor onboarding done by email — documentation collected in folders with no structured process'],
        ['Centralised vendor registry: approval status, categories, performance scores — enforced at PO creation', 'Buyers can only raise POs to approved vendors — system blocks non-approved vendor selection', 'Digital vendor onboarding workflow: document submission, review, and approval — all tracked to completion'],
        'Zero unapproved', 'Vendors used — strict<br>compliance enforced'],
    ],
  }

  return (
    <section className="section showcase-section reveal" id="showcase">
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
        <div className="rim-tabs-wrap reveal d1">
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
        <div className="rim-panels-wrap reveal d2">
          {depts.map((d, i) => (
            <div
              className={`rim-panel${i === 0 ? ' active' : ''}`}
              key={d.id}
              data-dept={d.id}
            >
              <div className="rim-dept-head">
                <div className="rim-dept-icon"><AppIcon name={deptHeads[d.id][0]} size={24} /></div>
                <div className="rim-dept-title">{deptHeads[d.id][1]}</div>
                <div className="rim-dept-meta">{deptHeads[d.id][2]}</div>
              </div>
              <div className="rim-cards" id={`cards-${d.id}`}>
                {cards[d.id].map((c, i) => (
                  <RoleCard
                    key={i}
                    icon={c[0]}
                    role={c[1]}
                    tag={c[2]}
                    pain={c[3]}
                    gain={c[4]}
                    metric={c[5]}
                    metricLbl={c[6]}
                  />
                ))}
              </div>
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
      type: 'External Portal 01 // Manning Agents',
      title: 'Manning Agent Portal',
      p: 'Ship management companies work with dozens of manning agents across the Philippines, India, Eastern Europe, and Southeast Asia. Managing those relationships through email is where critical information gets lost — wrong certificates, delayed sign-ons, missing medicals. The Manning Agent Portal gives every approved crewing agent a secure workspace to collaborate with your HR team in real time, scoped only to their assigned vessels and open positions. The result: 200+ emails eliminated per week, zero missed crew changes due to documentation gaps.',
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
      type: 'External Portal 02 // Port Agents',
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
      type: 'Self-Service Portal 03 // Seafarers',
      title: 'Seafarer Self-Service Portal',
      p: 'Seafarers are the most underserved users in ship management technology. They spend months at sea with limited access to their own payslips, certificate status, and employment records — and when they need information, they call your HR team, creating constant administrative burden on shore staff. The DexCentral Seafarer Portal gives every mariner in your pool their own secure digital profile accessible from any device, anywhere in the world. HR inbound queries reduce by up to 60% within the first 90 days. Crew satisfaction and retention measurably improve.',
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
    <section className="section portals-section reveal" id="portals">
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
            <div className={`p-card reveal ${p.delay}`} key={p.title}>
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
    ['users', 'HR / Crewing', '5 roles', true],
    ['ship', 'Vessel Management', '3 roles', false],
    ['settings', 'Operations & Technical', '3 roles', false],
    ['wallet', 'Finance', '4 roles', false],
    ['shield', 'QHSE', '3 roles', false],
    ['package', 'Warehouse', '2 roles', false],
    ['cart', 'Purchasing', '3 roles', false],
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
    <section className="section rbac-section reveal" id="rbac">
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
          <div className="rbac-text reveal-l">
            <h3>Mirror Your Org Structure.<br />Down to Every Permission.</h3>
            <p>
              DexCentral's permission architecture operates at five levels simultaneously: Platform (entire system), Department (e.g., Finance only), Module (e.g., AP invoices only), Vessel (e.g., only assigned ships), and Action (view / create / edit / approve / export / admin). Combine those five dimensions and you can express any access rule your organisation requires — without writing a single line of code. Roles are assigned by your Platform Admin, take effect immediately across all sessions, and every change is logged in the audit trail.
            </p>
            <div className="layer-list">
              {layers.map(([ic, lbl, cnt, on], i) => (
                <div className={`layer${on ? ' on' : ''}`} key={i}>
                  <span className="layer-ico"><AppIcon name={ic} /></span>
                  <span className="layer-lbl">{lbl}</span>
                  <span className="layer-cnt">{cnt}</span>
                </div>
              ))}
            </div>
          </div>
          <div className="rbac-matrix reveal-r">
            <div className="mx-title">// Permission Matrix — HR / Crewing Module</div>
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
            <p
              style={{
                fontSize: '.6rem',
                color: 'var(--muted)',
                marginTop: '.85rem',
                fontFamily: "'JetBrains Mono',monospace",
              }}
            >
              ✓ FULL &nbsp;|&nbsp; R RESTRICTED SCOPE &nbsp;|&nbsp; — NO ACCESS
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
      body: "Crew travel is one of the most operationally complex activities in ship management. Every crew change involves flights from multiple countries, transit hotels, visa coordination, airport transfers, and documentation — under time pressure because vessels don't wait for delayed seafarers. DexCentral integrates a B2B travel partner network directly inside the HR & Crewing module. When a crewing officer confirms a joining date and port, the platform initiates a travel booking request to approved travel partners with all details pre-populated — name, nationality, passport number, joining port, and required arrival time. Partners respond with itinerary options inside the platform. The crewing officer selects and confirms. Tickets auto-attach to the seafarer's profile and appear in the Seafarer Portal. All costs code to the relevant vessel and voyage and post to Finance — zero manual data re-entry at any step." },
    { ico: 'link', title: 'Cross-Module Workflow Automation', delay: 'd1',
      body: "The real power of DexCentral is not any single module in isolation — it is what happens when all seven modules work together without human handoffs. When a crewing officer confirms a relief date in HR, the system automatically sends a crew change instruction to the Port Agent Portal for the joining port, generates a travel booking request to the travel partner integration, creates a stores requisition for joining crew cabin stores in Purchasing, initiates payroll for the departing seafarer's final wages in Finance, and sends joining instructions to the seafarer through their self-service portal — all without the crewing officer making a single additional click. The same intelligence applies across every major operational event in the platform, creating a genuinely connected maritime management system rather than just shared data storage." },
    { ico: 'chart', title: 'Unified Fleet Analytics & Owner Reporting', delay: 'd2',
      body: "Ship owners, investors, and board-level executives need a clear, consolidated view of fleet performance without wading through operational detail. DexCentral's analytics layer pulls live data from every module — OPEX vs budget by vessel, crew complement percentage, QHSE KPIs, PSC rates, procurement spend by category, inventory turnover, and CII scores — presented in configurable dashboards filterable by fleet, vessel type, owner, or date range. For third-party ship managers, DexCentral generates monthly owner reports automatically — formatted to your brand, populated with actual operational and financial data, and delivered through the Owner Reporting Portal with drill-down to individual transaction level. All data also pushes to external BI tools via REST API — integrating into your owner's reporting infrastructure rather than replacing it." },
  ]
  return (
    <section className="section int-section reveal">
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
            <div className={`int-card reveal ${c.delay}`} key={c.title}>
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
    ['01', 'Discovery & Workflow Mapping', 'Our maritime implementation consultants spend three days with your department heads mapping every existing workflow — crew rotations, PO approvals, DA processing, audit tracking. We document your approval hierarchy and design your full RBAC permission matrix before writing a single configuration rule.', 'd1'],
    ['02', 'Data Migration & Validation', 'We migrate your existing data — crew profiles, STCW certificate records, vessel particulars, PMS histories, vendor master data, open POs, financial chart of accounts, and historical transactions — with full validation checks. Every migrated record is verified against the source before sign-off. Typical migrations complete within five business days.', 'd2'],
    ['03', 'Configuration & RBAC Setup', 'We configure every module to your specific workflows — approval thresholds, notification rules, document templates, reporting formats, and external portal access for your agents. Your complete RBAC permission matrix is built and tested with UAT conducted by your department heads before any data goes live.', 'd1'],
    ['04', 'Training, Go-Live & Hypercare', 'Department-specific training using your actual data in a sandbox environment. Go-live is supported by a dedicated implementation manager for 30 days with same-day resolution SLAs for any configuration issues. After hypercare, you transition to our 24/7 maritime support team.', 'd2'],
  ]
  return (
    <section className="section process-section reveal">
      <div className="site-container">
        <div className="section-head section-head--center">
          <div>
            <div className="eyebrow">Onboarding</div>
            <h2 className="display">Go Live in<br />Just Four Weeks.</h2>
            <p className="section-sub">
              Whether you run 3 vessels or 300, our four-step rollout is fixed in time and delivered by maritime specialists — not generic software consultants.
            </p>
          </div>
        </div>
        <div className="steps-grid">
          {steps.map(([n, t, p, d]) => (
            <div className={`step reveal ${d}`} key={n}>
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
                  <a href="mailto:hello@dexcentral.com" className="cd-val">hello@dexcentral.com</a>
                </div>
              </div>
              <div className="cd-item">
                <div className="cd-icon"><AppIcon name="phone" /></div>
                <div>
                  <div className="cd-label">Call Us</div>
                  <a href="tel:+6500000000" className="cd-val">+65 0000 0000</a>
                </div>
              </div>
              <div className="cd-item">
                <div className="cd-icon"><AppIcon name="globe" /></div>
                <div>
                  <div className="cd-label">Headquarters</div>
                  <div className="cd-val">Singapore · Dubai · Hamburg</div>
                </div>
              </div>
            </div>

            <div className="contact-steps">
              <div className="cs-step"><span className="cs-num">01</span><div><strong>Submit your details</strong><br /><span>Tell us your fleet size and key departments</span></div></div>
              <div className="cs-step"><span className="cs-num">02</span><div><strong>We reach out within 24 hrs</strong><br /><span>A maritime specialist will contact you</span></div></div>
              <div className="cs-step"><span className="cs-num">03</span><div><strong>Live platform walkthrough</strong><br /><span>See your exact workflows — not a generic demo</span></div></div>
            </div>
          </div>

          <div className="contact-right">
            <div className="contact-form-wrap">
              <div className="form-header">
                <div className="form-title">Book Your Demo</div>
                <div className="form-sub">A maritime specialist will reach out within 24 hours.</div>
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
                <p>A DexCentral maritime specialist will contact you within 24 hours.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ───────────────────────────── FOOTER ───────────────────────────── */
function FooterSection() {
  return (
    <footer>
      <div className="site-container">
        <div className="footer-grid">
          <div className="footer-brand">
            <a href="#" className="logo">
              <img
                src={LOGO}
                alt="DexCentral"
                style={{ height: 48, width: 'auto', objectFit: 'contain', display: 'block', borderRadius: 4 }}
              />
            </a>
            <p>
              One platform for ship management — connecting crewing, vessels, operations, finance and compliance for the global maritime industry.
            </p>
          </div>
          <div className="footer-col">
            <h4>Platform</h4>
            <ul>
              <li><a href="#ch-hr">HR / Crewing</a></li>
              <li><a href="#ch-vessel">Vessel Management</a></li>
              <li><a href="#ch-ops">Operations &amp; Tech</a></li>
              <li><a href="#ch-finance">Finance</a></li>
              <li><a href="#ch-qhse">QHSE</a></li>
              <li><a href="#ch-wh">Warehouse</a></li>
              <li><a href="#ch-pur">Purchasing</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Portals</h4>
            <ul>
              <li><a href="#portals">Manning Agent</a></li>
              <li><a href="#portals">Port Agent</a></li>
              <li><a href="#portals">Seafarer Self-Service</a></li>
              <li><a href="#portals">Owner Reporting</a></li>
            </ul>
          </div>
          <div className="footer-col">
            <h4>Company</h4>
            <ul>
              <li><a href="#">About DexCentral</a></li>
              <li><a href="#contact">Request a Demo</a></li>
              <li><a href="#showcase">Role Impact</a></li>
              <li><a href="mailto:hello@dexcentral.com">Email Us</a></li>
              <li><a href="#">Privacy Policy</a></li>
            </ul>
          </div>
        </div>
        <div className="footer-bottom">
          <span>© 2026 DexCentral. All rights reserved.</span>
          <span style={{ fontFamily: "'JetBrains Mono',monospace", fontSize: '.7rem', display: 'inline-flex', alignItems: 'center', gap: 6 }}>
            BUILD FOR THE GLOBAL MARITIME INDUSTRY <AppIcon name="waves" size={14} />
          </span>
        </div>
      </div>
    </footer>
  )
}
