import { Link, useNavigate } from 'react-router-dom'
import '../landing.css'

const LOGO = '/logo_dex.png?v=3'

/** Seafarer entry — opens the manning-pool form on the home page (kept off buyer primary nav). */
export default function Seafarers() {
  const navigate = useNavigate()

  const openForm = () => {
    navigate('/?apply=1')
  }

  return (
    <div className="dexcentral-root">
      <nav id="nav">
        <Link to="/" className="logo">
          <img src={LOGO} alt="DexCentral" className="logo-img" />
        </Link>
        <ul className="nav-links">
          <li><Link to="/">Home</Link></li>
          <li><Link to="/privacy">Privacy Policy</Link></li>
        </ul>
        <div className="nav-actions">
          <button type="button" className="nav-cta" onClick={openForm}>
            Open Application
          </button>
        </div>
      </nav>

      <section className="section" style={{ paddingTop: '7rem', minHeight: '70vh' }}>
        <div className="site-container">
          <div className="eyebrow">For Seafarers</div>
          <h1 className="display" style={{ marginBottom: '1rem' }}>
            DexCentral Manning Pool
          </h1>
          <p className="section-sub" style={{ maxWidth: '36rem' }}>
            Submit your profile to the manning pool. Before you apply, please read our{' '}
            <Link to="/privacy">Privacy Policy</Link>.
          </p>
          <div className="hero-btns" style={{ marginTop: '1.5rem' }}>
            <button type="button" className="btn-primary" onClick={openForm}>
              Open application form
            </button>
            <Link to="/" className="btn-outline">Back to DexCentral</Link>
          </div>
        </div>
      </section>
    </div>
  )
}
