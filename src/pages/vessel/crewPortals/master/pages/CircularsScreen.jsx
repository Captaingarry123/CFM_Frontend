import React, { useState, useEffect, useCallback } from 'react';
import toast from 'react-hot-toast';
import { api } from '../../../../../utils/api';

const CircularsScreen = ({ portalHandlers }) => {
  const { activeTabs, activeScreen, activeModal, onTab, onOpenModal, onCloseModal, onNav } = portalHandlers;

  const [policies, setPolicies] = useState([]);
  const [loadingPolicies, setLoadingPolicies] = useState(false);
  const [selectedDocId, setSelectedDocId] = useState('');
  const [ackRole, setAckRole] = useState('Master — Capt. Mehta');
  const [ackComments, setAckComments] = useState('');
  const [ackSubmitting, setAckSubmitting] = useState(false);

  const fetchPolicies = useCallback(async () => {
    try {
      setLoadingPolicies(true);
      const res = await api.get('/policies?status=published');
      if (res.data?.data) {
        setPolicies(res.data.data);
        if (res.data.data.length > 0 && !selectedDocId) {
          setSelectedDocId(res.data.data[0].policyId || res.data.data[0]._id);
        }
      }
    } catch (err) {
      console.error('Failed to load published policies for Master:', err);
    } finally {
      setLoadingPolicies(false);
    }
  }, [selectedDocId]);

  useEffect(() => {
    fetchPolicies();
  }, [fetchPolicies]);

  const handleAcknowledge = async () => {
    const docId = selectedDocId || (policies[0] && (policies[0].policyId || policies[0]._id));
    if (!docId) {
      toast.error('Please select a document to acknowledge');
      return;
    }
    try {
      setAckSubmitting(true);
      const res = await api.post(`/policies/${docId}/acknowledge`, {
        role: ackRole.includes('Master') ? 'Master' : 'Officer',
        comments: ackComments,
      });
      if (res.data?.ok) {
        toast.success('Document acknowledged and confirmed!');
        setAckComments('');
        fetchPolicies();
      }
    } catch (err) {
      toast.error(err.response?.data?.error || err.response?.data?.message || 'Failed to acknowledge document');
    } finally {
      setAckSubmitting(false);
    }
  };

  return (
    <>
<div className="card">
                    <div className="ch">
                      <h3>
                        <i className="fa-solid fa-bullhorn" style={{ color: 'var(--cy)' }}></i>
                        Company Circulars & Policies
                      </h3>
                    </div>
                    <div className="tabs">
                      <button type="button" className={`tb${(activeTabs['cir'] ?? 0) === 0 ? ' active' : ''}`} data-tabindex="0" onClick={() => onTab('cir', 0)}>
                        Recent Circulars
                      </button>
                      <button type="button" className={`tb${(activeTabs['cir'] ?? 0) === 1 ? ' active' : ''}`} data-tabindex="1" onClick={() => onTab('cir', 1)}>
                        Policy Documents
                      </button>
                      <button type="button" className={`tb${(activeTabs['cir'] ?? 0) === 2 ? ' active' : ''}`} data-tabindex="2" onClick={() => onTab('cir', 2)}>
                        Acknowledge Circular
                      </button>
                      <button type="button" className={`tb${(activeTabs['cir'] ?? 0) === 3 ? ' active' : ''}`} data-tabindex="3" onClick={() => onTab('cir', 3)}>
                        Archive
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cir'] ?? 0) === 0 ? ' active' : ''}`} id="cir-0">
                      <h4 style={{ marginBottom: '12px' }}>
                        Recent Company Circulars
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Date
                          </th>
                          <th>
                            Circular #
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            Priority
                          </th>
                          <th>
                            Status
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            Jun 1
                          </td>
                          <td>
                            CIRC-024
                          </td>
                          <td>
                            Fleet Director
                          </td>
                          <td>
                            Q2 Fleet Safety Performance Bulletin
                          </td>
                          <td>
                            <span className="b bl">
                              Info
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 25
                          </td>
                          <td>
                            CIRC-023
                          </td>
                          <td>
                            DPA
                          </td>
                          <td>
                            Updated SIRE VIQ 8 Preparation Guide
                          </td>
                          <td>
                            <span className="b yl">
                              Important
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 20
                          </td>
                          <td>
                            CIRC-022
                          </td>
                          <td>
                            HR Director
                          </td>
                          <td>
                            Revised Crew Welfare Policy
                          </td>
                          <td>
                            <span className="b bl">
                              Normal
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            May 15
                          </td>
                          <td>
                            CIRC-021
                          </td>
                          <td>
                            Fleet Director
                          </td>
                          <td>
                            CII Rating Improvement Measures
                          </td>
                          <td>
                            <span className="b yl">
                              Important
                            </span>
                          </td>
                          <td>
                            <span className="b gn">
                              Read
                            </span>
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['cir'] ?? 0) === 1 ? ' active' : ''}`} id="cir-1">
                      <h4 style={{ marginBottom: '12px' }}>
                        Company Policy Documents
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Document
                          </th>
                          <th>
                            Category
                          </th>
                          <th>
                            Version
                          </th>
                          <th>
                            Updated
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        {policies && policies.length > 0 ? (
                          policies.map((p) => (
                            <tr key={p.policyId || p._id}>
                              <td style={{ fontWeight: 600 }}>{p.title}</td>
                              <td>{p.category}</td>
                              <td>{p.version || 'v1.0'}</td>
                              <td>{p.effectiveDate ? new Date(p.effectiveDate).toLocaleDateString('en-GB', { month: 'short', year: 'numeric' }) : 'Recent'}</td>
                              <td>
                                <span className={`b ${p.isAcknowledged ? 'gn' : 'yl'}`} style={{ marginRight: 6 }}>
                                  {p.isAcknowledged ? 'Acknowledged' : 'Pending'}
                                </span>
                                <button type="button" className="tbtn tbtn-s tbtn-sm" onClick={() => { setSelectedDocId(p.policyId || p._id); onTab('cir', 2); }}>
                                  Ack
                                </button>
                              </td>
                            </tr>
                          ))
                        ) : null}
                        <tr>
                          <td>
                            Drug & Alcohol Policy
                          </td>
                          <td>
                            HR/Safety
                          </td>
                          <td>
                            Rev 4
                          </td>
                          <td>
                            Jan 2026
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Anti-Harassment Policy
                          </td>
                          <td>
                            HR
                          </td>
                          <td>
                            Rev 3
                          </td>
                          <td>
                            Mar 2026
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Environmental Policy
                          </td>
                          <td>
                            Environment
                          </td>
                          <td>
                            Rev 5
                          </td>
                          <td>
                            Dec 2025
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Fatigue Management Policy
                          </td>
                          <td>
                            Safety
                          </td>
                          <td>
                            Rev 2
                          </td>
                          <td>
                            Feb 2026
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            Cyber Security Policy
                          </td>
                          <td>
                            IT/Security
                          </td>
                          <td>
                            Rev 1
                          </td>
                          <td>
                            Apr 2026
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                    <div className={`tp${(activeTabs['cir'] ?? 0) === 2 ? ' active' : ''}`} id="cir-2">
                      <h4 style={{ marginBottom: '12px' }}>
                        Acknowledge Circular / Policy
                      </h4>
                      <div className="form-row">
                        <div className="fi">
                          <label>
                            Document
                          </label>
                          <select value={selectedDocId} onChange={(e) => setSelectedDocId(e.target.value)}>
                            {policies && policies.length > 0 ? (
                              policies.map((p) => (
                                <option key={p.policyId || p._id} value={p.policyId || p._id}>
                                  {p.policyId} — {p.title} {p.isAcknowledged ? '(Acknowledged)' : '(Pending Ack)'}
                                </option>
                              ))
                            ) : null}
                            <option value="CIRC-024">
                              CIRC-024 — Q2 Fleet Safety Bulletin
                            </option>
                            <option value="CIRC-023">
                              CIRC-023 — SIRE VIQ 8 Guide
                            </option>
                            <option value="CIRC-022">
                              CIRC-022 — Crew Welfare Policy
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Acknowledged By
                          </label>
                          <select value={ackRole} onChange={(e) => setAckRole(e.target.value)}>
                            <option value="Master — Capt. Mehta">
                              Master — Capt. Mehta
                            </option>
                            <option value="All Officers">
                              All Officers
                            </option>
                          </select>
                        </div>
                        <div className="fi">
                          <label>
                            Date
                          </label>
                          <input type="date" defaultValue={new Date().toISOString().slice(0, 10)} />
                        </div>
                      </div>
                      <div className="form-row">
                        <div className="fi" style={{ gridColumn: '1/-1' }}>
                          <label>
                            Comments
                          </label>
                          <textarea
                            placeholder="Any comments or clarifications needed..."
                            value={ackComments}
                            onChange={(e) => setAckComments(e.target.value)}
                          />
                        </div>
                      </div>
                      <button
                        type="button"
                        className="tbtn tbtn-p"
                        onClick={handleAcknowledge}
                        disabled={ackSubmitting}
                      >
                        <i className="fa-solid fa-check"></i>
                        {ackSubmitting ? ' Confirming...' : ' Acknowledge & Confirm'}
                      </button>
                    </div>
                    <div className={`tp${(activeTabs['cir'] ?? 0) === 3 ? ' active' : ''}`} id="cir-3">
                      <h4 style={{ marginBottom: '12px' }}>
                        Circular Archive — 2026
                      </h4>
                      <table className="tbl"><tbody>
                        <tr>
                          <th>
                            Circular #
                          </th>
                          <th>
                            Date
                          </th>
                          <th>
                            Subject
                          </th>
                          <th>
                            From
                          </th>
                          <th>
                            Action
                          </th>
                        </tr>
                        <tr>
                          <td>
                            CIRC-020
                          </td>
                          <td>
                            May 10
                          </td>
                          <td>
                            Fleet bunker procurement policy update
                          </td>
                          <td>
                            Fleet Director
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            CIRC-019
                          </td>
                          <td>
                            Apr 25
                          </td>
                          <td>
                            PSC detention analysis — lessons learned
                          </td>
                          <td>
                            DPA
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                        <tr>
                          <td>
                            CIRC-018
                          </td>
                          <td>
                            Apr 15
                          </td>
                          <td>
                            Updated crew appraisal form
                          </td>
                          <td>
                            HR Director
                          </td>
                          <td>
                            <button type="button" className="tbtn tbtn-s tbtn-sm">
                              View
                            </button>
                          </td>
                        </tr>
                      </tbody></table>
                    </div>
                  </div>
    </>
  );
};

export default CircularsScreen;
