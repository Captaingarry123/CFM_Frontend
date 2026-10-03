import { useEffect, useRef, useState } from 'react'
import toast from 'react-hot-toast'
import LandingFooter from '../LandingFooter'
import ProductPreviewModal from '../ProductPreviewModal'
import SimplifiedHomeSections from '../SimplifiedHomeSections'
import { runDexCentralScripts } from '../scripts'
import { submitPreviewDemoRequest } from '../../utils/productPreviewAccess'
import { AppIcon } from '../icons'
import '../landing.css'
import '../homepage-simplified.css'

const LOGO = '/logo_dex.png?v=3'

const PAGE_TITLE = 'DexCentral — Ship Management Platform'
const PAGE_DESCRIPTION =
  'DexCentral is one ship management platform — crew on board and teams ashore work from the same record, with manning agents, vendors and port agents connected in real time.'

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
      {/* â•â• NAV â•â• */}
      <nav id="nav" className={mobileNavOpen ? 'nav-open' : ''}>
        <a href="#" className="logo" onClick={closeMobileNav}>
          <img
            src={LOGO}
            alt="DexCentral — Connecting Maritime Operations"
            className="logo-img"
          />
        </a>
        <ul className="nav-links">
          <li><a href="#why" onClick={closeMobileNav}>Why one record</a></li>
          <li><a href="#crew" onClick={closeMobileNav}>Who uses it</a></li>
          <li><a href="#preview" onClick={closeMobileNav}>Product</a></li>
          <li><a href="#contact" onClick={closeMobileNav}>Contact</a></li>
        </ul>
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

      {/* â•â• CREW REGISTRATION MODAL â•â• */}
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
                  <div className="cv-sub">PDF, DOC or DOCX Â· Max 5MB</div>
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

      <SimplifiedHomeSections />

      <ContactSection />

      <ProductPreviewModal />
      <LandingFooter />
    </div>
  )
}
const DEMO_DEPARTMENT_OPTIONS = [
  'HR & Crewing',
  'Vessel Management',
  'Operations & Tech',
  'Finance',
  'QHSE',
  'Warehouse',
  'Purchasing',
  'All Modules',
];

const INITIAL_DEMO_FORM = {
  fullName: '',
  jobTitle: '',
  company: '',
  fleetSize: '',
  workEmail: '',
  departments: ['HR & Crewing'],
  notes: '',
};

function ContactSection() {
  const [form, setForm] = useState(INITIAL_DEMO_FORM);
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const updateField = (field) => (event) => {
    setForm((current) => ({ ...current, [field]: event.target.value }));
  };

  const toggleDepartment = (label) => {
    setForm((current) => {
      const selected = new Set(current.departments);
      if (selected.has(label)) selected.delete(label);
      else selected.add(label);
      return { ...current, departments: [...selected] };
    });
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (submitting) return;

    setSubmitting(true);
    try {
      await submitPreviewDemoRequest({
        fullName: form.fullName.trim(),
        jobTitle: form.jobTitle.trim(),
        company: form.company.trim(),
        fleetSize: form.fleetSize.trim(),
        workEmail: form.workEmail.trim(),
        departments: form.departments,
        notes: form.notes.trim(),
      });
      setSubmitted(true);
      setForm(INITIAL_DEMO_FORM);
    } catch (error) {
      toast.error(error.response?.data?.message || error.message || 'Could not send your request.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section className="section contact-section" id="contact">
      <div className="site-container">
        <div className="contact-grid">
          <div className="contact-left">
            <h2 className="display">Built by people who have worked at sea and ashore.</h2>
            <p className="contact-lead">
              Capt. Gary Glover, a Class 1 Master Mariner, spent twenty years with Farstad Shipping in
              command of offshore vessels. In 2016 he came ashore as a port manager, then marine
              superintendent. His co-founder, Ganesh Yenugandhula, has worked in crewing and marine
              operations since 2018.
            </p>
            <p className="contact-lead">
              DexCentral grew out of the problems their team at Charter Fleet Marine handled every day.
            </p>
            <p className="contact-lead">
              Tell us about your fleet and the roles you care about. We&apos;ll walk you through those
              workspaces, one by one, with demonstration data.
            </p>

            <div className="contact-details">
              <div className="cd-item">
                <div className="cd-icon"><AppIcon name="mail" /></div>
                <div>
                  <div className="cd-label">Email</div>
                  <a href="mailto:hello@dexcentral.net" className="cd-val">hello@dexcentral.net</a>
                </div>
              </div>
              <div className="cd-item">
                <div className="cd-icon"><AppIcon name="globe" /></div>
                <div>
                  <div className="cd-label">Office</div>
                  <div className="cd-val">
                    12 Maranoa St, Parramatta Park<br />
                    Cairns QLD 4870, Australia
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
              {!submitted ? (
              <form className="contact-form" id="contactForm" onSubmit={handleSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label>Full Name *</label>
                    <input
                      type="text"
                      placeholder="Capt. John Smith"
                      value={form.fullName}
                      onChange={updateField('fullName')}
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div className="form-group">
                    <label>Job Title *</label>
                    <input
                      type="text"
                      placeholder="Fleet Manager"
                      value={form.jobTitle}
                      onChange={updateField('jobTitle')}
                      required
                      disabled={submitting}
                    />
                  </div>
                </div>
                <div className="form-row">
                  <div className="form-group">
                    <label>Company *</label>
                    <input
                      type="text"
                      placeholder="ABC Ship Management"
                      value={form.company}
                      onChange={updateField('company')}
                      required
                      disabled={submitting}
                    />
                  </div>
                  <div className="form-group">
                    <label>Fleet Size</label>
                    <select value={form.fleetSize} onChange={updateField('fleetSize')} disabled={submitting}>
                      <option value="">Select fleet size</option>
                      <option>1–5 vessels</option>
                      <option>6–15 vessels</option>
                      <option>16–30 vessels</option>
                      <option>30–50 vessels</option>
                      <option>50+ vessels</option>
                    </select>
                  </div>
                </div>
                <div className="form-group">
                  <label>Work Email *</label>
                  <input
                    type="email"
                    placeholder="you@company.com"
                    value={form.workEmail}
                    onChange={updateField('workEmail')}
                    required
                    disabled={submitting}
                  />
                </div>
                <div className="form-group">
                  <label>Departments you want to see</label>
                  <div className="dept-check-grid">
                    {DEMO_DEPARTMENT_OPTIONS.map((label) => (
                      <label className="dept-chk" key={label}>
                        <input
                          type="checkbox"
                          checked={form.departments.includes(label)}
                          onChange={() => toggleDepartment(label)}
                          disabled={submitting}
                        />
                        {' '}
                        {label}
                      </label>
                    ))}
                  </div>
                </div>
                <div className="form-group">
                  <label>Anything specific?</label>
                  <textarea
                    placeholder="e.g. We manage 12 vessels and need to replace our crewing software..."
                    rows="3"
                    value={form.notes}
                    onChange={updateField('notes')}
                    disabled={submitting}
                  />
                </div>
                <button type="submit" className="btn-primary form-submit" disabled={submitting}>
                  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                  {submitting ? 'Sending…' : 'Send Request'}
                </button>
              </form>
              ) : (
              <div className="form-success" id="formSuccess">
                <div className="success-ico"><AppIcon name="check" size={48} /></div>
                <div className="success-title">Request Sent!</div>
                <p>A DexCentral maritime specialist will contact you within one business day.</p>
              </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

