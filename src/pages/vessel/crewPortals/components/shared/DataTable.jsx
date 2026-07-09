import React from 'react';

const DataTable = ({ columns, rows, renderCell }) => (
  <table>
    <thead>
      <tr>
        {columns.map((col) => (
          <th key={col}>{col}</th>
        ))}
      </tr>
    </thead>
    <tbody>
      {rows.map((row, rowIndex) => (
        <tr key={row.id ?? rowIndex}>
          {columns.map((col) => (
            <td key={col}>
              {renderCell ? renderCell(col, row, rowIndex) : row[col]}
            </td>
          ))}
        </tr>
      ))}
    </tbody>
  </table>
);

export default DataTable;
