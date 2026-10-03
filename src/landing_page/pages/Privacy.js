import { Link } from 'react-router-dom'
import LandingNav from '../LandingNav'
import LandingFooter from '../LandingFooter'
import '../landing.css'

export default function Privacy() {
  return (
    <div className="dexcentral-root">
      <LandingNav />

      <section className="section landing-subpage">
        <div className="site-container" style={{ maxWidth: '52rem' }}>
          <div className="eyebrow">Legal</div>
          <h1 className="display" style={{ marginBottom: '1rem' }}>Privacy Policy</h1>
          <p className="section-sub">Last updated: August 2026</p>

          <h3>Data controller</h3>
          <p className="section-sub">
            DexCentral, 12 Maranoa St, Parramatta Park, Cairns QLD 4870, Australia.
            Contact: <a href="mailto:hello@dexcentral.net">hello@dexcentral.net</a>
          </p>

          <h3>What we collect</h3>
          <p className="section-sub">
            When you submit a demo request or a seafarer manning-pool application, we collect the details you provide — which may include name, contact details, nationality, employment history, and uploaded documents such as a CV.
          </p>

          <h3>Why we collect it</h3>
          <p className="section-sub">
            To respond to demo requests, to review manning-pool applications, and — where you have consented — to share relevant seafarer profiles with approved shipping companies for recruitment purposes.
          </p>

          <h3>Retention</h3>
          <p className="section-sub">
            Application and contact records are retained for up to 24 months unless you ask us to delete them sooner, or a longer period is required by law.
          </p>

          <h3>Your rights</h3>
          <p className="section-sub">
            You may request access, correction, or deletion of your personal data by emailing{' '}
            <a href="mailto:hello@dexcentral.net">hello@dexcentral.net</a> with the subject line “Data deletion request”.
            If you are in the EU/EEA, you may also lodge a complaint with your local supervisory authority.
          </p>

          <h3>Security</h3>
          <p className="section-sub">
            Uploaded documents are stored with access limited to authorised DexCentral personnel. We do not sell personal data.
          </p>

          <p style={{ marginTop: '2rem' }}>
            <Link to="/" className="btn-outline">← Back to home</Link>
          </p>
        </div>
      </section>

      <LandingFooter />
    </div>
  )
}
