import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import { Activity, ChevronLeft, Download, Filter, AlertTriangle } from 'lucide-react';
import { Table, Card, Badge, Button, Loading } from '../../components/common';

const SafetyScoreDetail = () => {
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const navigate = useNavigate();
    const [safetyData, setSafetyData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadSafetyData();
    }, []);

    const loadSafetyData = async () => {
        try {
            setLoading(true);
            const response = await api.get('/maintenance/fleet-safety-detail');
            setSafetyData(response.data || []);
        } catch (error) {
            console.error('Failed to load safety details');
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        {
            key: 'vesselName',
            label: 'Vessel',
            sortable: true,
            render: (val) => <span className="font-black uppercase italic text-gray-900">{val}</span>
        },
        {
            key: 'safetyScore',
            label: 'Safety Score',
            sortable: true,
            render: (val) => (
                <Badge variant={val > 90 ? 'success' : (val > 70 ? 'info' : 'warning')} className="font-black">
                    {val} INDEX
                </Badge>
            )
        },
        { key: 'totalIncidents', label: 'Total Incidents', align: 'center' },
        { key: 'activeIncidents', label: 'Active', align: 'center', render: (val) => <Badge variant={val > 0 ? 'danger' : 'default'}>{val}</Badge> },
        {
            key: 'lti',
            label: 'LTI (Days)',
            align: 'center',
            render: (val) => <span className="font-black text-red-600">{val}</span>
        }
    ];

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <Button variant="ghost" size="sm" icon={ChevronLeft} onClick={() => navigate(-1)} className="mr-4" />
                    <Activity className="h-8 w-8 mr-3 text-blue-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">
                        Fleet Safety performance
                    </h1>
                </div>
            }
        >
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Real-time Risk assessment</p>
                    <Button variant="outline" icon={Download}>SMS Audit Report</Button>
                </div>

                <Card noPadding>
                    <div className="p-4 border-b bg-gray-50/50 flex justify-between items-center">
                        <h2 className="text-sm font-black text-gray-900 uppercase italic">Safety Indices by Vessel</h2>
                        <Button variant="outline" size="sm" icon={Filter}>Filter Fleet</Button>
                    </div>
                    {loading ? <div className="p-20"><Loading /></div> : (
                        <Table
                            columns={columns}
                            data={safetyData}
                            emptyMessage="No safety data available."
                        />
                    )}
                </Card>
            </div>
        </MaintenanceLayout>
    );
};

export default SafetyScoreDetail;
