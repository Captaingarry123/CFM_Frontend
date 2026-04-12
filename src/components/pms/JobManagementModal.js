import React, { useState, useMemo, useEffect } from 'react';
import { 
  X, Plus, Calendar, List, 
  CheckCircle, AlertCircle, Clock, 
  Info, ChevronLeft, ChevronRight, 
  Send, Briefcase, Wrench, Shield
} from 'lucide-react';
import Select from 'react-select';
import { SFI } from '../../data/vesselPmsEquipmentData';
import toast from 'react-hot-toast';
import './JobManagementModal.css';

const JobManagementModal = ({ isOpen, onClose, vesselId, api, loadPmsWorkOrders, workOrders = [], selectedSfi = '' }) => {
  const [activeTab, setActiveTab] = useState('create');
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  // Form State
  const [form, setForm] = useState({
    sfi: '',
    title: '',
    description: '',
    priority: 'Medium', // Medium = Essential, High = Critical, Low = Routine
    dueDate: new Date().toISOString().split('T')[0],
    notes: '',
    assignedTo: []
  });

  // Reset form when modal opens or SFI changes
  useEffect(() => {
    if (isOpen) {
      setForm(prev => ({
        ...prev,
        sfi: selectedSfi || prev.sfi,
        dueDate: new Date(Date.now() + 7 * 84600000).toISOString().split('T')[0] // Default 7 days from now
      }));
    }
  }, [isOpen, selectedSfi]);

  // SFI Options for Select
  const sfiOptions = useMemo(() => {
    return SFI.map(item => ({
      value: item.c,
      label: `${item.c} - ${item.n}`
    }));
  }, []);

  const handleSfiChange = (option) => {
    setForm(prev => ({ ...prev, sfi: option ? option.value : '' }));
  };

  const handlePriorityChange = (p) => {
    setForm(prev => ({ ...prev, priority: p }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.sfi || !form.title) {
      toast.error('SFI Code and Title are required');
      return;
    }

    if (!vesselId) {
      toast.error('Vessel ID is missing. Please link a vessel.');
      return;
    }

    setIsSubmitting(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      await api.post('/maintenance/work-orders', {
        vessel: vesselId,
        pmsSfiCode: form.sfi,
        title: form.title,
        description: form.description,
        priority: form.priority,
        dueDate: form.dueDate,
        plannedDate: today,
        assignedTo: form.assignedTo,
        pmsMetadata: {
          source: 'manual',
          jobType: 'Maintenance',
          triggerReason: 'Manual job creation from Management Module',
          remarks: form.notes,
          uiPriorityLabel: form.priority === 'High' ? 'Critical' : form.priority === 'Medium' ? 'Essential' : 'Routine',
          evidenceRequired: 'As per vessel PMS',
          responsibleRole: 'Chief Engineer',
          accountableRole: 'Master'
        }
      });
      
      toast.success('Job created successfully');
      await loadPmsWorkOrders();
      setForm({
        sfi: '',
        title: '',
        description: '',
        priority: 'Medium',
        dueDate: new Date().toISOString().split('T')[0],
        notes: '',
        assignedTo: []
      });
      setActiveTab('due');
    } catch (error) {
      console.error('Error creating work order:', error);
      toast.error(error.response?.data?.message || 'Failed to create job');
    } finally {
      setIsSubmitting(false);
    }
  };

  // Calendar Logic (Simplified)
  const today = new Date();
  const [currentDate, setCurrentDate] = useState(new Date());
  
  const calendarDays = useMemo(() => {
    const year = currentDate.getFullYear();
    const month = currentDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    
    const days = [];
    // Previous month padding
    const prevMonthLastDay = new Date(year, month, 0).getDate();
    for (let i = firstDay - 1; i >= 0; i--) {
      days.push({ day: prevMonthLastDay - i, month: 'prev', date: new Date(year, month - 1, prevMonthLastDay - i) });
    }
    // Current month
    for (let i = 1; i <= daysInMonth; i++) {
      days.push({ day: i, month: 'current', date: new Date(year, month, i) });
    }
    // Next month padding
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

  if (!isOpen) return null;

  return (
    <div className={`job-management-overlay ${isOpen ? 'show' : ''}`} onClick={onClose}>
      <div className="job-management-modal" onClick={(e) => e.stopPropagation()}>
        <div className="jm-header">
          <div className="jm-header-title">
            <div className="icon-bg">
              <Briefcase size={22} />
            </div>
            <div>
              <h2>Job Management Module</h2>
              <div style={{ fontSize: '10px', color: '#64748b', fontWeight: 600, letterSpacing: '0.05em', marginTop: '2px' }}>
                CENTRALIZED MAINTENANCE ENGINE
              </div>
            </div>
          </div>
          <button className="jm-close-btn" onClick={onClose}>
            <X size={20} />
          </button>
        </div>

        <div className="jm-tabs">
          <button 
            className={`jm-tab ${activeTab === 'create' ? 'active' : ''}`} 
            onClick={() => setActiveTab('create')}
          >
            <Plus size={16} /> Create a Job
          </button>
          <button 
            className={`jm-tab ${activeTab === 'due' ? 'active' : ''}`} 
            onClick={() => setActiveTab('due')}
          >
            <List size={16} /> Due Jobs
            {activeWorkOrders.length > 0 && (
              <span style={{ background: '#ef4444', color: 'white', fontSize: '10px', padding: '0 6px', borderRadius: '10px' }}>
                {activeWorkOrders.length}
              </span>
            )}
          </button>
          <button 
            className={`jm-tab ${activeTab === 'schedule' ? 'active' : ''}`} 
            onClick={() => setActiveTab('schedule')}
          >
            <Calendar size={16} /> Maintainance Planner
          </button>
        </div>

        <div className="jm-content">
          {activeTab === 'create' && (
            <div className="jm-create-grid">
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
                    styles={{
                      menuPortal: base => ({ ...base, zIndex: 9999 })
                    }}
                    menuPortalTarget={document.body}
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
                      onClick={() => handlePriorityChange('Low')}
                    >
                      <Clock size={16} />
                      <span>Routine</span>
                    </div>
                    <div 
                      className={`jm-priority-pill essential ${form.priority === 'Medium' ? 'active' : ''}`}
                      onClick={() => handlePriorityChange('Medium')}
                    >
                      <Shield size={16} />
                      <span>Essential</span>
                    </div>
                    <div 
                      className={`jm-priority-pill critical ${form.priority === 'High' ? 'active' : ''}`}
                      onClick={() => handlePriorityChange('High')}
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
                    value={form.notes}
                    onChange={(e) => setForm(prev => ({ ...prev, notes: e.target.value }))}
                  />
                </div>

                <div className="jm-form-actions">
                  <button className="jm-submit-btn" type="submit" disabled={isSubmitting}>
                    {isSubmitting ? (
                      'Creating Job...'
                    ) : (
                      <>
                        <Send size={18} /> Schedule & Dispatch Job
                      </>
                    )}
                  </button>
                </div>
              </form>

              <div className="jm-info-card">
                <h3 className="jm-info-title">
                  <Info size={16} color="#0ea5e9" /> 
                  Job Creation Guidelines
                </h3>
                
                <div className="jm-info-item">
                  <div className="jm-info-icon"><CheckCircle size={14} color="#10b981" /></div>
                  <div className="jm-info-text">
                    <h4>No Manual Entries</h4>
                    <p>Always select the correct SFI Code from the dropdown to ensure audit compliance and proper history tracking.</p>
                  </div>
                </div>

                <div className="jm-info-item">
                  <div className="jm-info-icon"><Wrench size={14} color="#2563eb" /></div>
                  <div className="jm-info-text">
                    <h4>Required Fields</h4>
                    <p>Ensure all required fields are filled. Clear instructions help the assigned engineer perform the task correctly.</p>
                  </div>
                </div>

                <div className="jm-info-item">
                  <div className="jm-info-icon"><Calendar size={14} color="#f59e0b" /></div>
                  <div className="jm-info-text">
                    <h4>Predefined Schedule</h4>
                    <p>Schedule jobs according to the predefined maintenance schedule of the manufacturer for critical equipment.</p>
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'due' && (
            <div className="jm-due-list">
              {activeWorkOrders.length === 0 ? (
                <div style={{ textAlign: 'center', padding: '60px 0', color: '#94a3b8' }}>
                  <CheckCircle size={48} style={{ marginBottom: '16px', opacity: 0.2 }} />
                  <p>All clear! No pending jobs due at this time.</p>
                </div>
              ) : (
                activeWorkOrders.map(wo => (
                  <div key={wo._id} className="jm-due-item">
                    <div className={`jm-due-priority ${
                      wo.priority === 'High' ? 'critical' : wo.priority === 'Medium' ? 'essential' : 'routine'
                    }`} />
                    <div className="jm-due-main">
                      <div className="jm-due-title">{wo.title}</div>
                      <div className="jm-due-meta">
                        <div className="jm-due-tag">
                          <Wrench size={10} /> {wo.pmsSfiCode}
                        </div>
                        <div className="jm-due-tag">
                          <CheckCircle size={10} /> {wo.status}
                        </div>
                      </div>
                    </div>
                    <div className="jm-due-date">
                      <span className="jm-due-date-val">{wo.dueDate ? new Date(wo.dueDate).toLocaleDateString() : 'No Date'}</span>
                      <span className="jm-due-date-lbl">Due Date</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          )}

          {activeTab === 'schedule' && (
            <div className="jm-calendar-container">
              <div className="jm-cal-header">
                <div className="jm-cal-month">
                  {currentDate.toLocaleString('default', { month: 'long', year: 'numeric' })}
                </div>
                <div className="jm-cal-nav">
                  <button className="jm-cal-nav-btn" onClick={() => changeMonth(-1)}><ChevronLeft size={16} /></button>
                  <button className="jm-cal-nav-btn" onClick={() => setCurrentDate(new Date())}>Today</button>
                  <button className="jm-cal-nav-btn" onClick={() => changeMonth(1)}><ChevronRight size={16} /></button>
                </div>
              </div>
              
              <div className="jm-cal-grid">
                {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map(day => (
                  <div key={day} className="jm-cal-weekday">{day}</div>
                ))}
                {calendarDays.map((d, index) => {
                  const jobs = getJobsForDate(d.date);
                  const isToday = d.date.toDateString() === today.toDateString();
                  return (
                    <div 
                      key={index} 
                      className={`jm-cal-day ${d.month !== 'current' ? 'other-month' : ''} ${isToday ? 'today' : ''}`}
                    >
                      <span className="jm-cal-date">{d.day}</span>
                      <div className="jm-cal-events">
                        {jobs.slice(0, 3).map((job, jIdx) => (
                          <div key={job._id || jIdx} className={`jm-cal-event ${
                            job.priority === 'High' ? 'critical' : job.priority === 'Medium' ? 'essential' : 'routine'
                          }`}>
                            {job.title}
                          </div>
                        ))}
                        {jobs.length > 3 && (
                          <div style={{ fontSize: '8px', color: '#94a3b8', fontWeight: 700, paddingLeft: '4px' }}>
                            + {jobs.length - 3} more
                          </div>
                        )}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default JobManagementModal;
