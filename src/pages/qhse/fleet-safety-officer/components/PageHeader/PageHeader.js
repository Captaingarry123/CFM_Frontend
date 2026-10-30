import './PageHeader.css'

// Why: every page starts with the same title / subtitle / action-buttons row.
function PageHeader({ title, subtitle, children }) {
  return (
    <div className="page-header">
      <div>
        <h2>{title}</h2>
        <p>{subtitle}</p>
      </div>
      <div className="page-header__actions">{children}</div>
    </div>
  )
}

export default PageHeader
