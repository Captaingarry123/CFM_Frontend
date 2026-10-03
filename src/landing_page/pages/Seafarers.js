import { Link, useNavigate } from 'react-router-dom'
import LandingNav from '../LandingNav'
import LandingFooter from '../LandingFooter'
import '../landing.css'

/** Seafarer entry — opens the manning-pool form on the home page (kept off buyer primary nav). */
export default function Seafarers() {
  const navigate = useNavigate()

  const openForm = () => {
    navigate('/?apply=1')
  }

  return (
    <div className="dexcentral-root">
      <LandingNav />

      <section className="section landing-subpage" style={{ minHeight: '70vh' }}>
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

      <LandingFooter />
    </div>
  )
}
