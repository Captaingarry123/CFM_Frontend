import { useNavigate } from 'react-router-dom'
import { useForms } from '../../stores/FormContext'
import { portalPath } from '../../shared/config/nav/fleetSafetyOfficer'
import './TileGrid.css'

// Why: clickable tiles used by Create Record and the Dashboard quick-create card.
// A tile with `form` opens that form; a tile with `goto` opens that page.
function TileGrid({ items, compact = false }) {
  const { openForm } = useForms()
  const navigate = useNavigate()
  return (
    <div className={`tiles${compact ? ' tiles--compact' : ''}`}>
      {items.map((item) => (
        <button
          key={item.name}
          type="button"
          className="tile"
          onClick={() => {
            if (item.form) openForm(item.form)
            else if (item.goto) navigate(portalPath(item.goto))
          }}
        >
          <span className="tile__icon">
            <i className={`fa-solid ${item.icon}`} />
          </span>
          <span>
            <span className="tile__name">{item.name}</span>
            <span className="tile__desc">{item.desc}</span>
          </span>
        </button>
      ))}
    </div>
  )
}

export default TileGrid
