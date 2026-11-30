import PageHeader from '../components/PageHeader/PageHeader'
import TileGrid from '../components/TileGrid/TileGrid'
import { createGroups } from '../shared/config/createTiles'
import './CreateRecordPage.css'

// Hub of every record the FSO can create. Each tile will open its form later.
function CreateRecordPage() {
  return (
    <>
      <PageHeader
        title="Create Record"
        subtitle="Every safety record you can create. Each one enters its workflow automatically when submitted."
      />
      {createGroups.map((group) => (
        <section key={group.group} className="create-group">
          <h4>{group.group}</h4>
          <TileGrid items={group.items} />
        </section>
      ))}
    </>
  )
}

export default CreateRecordPage
