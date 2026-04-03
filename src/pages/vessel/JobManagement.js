import React, { useState, useMemo, useEffect, useCallback } from 'react';
import { 
  Plus, Calendar, List, 
  CheckCircle, AlertCircle, Clock, 
  Info, ChevronLeft, ChevronRight, 
  Send, Briefcase, Wrench, Shield,
  ArrowLeft
} from 'lucide-react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import Select from 'react-select';
import { SFI } from '../../data/vesselPmsEquipmentData';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import toast from 'react-hot-toast';
import './JobManagement.css';
import '../../components/pms/JobManagementModal.css'; // Reuse some modal styles for buttons/pills

const JobManagement = () => {
  const navigate = useNavigate();
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const vesselRaw = user?.vessel;
  const vesselId = !vesselRaw
    ? ''
    : typeof vesselRaw === 'string'
      ? vesselRaw
      : vesselRaw._id || '';

  const [activeTab, setActiveTab] = useState('create');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isLoading, setIsLoading] = useState(true);
  const [workOrders, setWorkOrders] = useState([]);
  const [selectedDateJobs, setSelectedDateJobs] = useState(null);
  const [viewingJob, setViewingJob] = useState(null);
  
  // Pagination State
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 8;
  
  // Form State
  const [form, setForm] = useState({
    sfi: '',
    title: '',
    description: '',
    priority: 'Medium',
    dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
    notes: '',
    assignedTo: []
  });

  // Reset pagination when tab changes
  useEffect(() => {
    setCurrentPage(1);
  }, [activeTab]);

  // Pre-fill SFI from query param if present
  useEffect(() => {
    const sfiParam = searchParams.get('sfi');
    if (sfiParam) {
      setForm(prev => ({ ...prev, sfi: sfiParam }));
    }
  }, [searchParams]);

  // Data Fetching
  const loadWorkOrders = useCallback(async () => {
    if (!vesselId) return;
    setIsLoading(true);
    try {
      const { data } = await api.get(`/maintenance/vessel/${vesselId}/work-orders`);
      setWorkOrders(Array.isArray(data) ? data : []);
    } catch (e) {
      console.error('[JobManagement] Failed to load work orders', e);
      toast.error('Failed to load maintenance schedule');
    } finally {
      setIsLoading(false);
    }
  }, [vesselId]);

  useEffect(() => {
    loadWorkOrders();
  }, [loadWorkOrders]);

  // SFI Options
  const sfiOptions = useMemo(() => {
    return SFI.map(item => ({
      value: item.c,
      label: `${item.c} - ${item.n}`
    }));
  }, []);

  const handleSfiChange = (option) => {
    setForm(prev => ({ ...prev, sfi: option ? option.value : '' }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.sfi || !form.title) {
      toast.error('SFI Code and Title are required');
      return;
    }

    setIsSubmitting(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      await api.post('/maintenance/work-orders', {
        vessel: vesselId,
        pmsSfiCode: form.sfi,
        title: form.title,
        description: form.description || form.title,
        priority: form.priority,
        dueDate: form.dueDate,
        plannedDate: today,
        assignedTo: form.assignedTo,
        pmsMetadata: {
          source: 'manual',
          jobType: 'Maintenance',
          triggerReason: 'Manual job creation from Management Page',
          remarks: form.notes,
          uiPriorityLabel: form.priority === 'High' ? 'Critical' : form.priority === 'Medium' ? 'Essential' : 'Routine',
          evidenceRequired: 'As per vessel PMS',
          responsibleRole: 'Chief Engineer',
          accountableRole: 'Master'
        }
      });
      
      toast.success('Job created successfully');
      await loadWorkOrders();
      setForm({
        sfi: '',
        title: '',
        description: '',
        priority: 'Medium',
        dueDate: new Date(Date.now() + 7 * 86400000).toISOString().split('T')[0],
        notes: '',
        assignedTo: []
      });
      setActiveTab('due');
    } catch (error) {
      console.error('Error creating job:', error);
      toast.error(error.response?.data?.message || 'Failed to create job');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Calendar Logic
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthLastDay - i, month: 'prev', date: new Date(year, month - 1, prevMonthLastDay - i) });
    }
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, month: 'current', date: new Date(year, month, i) });
    }
    const remaining = 42 - days.length;
    for (let i = 1; i <= remaining; i++) {
      days.push({ day: i, month: 'next', date: new Date(year, month + 1, i) });
    }
    return days;
  }, [currentDate]);

  const changeMonth = (offset) => {
    setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + offset, 1));
  };

  const getJobsForDate = (date) => {
    const dStr = date.toISOString().split('T')[0];
    return workOrders.filter(wo => {
      const woDate = wo.dueDate ? new Date(wo.dueDate).toISOString().split('T')[0] : '';
      return woDate === dStr && wo.status !== 'Closed';
    });
  };

  const activeWorkOrders = useMemo(() => {
    return workOrders.filter(wo => wo.status !== 'Closed').sort((a, b) => new Date(a.dueDate) - new Date(b.dueDate));
  }, [workOrders]);

  // Pagination Logic
  const totalPages = Math.ceil(activeWorkOrders.length / itemsPerPage) || 1;
  const paginatedWorkOrders = useMemo(() => {
    const start = (currentPage - 1) * itemsPerPage;
    return activeWorkOrders.slice(start, start + itemsPerPage);
  }, [activeWorkOrders, currentPage, itemsPerPage]);

  return (
    <div className="job-management-page">
      <div className="jm-page-header">
        <div className="jm-page-title">
          <div className="icon-bg">
            <Briefcase size={22} />
          </div>
          <div>
            <h1>Job Management Module</h1>
            <div style={{ fontSize: '10px', color: 'rgba(148,163,184,0.85)', fontWeight: 700, letterSpacing: '0.12em', marginTop: '3px', textTransform: 'uppercase' }}>
              Centralized Maintenance Engine
            </div>
          </div>
        </div>
        <button className="jm-back-btn" onClick={() => navigate(-1)}>
          <ArrowLeft size={18} /> Back to PMS
        </button>
      </div>

      <div style={{ display: 'flex', gap: '16px', alignItems: 'center' }}>
        <div className="jm-page-tabs">
          <button 
            className={`jm-page-tab ${activeTab === 'create' ? 'active' : ''}`} 
            onClick={() => setActiveTab('create')}
          >
            <Plus size={18} /> Create a Job
          </button>
          <button 
            className={`jm-page-tab ${activeTab === 'due' ? 'active' : ''}`} 
            onClick={() => setActiveTab('due')}
          >
            <List size={18} /> Due Jobs
            {activeWorkOrders.length > 0 && (
              <span style={{ background: '#ef4444', color: 'white', fontSize: '9px', padding: '1px 6px', borderRadius: '8px', fontWeight: 800, letterSpacing: '0.02em' }}>
                {activeWorkOrders.length}
              </span>
            )}
          </button>
          <button 
            className={`jm-page-tab ${activeTab === 'schedule' ? 'active' : ''}`} 
            onClick={() => setActiveTab('schedule')}
          >
            <Calendar size={18} /> Schedule Jobs
          </button>
        </div>
      </div>

      <div className="jm-page-content">
        {isLoading ? (
          <div style={{ height: '400px', display: 'flex', alignItems: 'center', justifyCenter: 'center', flexDirection: 'column', gap: '16px' }}>
             <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-primary-600"></div>
             <p style={{ color: '#64748b', fontWeight: 600 }}>Syncing Engine Data...</p>
          </div>
        ) : (
          <>
            {activeTab === 'create' && (
              <div className="jm-page-create-grid">
                <form className="jm-form-section" onSubmit={handleSubmit}>
                  <div className="jm-input-group">
                    <label className="jm-label">Equipment / SFI Code</label>
                    <Select
                      className="jm-select-container"
                      classNamePrefix="jm-select"
                      options={sfiOptions}
                      value={sfiOptions.find(opt => opt.value === form.sfi)}
                      onChange={handleSfiChange}
                      placeholder="Select or search SFI Code..."
                      isClearable
                    />
                  </div>

                  <div className="jm-input-group">
                    <label className="jm-label">Job Title / Routine Name</label>
                    <input 
                      className="jm-input" 
                      placeholder="e.g. Main Engine Injector Performance Test" 
                      value={form.title}
                      onChange={(e) => setForm(prev => ({ ...prev, title: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="jm-input-group">
                    <label className="jm-label">Priority Level</label>
                    <div className="jm-priority-row">
                      <div 
                        className={`jm-priority-pill routine ${form.priority === 'Low' ? 'active' : ''}`}
                        onClick={() => setForm(prev => ({ ...prev, priority: 'Low' }))}
                      >
                        <Clock size={16} />
                        <span>Routine</span>
                      </div>
                      <div 
                        className={`jm-priority-pill essential ${form.priority === 'Medium' ? 'active' : ''}`}
                        onClick={() => setForm(prev => ({ ...prev, priority: 'Medium' }))}
                      >
                        <Shield size={16} />
                        <span>Essential</span>
                      </div>
                      <div 
                        className={`jm-priority-pill critical ${form.priority === 'High' ? 'active' : ''}`}
                        onClick={() => setForm(prev => ({ ...prev, priority: 'High' }))}
                      >
                        <AlertCircle size={16} />
                        <span>Critical</span>
                      </div>
                    </div>
                  </div>

                  <div className="jm-input-group">
                    <label className="jm-label">Target Completion Date</label>
                    <input 
                      type="date" 
                      className="jm-input" 
                      value={form.dueDate}
                      onChange={(e) => setForm(prev => ({ ...prev, dueDate: e.target.value }))}
                      required
                    />
                  </div>

                  <div className="jm-input-group">
                    <label className="jm-label">Technical Notes & Instructions</label>
                    <textarea 
                      className="jm-textarea" 
                      placeholder="Add clear and proper notes for this job..."
                      style={{ minHeight: '120px' }}
                      value={form.notes}
                      onChange={(e) => setForm(prev => ({ ...prev, notes: e.target.value }))}
                    />
                  </div>

                  <div className="jm-form-actions" style={{ marginTop: '20px' }}>
                    <button className="jm-submit-btn" type="submit" disabled={isSubmitting}>
                      {isSubmitting ? 'Processing...' : (
                        <>
                          <Send size={18} /> Schedule & Dispatch Job to Vessel
                        </>
                      )}
                    </button>
                  </div>
                </form>

                <div className="jm-info-card">
                  <h3 className="jm-info-title">
                    <Info size={16} color="#0ea5e9" /> 
                    Maintenance Guidelines
                  </h3>
                  
                  <div className="jm-info-item">
                    <div className="jm-info-icon"><CheckCircle size={14} color="#10b981" /></div>
                    <div className="jm-info-text">
                      <h4>Audit Compliance</h4>
                      <p>All jobs created here are logged in the Vessel Audit Trail. Ensure SFI codes are correct.</p>
                    </div>
                  </div>

                  <div className="jm-info-item">
                    <div className="jm-info-icon"><Wrench size={14} color="#2563eb" /></div>
                    <div className="jm-info-text">
                      <h4>Evidence Collection</h4>
                      <p>Critical jobs will require photo evidence from the vessel engineer upon completion.</p>
                    </div>
                  </div>

                  <div className="jm-info-item">
                    <div className="jm-info-icon"><Calendar size={14} color="#f59e0b" /></div>
                    <div className="jm-info-text">
                      <h4>Calendar Sync</h4>
                      <p>Scheduled jobs automatically sync with the Vessel's master calendar once dispatched.</p>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'due' && (
              <div className="jm-due-table-wrapper">
                <table className="jm-due-table">
                  <thead>
                    <tr>
                      <th>SFI Code</th>
                      <th>Job Description</th>
                      <th>Priority</th>
                      <th>Status</th>
                      <th>Due Date</th>
                      <th style={{ textAlign: 'right' }}>Action</th>
                    </tr>
                  </thead>
                  <tbody>
                    {paginatedWorkOrders.length === 0 ? (
                      <tr>
                        <td colSpan="6" style={{ textAlign: 'center', padding: '100px 0', color: '#94a3b8' }}>
                          <CheckCircle size={48} style={{ marginBottom: '16px', opacity: 0.2 }} />
                          <p>No pending jobs at this moment.</p>
                        </td>
                      </tr>
                    ) : (
                      paginatedWorkOrders.map(wo => (
                        <tr key={wo._id} className="jm-due-row">
                          <td>
                            <div className="jm-due-tag"><Wrench size={12} /> {wo.pmsSfiCode}</div>
                          </td>
                          <td className="jm-due-title" style={{ fontWeight: 700 }}>{wo.title}</td>
                          <td>
                            <span style={{ 
                              padding: '4px 10px', 
                              borderRadius: '6px', 
                              fontSize: '11px', 
                              fontWeight: 700,
                              background: wo.priority === 'High' ? '#fee2e2' : wo.priority === 'Medium' ? '#fef3c7' : '#ecfdf5',
                              color: wo.priority === 'High' ? '#991b1b' : wo.priority === 'Medium' ? '#92400e' : '#065f46'
                            }}>
                              {wo.priority === 'High' ? 'CRITICAL' : wo.priority === 'Medium' ? 'ESSENTIAL' : 'ROUTINE'}
                            </span>
                          </td>
                          <td>
                            <div className="jm-due-tag">{wo.status}</div>
                          </td>
                          <td style={{ fontWeight: 700, color: '#334155' }}>
                            {wo.dueDate ? new Date(wo.dueDate).toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' }) : '---'}
                          </td>
                          <td style={{ textAlign: 'right' }}>
                            <button className="jm-view-btn" onClick={(e) => { e.stopPropagation(); setViewingJob(wo); }}>
                              View
                            </button>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>

                {activeWorkOrders.length > itemsPerPage && (
                  <div className="jm-pagination">
                    <button 
                      className="jm-pg-btn" 
                      onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
                      disabled={currentPage === 1}
                    >
                      <ChevronLeft size={20} />
                    </button>
                    <div className="jm-pg-number">
                      Page {currentPage} of {totalPages}
                    </div>
                    <button 
                      className="jm-pg-btn" 
                      onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
                      disabled={currentPage === totalPages}
                    >
                      <ChevronRight size={20} />
                    </button>
                  </div>
                )}
              </div>
            )}

            {activeTab === 'schedule' && (
              <div className="jm-page-calendar-container">
                <div className="jm-cal-header">
                  <div className="jm-cal-month" style={{ fontSize: '18px', fontWeight: 800 }}>
                    {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                  </div>
                  <div className="jm-cal-nav">
                    <button className="jm-cal-nav-btn" onClick={() => changeMonth(-1)}><ChevronLeft size={18} /></button>
                    <button className="jm-cal-nav-btn" onClick={() => setCurrentDate(new Date())}>Current Month</button>
                    <button className="jm-cal-nav-btn" onClick={() => changeMonth(1)}><ChevronRight size={18} /></button>
                  </div>
                </div>
                
                <div className="jm-page-cal-grid">
                  {['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'].map(day => (
                    <div key={day} className="jm-cal-weekday" style={{ padding: '16px' }}>{day}</div>
                  ))}
                  {calendarDays.map((d, index) => {
                    const jobs = getJobsForDate(d.date);
                    const isToday = d.date.toDateString() === today.toDateString();
                    const maxVisible = 3;
                    const visibleJobs = jobs.slice(0, maxVisible);
                    const hiddenJobsCount = jobs.length - maxVisible;
                    
                    return (
                      <div 
                        key={index} 
                        className={`jm-page-cal-day ${d.month !== 'current' ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
                        onClick={() => {
                          if (jobs.length > 0) {
                            setSelectedDateJobs({ date: d.date, jobs });
                          }
                        }}
                      >
                        <div className="jm-cal-date-wrap">
                          <span className="jm-cal-date">{d.day}</span>
                        </div>
                        <div className="jm-cal-events">
                          {visibleJobs.map((job, jIdx) => (
                            <div key={job._id || jIdx} className={`jm-cal-event ${
                              job.priority === 'High' ? 'critical' : job.priority === 'Medium' ? 'essential' : 'routine'
                            }`} title={job.title}>
                              {job.title}
                            </div>
                          ))}
                          {hiddenJobsCount > 0 && (
                            <div className="jm-cal-more">
                              +{hiddenJobsCount} more
                            </div>
                          )}
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </>
        )}
      </div>

      {selectedDateJobs && (
        <div className="job-management-overlay show" onClick={() => setSelectedDateJobs(null)}>
          <div className="job-management-modal" style={{ width: '400px', height: 'auto', maxHeight: '80vh' }} onClick={e => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '16px 20px' }}>
              <div className="jm-header-title">
                <h2>Jobs on {selectedDateJobs.date.toLocaleDateString(undefined, { day: 'numeric', month: 'short', year: 'numeric' })}</h2>
              </div>
              <button className="jm-close-btn" onClick={() => setSelectedDateJobs(null)}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '16px 20px', overflowY: 'auto' }}>
              {selectedDateJobs.jobs.length === 0 ? (
                <p style={{ textAlign: 'center', color: '#64748b', margin: '20px 0' }}>No jobs scheduled for this date.</p>
              ) : (
                <div className="jm-due-list">
                  {selectedDateJobs.jobs.map(job => (
                    <div key={job._id} className="jm-due-item" style={{ padding: '10px 14px', gap: '12px' }} onClick={() => { setSelectedDateJobs(null); setViewingJob(job); }}>
                      <div className={`jm-due-priority ${job.priority === 'High' ? 'critical' : job.priority === 'Medium' ? 'essential' : 'routine'}`}></div>
                      <div className="jm-due-main">
                        <div className="jm-due-title" style={{ fontSize: '13px' }}>{job.title}</div>
                        <div className="jm-due-meta">
                          <span className="jm-due-tag">{job.pmsSfiCode}</span>
                          <span style={{ fontWeight: 700, color: job.priority === 'High' ? '#ef4444' : job.priority === 'Medium' ? '#f59e0b' : '#10b981' }}>{job.priority}</span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {viewingJob && (
        <div className="job-management-overlay show" onClick={() => setViewingJob(null)}>
          <div className="job-management-modal" style={{ width: '450px', height: 'auto', maxHeight: '85vh' }} onClick={e => e.stopPropagation()}>
            <div className="jm-header" style={{ padding: '20px 24px', background: 'linear-gradient(135deg, #0f172a, #1e40af)' }}>
              <div className="jm-header-title">
                <h2 style={{ color: 'white', display: 'flex', alignItems: 'center', gap: '8px' }}>
                  <Info size={18} /> Job Details
                </h2>
              </div>
              <button className="jm-close-btn" style={{ color: '#94a3b8' }} onClick={() => setViewingJob(null)}>✕</button>
            </div>
            <div className="jm-content" style={{ padding: '24px', overflowY: 'auto' }}>
              <div style={{ marginBottom: '20px' }}>
                <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', marginBottom: '16px' }}>
                  <h3 style={{ fontSize: '18px', fontWeight: 800, color: '#1e293b', margin: 0, paddingRight: '20px' }}>{viewingJob.title}</h3>
                  <span style={{ 
                    padding: '4px 10px', 
                    borderRadius: '6px', 
                    fontSize: '11px', 
                    fontWeight: 800,
                    whiteSpace: 'nowrap',
                    background: viewingJob.priority === 'High' ? '#fee2e2' : viewingJob.priority === 'Medium' ? '#fef3c7' : '#ecfdf5',
                    color: viewingJob.priority === 'High' ? '#991b1b' : viewingJob.priority === 'Medium' ? '#92400e' : '#065f46'
                  }}>
                    {viewingJob.priority === 'High' ? 'CRITICAL' : viewingJob.priority === 'Medium' ? 'ESSENTIAL' : 'ROUTINE'}
                  </span>
                </div>
                
                <div style={{ display: 'flex', gap: '10px', marginBottom: '24px' }}>
                  <div className="jm-due-tag"><Wrench size={14} /> SFI: {viewingJob.pmsSfiCode || viewingJob.sfiCode || 'N/A'}</div>
                  <div className="jm-due-tag"><Clock size={14} /> Due: {viewingJob.dueDate ? new Date(viewingJob.dueDate).toLocaleDateString() : 'N/A'}</div>
                </div>

                <div style={{ background: '#f8fafc', padding: '16px', borderRadius: '12px', border: '1px solid #e2e8f0', marginBottom: '20px' }}>
                  <h4 style={{ fontSize: '11px', fontWeight: 800, color: '#64748b', textTransform: 'uppercase', marginBottom: '8px', letterSpacing: '0.05em' }}>Description</h4>
                  <p style={{ fontSize: '13px', color: '#334155', lineHeight: '1.6', margin: 0 }}>
                    {viewingJob.description || 'No detailed description provided.'}
                  </p>
                </div>

                <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '16px' }}>
                  <div style={{ background: '#f0f4f8', padding: '12px 16px', borderRadius: '10px' }}>
                    <div style={{ fontSize: '10px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>Status</div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>{viewingJob.status}</div>
                  </div>
                  <div style={{ background: '#f0f4f8', padding: '12px 16px', borderRadius: '10px' }}>
                    <div style={{ fontSize: '10px', fontWeight: 700, color: '#64748b', textTransform: 'uppercase', marginBottom: '4px' }}>Assigned To</div>
                    <div style={{ fontSize: '13px', fontWeight: 700, color: '#1e293b' }}>
                      {viewingJob.assignedTo && viewingJob.assignedTo.length > 0 ? viewingJob.assignedTo.join(', ') : 'Unassigned'}
                    </div>
                  </div>
                </div>
              </div>
            </div>
            <div style={{ padding: '16px 24px', background: '#f8fafc', borderTop: '1px solid #e2e8f0', display: 'flex', justifyContent: 'flex-end', borderRadius: '0 0 16px 16px' }}>
              <button 
                onClick={() => setViewingJob(null)}
                style={{ padding: '8px 20px', background: 'white', border: '1px solid #cbd5e1', borderRadius: '8px', fontWeight: 700, color: '#475569', cursor: 'pointer' }}
              >
                 Close
              </button>
            </div>
          </div>
        </div>
      )}


    </div>
  );
};

export default JobManagement;
