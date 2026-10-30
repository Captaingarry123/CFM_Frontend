import React, { useState } from 'react';

const NewRequisitionForm = ({ onSubmit, onCancel }) => {
  const [items, setItems] = useState([{ id: 1, partNo: '', desc: '', qty: '', unit: 'pcs', justification: '' }]);

  const addItem = () =>
    setItems((prev) => [...prev, { id: Date.now(), partNo: '', desc: '', qty: '', unit: 'pcs', justification: '' }]);

  const removeItem = (id) =>
    setItems((prev) => prev.length > 1 ? prev.filter((it) => it.id !== id) : prev);

  return (
    <>
      <div className="form-grid">
        <div className="form-group">
          <label>Requisition Title</label>
          <input type="text" placeholder="Brief description" />
        </div>
        <div className="form-group">
          <label>Category</label>
          <select defaultValue="Critical Spares">
            <option>Critical Spares</option>
            <option>General Spares</option>
            <option>Consumables</option>
            <option>Chemicals</option>
            <option>Tools</option>
            <option>Safety Equipment</option>
          </select>
        </div>
        <div className="form-group">
          <label>Priority</label>
          <select defaultValue="Urgent — Next Port">
            <option>Urgent — Next Port</option>
            <option>Normal — Next Supply</option>
            <option>Low — Next Convenient</option>
          </select>
        </div>
        <div className="form-group">
          <label>Required By</label>
          <input type="date" />
        </div>
      </div>

      <h4 style={{ margin: '16px 0 8px', fontSize: '13px', fontWeight: 700 }}>Items</h4>
      <table>
        <thead>
          <tr>
            <th>Part #</th>
            <th>Description</th>
            <th>Qty</th>
            <th>Unit</th>
            <th>Justification</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {items.map((item) => (
            <tr key={item.id}>
              <td><input className="se-inline-input" type="text" placeholder="Part #" /></td>
              <td><input className="se-inline-input" type="text" placeholder="Description" /></td>
              <td><input className="se-inline-input" type="number" placeholder="0" style={{ width: '60px' }} /></td>
              <td>
                <select className="se-inline-select">
                  <option>pcs</option>
                  <option>sets</option>
                  <option>kg</option>
                  <option>L</option>
                </select>
              </td>
              <td><input className="se-inline-input" type="text" placeholder="Reason for request" /></td>
              <td>
                <button type="button" className="btn btn-sm btn-outline" onClick={() => removeItem(item.id)}>
                  Remove
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button type="button" className="btn btn-sm btn-outline" style={{ marginTop: '8px' }} onClick={addItem}>
        <i className="fa-solid fa-plus" /> Add Item
      </button>

      <div className="form-actions">
        <button
          type="button"
          className="btn btn-primary"
          {...(onSubmit ? { onClick: onSubmit } : {})}
        >
          <i className="fa-solid fa-paper-plane" /> Submit to C/E
        </button>
        <button
          type="button"
          className="btn btn-outline"
          {...(onCancel ? { onClick: onCancel } : {})}
        >
          Save Draft
        </button>
      </div>
    </>
  );
};

export default NewRequisitionForm;
