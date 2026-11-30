import PageHeader from '../components/PageHeader/PageHeader'
import { reportCards } from '../shared/constants/staticContent'
import { useForms } from '../stores/FormContext'
import './ReportsPage.css'

function ReportsPage() {
  const { openForm } = useForms()
  return (
    <>
      <PageHeader title="Reports" subtitle="Generate reports from your records">
        <button type="button" className="btn btn--primary" onClick={() => openForm('m-report')}>
          <i className="fa-solid fa-file-export" /> Generate
        </button>
      </PageHeader>

      <div className="report-grid">
        {reportCards.map((card) => (
          <div key={card.name} className="report-card">
            <div className="report-card__name">{card.name}</div>
            <div className="report-card__desc">{card.desc}</div>
            <button
              type="button"
              className={`btn${card.primary ? ' btn--primary' : ''}`}
              onClick={() => openForm('m-report')}
            >
              Generate
            </button>
          </div>
        ))}
      </div>
    </>
  )
}

export default ReportsPage
