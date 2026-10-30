import React from 'react';

const RATING = ['Excellent', 'Good', 'Satisfactory', 'Needs Improvement', 'Unsatisfactory'];
const RATING4 = RATING.slice(0, 4);

const CrewAppraisalForm = ({ onSubmit, onCancel }) => (
  <>
    <div className="form-grid">
      <div className="form-group">
        <label>Crew Member</label>
        <select defaultValue="">
          <option value="" disabled>Select...</option>
          <option>J. Park (3/E)</option>
          <option>M. Santos (4/E)</option>
          <option>R. Dela Cruz (Motorman)</option>
          <option>A. Reyes (Motorman)</option>
          <option>V. Petrov (Oiler)</option>
          <option>B. Nguyen (Oiler)</option>
          <option>C. Ramos (Wiper)</option>
        </select>
      </div>
      <div className="form-group">
        <label>Appraisal Period</label>
        <input type="text" placeholder="e.g., Apr - Jun 2026" />
      </div>
      <div className="form-group">
        <label>Technical Competence</label>
        <select defaultValue="Excellent">
          {RATING.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Safety Awareness</label>
        <select defaultValue="Excellent">
          {RATING4.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Teamwork</label>
        <select defaultValue="Excellent">
          {RATING4.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Reliability</label>
        <select defaultValue="Excellent">
          {RATING4.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Overall Rating</label>
        <select defaultValue="Excellent">
          {RATING.map((r) => <option key={r}>{r}</option>)}
        </select>
      </div>
      <div className="form-group">
        <label>Recommend Re-employment?</label>
        <select defaultValue="Yes — Highly Recommended">
          <option>Yes — Highly Recommended</option>
          <option>Yes</option>
          <option>Yes — With Reservations</option>
          <option>No</option>
        </select>
      </div>
      <div className="form-group full">
        <label>Comments & Observations</label>
        <textarea placeholder="Detailed comments on performance, strengths, areas for improvement..." />
      </div>
      <div className="form-group full">
        <label>Training Needs Identified</label>
        <textarea placeholder="Any specific training or development needs..." />
      </div>
    </div>
    <div className="form-actions">
      <button
        type="button"
        className="btn btn-primary"
        {...(onSubmit ? { onClick: onSubmit } : {})}
      >
        Submit Appraisal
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

export default CrewAppraisalForm;
