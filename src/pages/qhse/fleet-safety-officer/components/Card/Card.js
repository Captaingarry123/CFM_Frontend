import './Card.css'

// Why: titled container for a table or form section.
function Card({ title, icon, action, children }) {
  return (
    <section className="card">
      <div className="card__head">
        <h3>
          {icon && <i className={`fa-solid ${icon}`} />}
          {title}
        </h3>
        {action}
      </div>
      {children}
    </section>
  )
}

export default Card
