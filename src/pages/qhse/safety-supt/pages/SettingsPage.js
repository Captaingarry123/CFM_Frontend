const accessRows = [
  {
    module: "Investigations, inspections",
    access: "FULL",
    accessClass: "b-green",
    notes: "Sign-off by Safety Manager",
  },
  {
    module: "Risk assessments",
    access: "APPROVE < 12",
    accessClass: "b-blue",
    notes: "≥ 12 recommend to Safety Manager",
  },
  {
    module: "Spend",
    access: "APPROVE ≤ $5,000",
    accessClass: "b-blue",
    notes: "Delegate of Safety Manager when on leave",
  },
  {
    module: "Team tasks",
    access: "ASSIGN",
    accessClass: "b-green",
    notes: "FSO and Safety Assistant",
  },
  {
    module: "Incidents, CAPA, equipment",
    access: "VIEW + CREATE",
    accessClass: "b-gray",
    notes: "No closure rights",
  },
  {
    module: "Budget, analytics, admin",
    access: "HIDDEN",
    accessClass: "b-red",
    notes: "—",
  },
];

export default function SettingsPage() {
  return (
    <div className="screen active">
      <div className="sh">
        <div>
          <h2>Settings & Access</h2>
          <div className="sub">Managed by the DPA</div>
        </div>
      </div>
      <div className="card">
        <div className="ch">
          <h3><i className="fa-solid fa-user-shield section-heading-icon" aria-hidden="true" />Safety Superintendent (L3) — Access</h3>
          <span className="b b-gray">Read only</span>
        </div>
        <div className="tw">
          <table>
            <thead>
              <tr>
                <th>Module</th>
                <th>Access</th>
                <th>Notes</th>
              </tr>
            </thead>
            <tbody>
              {accessRows.map((row) => (
                <tr key={row.module}>
                  <td>{row.module}</td>
                  <td>
                    <span className={`b ${row.accessClass}`}>{row.access}</span>
                  </td>
                  <td>{row.notes}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
