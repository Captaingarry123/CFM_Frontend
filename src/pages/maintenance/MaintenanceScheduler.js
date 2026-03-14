import React, { useState, useEffect, useMemo } from 'react';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import toast from 'react-hot-toast';
import {
    CalendarDays,
    Plus,
    Search,
    ChevronRight,
    Gauge,
    AlertTriangle,
    Info
} from 'lucide-react';
import { Table, Card, Badge, Button, Loading, Modal, Input } from '../../components/common';
import '../vessel/DailyCrewList.css';

const MaintenanceScheduler = () => {
    const { user, userType } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const [tasks, setTasks] = useState([]);
    const [equipmentList, setEquipmentList] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showModal, setShowModal] = useState(false);
    const [searchQuery, setSearchQuery] = useState('');

    const [formData, setFormData] = useState({
        title: '',
        equipment: '',
        frequencyType: 'Calendar',
        intervalDays: 30,
        intervalHours: 0,
        description: '',
        nextDueDate: new Date().toISOString().split('T')[0]
    });

    const vesselId = (user?.vessel && (typeof user.vessel === 'object' ? user.vessel._id : user.vessel)) || '';

    useEffect(() => {
        if (vesselId) {
            loadTasks();
            loadEquipment();
        }
    }, [vesselId]);

    const loadTasks = async () => {
        try {
            setLoading(true);
            const response = await api.get(`/maintenance/vessel/${vesselId}/tasks`);
            setTasks(response.data);
        } catch (error) {
            toast.error('Failed to load maintenance schedule');
        } finally {
            setLoading(false);
        }
    };

    const loadEquipment = async () => {
        try {
            const response = await api.get(`/maintenance/vessel/${vesselId}/equipment-tree`);
            const flatten = (nodes) => {
                let result = [];
                nodes.forEach(node => {
                    result.push({ _id: node._id, name: node.name });
                    if (node.children) result = result.concat(flatten(node.children));
                });
                return result;
            };
            setEquipmentList(flatten(response.data));
        } catch (error) {
            console.error('Error loading equipment:', error);
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        try {
            await api.post('/maintenance/tasks', { ...formData, vessel: vesselId });
            toast.success('Scheduled task created');
            setShowModal(false);
            loadTasks();
        } catch (error) {
            toast.error('Failed to create task');
        }
    };

    const getUrgencyVariant = (nextDueDate) => {
        const today = new Date();
        const due = new Date(nextDueDate);
        const diffDays = Math.ceil((due - today) / (1000 * 60 * 60 * 24));

        if (diffDays < 0) return 'danger';
        if (diffDays < 7) return 'warning';
        return 'info';
    };

    const filteredTasks = useMemo(() => {
        return tasks.filter(task =>
            task.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            (task.equipment?.name && task.equipment.name.toLowerCase().includes(searchQuery.toLowerCase()))
        );
    }, [tasks, searchQuery]);

    const columns = [
        {
            key: 'title',
            label: 'Task Routine',
            sortable: true,
            render: (val, row) => (
                <div className="flex items-center gap-3">
                    <div className={`p-2 rounded-lg ${row.frequencyType === 'Running Hours' ? 'bg-orange-100 text-orange-600' : 'bg-blue-100 text-blue-600'}`}>
                        {row.frequencyType === 'Running Hours' ? <Gauge size={16} /> : <CalendarDays size={16} />}
                    </div>
                    <div>
                        <div className="font-black text-gray-900 uppercase italic whitespace-nowrap">{val}</div>
                        <div className="text-[10px] font-bold text-gray-400 uppercase tracking-tighter">{row.taskId}</div>
                    </div>
                </div>
            )
        },
        {
            key: 'equipment.name',
            label: 'Equipment',
            sortable: true,
            render: (val) => <span className="font-bold text-blue-600 uppercase text-xs">{val || 'Vessel Wide'}</span>
        },
        {
            key: 'frequencyType',
            label: 'Interval Logic',
            sortable: true,
            render: (val, row) => (
                <div className="flex flex-col">
                    <span className="text-[10px] font-black text-gray-400 uppercase">{val}</span>
                    <span className="font-black text-xs italic">
                        {val === 'Calendar' ? `${row.intervalDays} Days` : `${row.intervalHours} Hours`}
                    </span>
                </div>
            )
        },
        {
            key: 'nextDueDate',
            label: 'Next Scheduled',
            sortable: true,
            render: (val) => (
                <Badge variant={getUrgencyVariant(val)} size="sm" className="uppercase font-black italic">
                    {new Date(val).toLocaleDateString()}
                </Badge>
            )
        },
        {
            key: 'actions',
            label: '',
            align: 'right',
            render: () => <Button variant="ghost" size="sm" icon={ChevronRight} />
        }
    ];

    if (loading && tasks.length === 0) return <div className="p-20"><Loading /></div>;

    const mainContent = (
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
            <div className="space-y-6">
                <div className="rounded-3xl border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] overflow-hidden">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/80">
                        <h3 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Maintenance Mix</h3>
                    </div>
                    <div className="divide-y divide-slate-100">
                        <div className="p-4 flex items-center justify-between bg-sky-50/50">
                            <div className="flex items-center gap-2">
                                <CalendarDays size={16} className="text-sky-600" />
                                <span className="text-xs font-semibold text-slate-600 uppercase">Calendar</span>
                            </div>
                            <span className="text-xl font-extrabold text-sky-600">
                                {tasks.filter(t => t.frequencyType === 'Calendar').length}
                            </span>
                        </div>
                        <div className="p-4 flex items-center justify-between bg-amber-50/50">
                            <div className="flex items-center gap-2">
                                <Gauge size={16} className="text-amber-600" />
                                <span className="text-xs font-semibold text-slate-600 uppercase">Hour Based</span>
                            </div>
                            <span className="text-xl font-extrabold text-amber-600">
                                {tasks.filter(t => t.frequencyType === 'Running Hours').length}
                            </span>
                        </div>
                        <div className="p-4 flex items-center justify-between bg-rose-50/50">
                            <div className="flex items-center gap-2">
                                <AlertTriangle size={16} className="text-rose-600" />
                                <span className="text-xs font-semibold text-rose-600 uppercase">Overdue</span>
                            </div>
                            <span className="text-xl font-extrabold text-rose-600">
                                {tasks.filter(t => new Date(t.nextDueDate) < new Date()).length}
                            </span>
                        </div>
                    </div>
                </div>

                <div className="rounded-3xl border border-slate-200 bg-gradient-to-br from-slate-800 to-slate-900 text-white shadow-[0_18px_45px_rgba(15,23,42,0.12)] overflow-hidden p-5">
                    <div className="flex items-center gap-2 mb-3">
                        <Info size={16} className="text-sky-400" />
                        <h4 className="font-bold uppercase text-xs tracking-wide text-slate-300">System Logic</h4>
                    </div>
                    <p className="text-xs font-medium text-slate-400 leading-relaxed">
                        Pre-emptive work orders are generated automatically 14 days prior to due date for effective planning.
                    </p>
                </div>
            </div>

            <div className="lg:col-span-3">
                <div className="rounded-3xl border border-slate-100 bg-white shadow-[0_18px_45px_rgba(15,23,42,0.08)] overflow-hidden">
                    <div className="p-4 border-b border-slate-100 bg-slate-50/80 flex flex-col md:flex-row gap-4 items-center justify-between">
                        <h2 className="text-sm font-bold text-slate-700 uppercase tracking-wide">Upcoming Routines</h2>
                        <div className="flex items-center gap-2 w-full md:w-auto">
                            <div className="relative flex-1 md:w-64">
                                <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400 pointer-events-none" />
                                <input
                                    type="text"
                                    placeholder="Filter routines..."
                                    className="w-full pl-9 pr-3 py-2 text-sm rounded-xl border border-slate-200 bg-white focus:ring-2 focus:ring-sky-500 focus:border-sky-500 outline-none transition-all"
                                    value={searchQuery}
                                    onChange={(e) => setSearchQuery(e.target.value)}
                                />
                            </div>
                            <Button variant="outline" size="sm" icon={Search}>Filter</Button>
                        </div>
                    </div>

                    {loading ? (
                        <div className="py-20 flex flex-col items-center justify-center"><Loading /><p className="mt-4 text-slate-500 font-medium text-sm">Loading routines...</p></div>
                    ) : (
                        <div className="overflow-x-auto">
                            <Table
                                columns={columns}
                                data={filteredTasks}
                                emptyMessage="No recurring routines scheduled for this vessel."
                                variant={userType === 'vessel' ? 'vessel' : 'default'}
                            />
                        </div>
                    )}
                </div>
            </div>
        </div>
    );

    if (userType === 'vessel') {
        return (
            <div className="daily-crew-list-container p-4 sm:p-6 lg:p-8 min-h-screen bg-slate-50/50">
                <div className="max-w-[1200px] mx-auto space-y-8">
                    <div className="premium-vessel-header mb-8">
                        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6 relative z-10">
                            <div className="header-title-section">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="p-2.5 bg-white/10 rounded-xl backdrop-blur-sm">
                                        <CalendarDays className="h-7 w-7 text-sky-400" />
                                    </div>
                                    <h1 className="text-white">MAINTENANCE SCHEDULER</h1>
                                </div>
                                <p className="text-slate-400 font-medium">Planned maintenance system management</p>
                            </div>
                            <button
                                type="button"
                                onClick={() => setShowModal(true)}
                                className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-sky-500 text-white text-sm font-semibold hover:bg-sky-600 shadow-lg transition-colors"
                            >
                                <Plus className="h-4 w-4" /> Schedule Routine
                            </button>
                        </div>
                    </div>
                    {mainContent}
                </div>
                <Modal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    title="Schedule Maintenance Routine"
                    size="lg"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input
                            label="Task Description"
                            required
                            placeholder="e.g. Main Engine Injector Overhaul"
                            value={formData.title}
                            onChange={e => setFormData({ ...formData, title: e.target.value })}
                        />

                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Equipment Link</label>
                                <select
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                                    value={formData.equipment}
                                    onChange={e => setFormData({ ...formData, equipment: e.target.value })}
                                >
                                    <option value="">General Vessel</option>
                                    {equipmentList.map(e => <option key={e._id} value={e._id}>{e.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Trigger Logic</label>
                                <select
                                    className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium"
                                    value={formData.frequencyType}
                                    onChange={e => setFormData({ ...formData, frequencyType: e.target.value })}
                                >
                                    <option>Calendar</option>
                                    <option>Running Hours</option>
                                </select>
                            </div>
                        </div>

                        <div className="grid grid-cols-2 gap-4">
                            {formData.frequencyType === 'Calendar' ? (
                                <Input
                                    label="Interval (Days)"
                                    type="number"
                                    value={formData.intervalDays}
                                    onChange={e => setFormData({ ...formData, intervalDays: parseInt(e.target.value) })}
                                />
                            ) : (
                                <Input
                                    label="Running Hours Limit"
                                    type="number"
                                    value={formData.intervalHours}
                                    onChange={e => setFormData({ ...formData, intervalHours: parseInt(e.target.value) })}
                                />
                            )}
                            <Input
                                label="Initial Due Date"
                                type="date"
                                required
                                value={formData.nextDueDate}
                                onChange={e => setFormData({ ...formData, nextDueDate: e.target.value })}
                            />
                        </div>

                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                            <Button type="submit" className="flex-1">Add to PMS Schedule</Button>
                        </div>
                    </form>
                </Modal>
            </div>
        );
    }

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <CalendarDays className="h-8 w-8 mr-3 text-blue-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">Maintenance Scheduler</h1>
                </div>
            }
        >
            <div className="space-y-8">
                <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Planned Maintenance System Management</p>
                    <Button variant="primary" icon={Plus} onClick={() => setShowModal(true)}>Schedule Routine</Button>
                </div>
                {mainContent}
                <Modal
                    isOpen={showModal}
                    onClose={() => setShowModal(false)}
                    title="Schedule Maintenance Routine"
                    size="lg"
                >
                    <form onSubmit={handleSubmit} className="space-y-6">
                        <Input label="Task Description" required placeholder="e.g. Main Engine Injector Overhaul" value={formData.title} onChange={e => setFormData({ ...formData, title: e.target.value })} />
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Equipment Link</label>
                                <select className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium" value={formData.equipment} onChange={e => setFormData({ ...formData, equipment: e.target.value })}>
                                    <option value="">General Vessel</option>
                                    {equipmentList.map(e => <option key={e._id} value={e._id}>{e.name}</option>)}
                                </select>
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-700 mb-1">Trigger Logic</label>
                                <select className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none font-medium" value={formData.frequencyType} onChange={e => setFormData({ ...formData, frequencyType: e.target.value })}>
                                    <option>Calendar</option>
                                    <option>Running Hours</option>
                                </select>
                            </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            {formData.frequencyType === 'Calendar' ? (
                                <Input label="Interval (Days)" type="number" value={formData.intervalDays} onChange={e => setFormData({ ...formData, intervalDays: parseInt(e.target.value) })} />
                            ) : (
                                <Input label="Running Hours Limit" type="number" value={formData.intervalHours} onChange={e => setFormData({ ...formData, intervalHours: parseInt(e.target.value) })} />
                            )}
                            <Input label="Initial Due Date" type="date" required value={formData.nextDueDate} onChange={e => setFormData({ ...formData, nextDueDate: e.target.value })} />
                        </div>
                        <div className="flex gap-4 pt-4">
                            <Button variant="outline" className="flex-1" onClick={() => setShowModal(false)}>Cancel</Button>
                            <Button type="submit" className="flex-1">Add to PMS Schedule</Button>
                        </div>
                    </form>
                </Modal>
            </div>
        </MaintenanceLayout>
    );
};

export default MaintenanceScheduler;
