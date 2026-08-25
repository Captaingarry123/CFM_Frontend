import { Link } from 'react-router-dom'
import '../landing.css'

const LOGO = '/logo_dex.png?v=3'

export default function About() {
  return (
    <div className="dexcentral-root">
      <nav id="nav">
        <Link to="/" className="logo">
          <img src={LOGO} alt="DexCentral" className="logo-img" />
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/#contact">Contact</Link></li>
        </ul>
        <div className="nav-actions">
          <Link to="/#contact" className="nav-cta">Request Demo</Link>
        </div>
      </nav>

      <section className="section" style={{ paddingTop: '7rem' }}>
        <div className="site-container">
          <div className="eyebrow">About DexCentral</div>
          <h1 className="display" style={{ marginBottom: '1.25rem' }}>
            Three and a half years building<br />a maritime platform — honestly.
          </h1>
          <p className="section-sub" style={{ maxWidth: '42rem' }}>
            DexCentral has been in continuous development since 12 January 2023. It is not yet running a customer fleet. We would rather say that than invent proof.
          </p>
          <p className="section-sub" style={{ maxWidth: '42rem', marginTop: '1rem' }}>
            The product is seven modules and twenty-nine role portals — from Master and Chief Engineer down to AB on deck, across every shore department, and out to manning agents, vendors and port agents. Built for ship managers, not a generic ERP with ship words pasted on.
          </p>
          <p className="section-sub" style={{ maxWidth: '42rem', marginTop: '1rem' }}>
            We are opening the platform to a small number of design-partner fleets. If you want direct access to the team that built it, and real influence over what ships next — <Link to="/#design-partners">talk to us</Link>.
          </p>
          <p className="section-sub" style={{ maxWidth: '42rem', marginTop: '1.5rem' }}>
            Contact: <a href="mailto:hello@dexcentral.net">hello@dexcentral.net</a>
          </p>
          <p style={{ marginTop: '2rem' }}>
            <Link to="/" className="btn-outline">← Back to home</Link>
          </p>
        </div>
      </section>
    </div>
  )
}
