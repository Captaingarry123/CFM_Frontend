import PageHeader from '../components/PageHeader/PageHeader'
import Card from '../components/Card/Card'
import Badge from '../components/Badge/Badge'
import { accessRows } from '../shared/constants/staticContent'

// access class from the reference -> badge colour
const accessColor = { full: 'green', appr: 'blue', view: 'gray', hid: 'red' }

// Read-only access matrix. Permissions are managed by the DPA, not by this user.
function SettingsPage() {
  return (
    <>
      <PageHeader title="Settings & Access" subtitle="Your permissions — managed by the DPA" />
      <Card title="Fleet Safety Officer (L2) — Access" action={<Badge>Read only</Badge>}>
        <div className="table-wrap">
          <table className="table">
            <thead>
              <tr>
                <th>Module</th>
                <th>Access</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {accessRows.map(([module, access, notes, kind]) => (
                <tr key={module}>
                  <td>{module}</td>
                  <td>
                    <Badge color={accessColor[kind]}>{access}</Badge>
                  </td>
                  <td>{notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </Card>
    </>
  )
}

export default SettingsPage
