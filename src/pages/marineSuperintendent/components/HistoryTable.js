import React from 'react';
import { ClipboardList } from 'lucide-react';

const HistoryTable = ({ entries = [] }) => (
  <div className="card">
    <div className="card-t">
      <ClipboardList size={14} strokeWidth={2} className="ms-card-icon" aria-hidden="true" />
      Action History &amp; Audit Trail
    </div>
    <table>
      <thead>
        <tr>
          <th>Date</th>
          <th>Action</th>
          <th>Vessel</th>
          <th>Details</th>
          <th>Directed To</th>
          <th>Status</th>
        </tr>
      </thead>
      <tbody>
        {entries.map((entry) => (
          <tr key={`${entry[0]}-${entry[2]}-${entry[3]}`}>
            <td>{entry[0]}</td>
            <td>
              <span className="badge badge-pur">{entry[1]}</span>
            </td>
            <td>{entry[2]}</td>
            <td>{entry[3]}</td>
            <td>{entry[4]}</td>
            <td>
              <span className="badge badge-grn">{entry[5]}</span>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

export default HistoryTable;
