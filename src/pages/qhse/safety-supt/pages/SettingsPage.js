const accessRows = [
  {
    module: "Investigations, inspections",
    access: "FULL",
    accessClass: "full",
    notes: "Sign-off by Safety Manager",
  },
  {
    module: "Risk assessments",
    access: "APPROVE < 12",
    accessClass: "appr",
    notes: "≥ 12 recommend to Safety Manager",
  },
  {
    module: "Spend",
    access: "APPROVE ≤ $5,000",
    accessClass: "appr",
    notes: "Delegate of Safety Manager when on leave",
  },
  {
    module: "Team tasks",
    access: "ASSIGN",
    accessClass: "full",
    notes: "FSO and Safety Assistant",
  },
  {
    module: "Incidents, CAPA, equipment",
    access: "VIEW + CREATE",
    accessClass: "view",
    notes: "No closure rights",
  },
  {
    module: "Budget, analytics, admin",
    access: "HIDDEN",
    accessClass: "hid",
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
          <h3>Safety Superintendent (L3) — Access</h3>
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
                    <span className={`acc ${row.accessClass}`}>{row.access}</span>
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
