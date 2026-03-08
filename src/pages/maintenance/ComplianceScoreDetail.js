import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { api } from '../../utils/api';
import { useAuth } from '../../contexts/AuthContext';
import { useSidebar } from '../../contexts/SidebarContext';
import MaintenanceLayout from '../../components/maintenance/MaintenanceLayout';
import { ShieldCheck, ChevronLeft, Download, Filter, Ship } from 'lucide-react';
import { Table, Card, Badge, Button, Loading } from '../../components/common';

const ComplianceScoreDetail = () => {
    const { user, logout } = useAuth();
    const { sidebarOpen, setSidebarOpen } = useSidebar();
    const navigate = useNavigate();
    const [complianceData, setComplianceData] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        loadComplianceData();
    }, []);

    const loadComplianceData = async () => {
        try {
            setLoading(true);
            const response = await api.get('/maintenance/fleet-compliance-detail');
            setComplianceData(response.data || []);
        } catch (error) {
            console.error('Failed to load compliance details');
        } finally {
            setLoading(false);
        }
    };

    const columns = [
        {
            key: 'vesselName',
            label: 'Vessel',
            sortable: true,
            render: (val) => (
                <div className="flex items-center gap-2">
                    <Ship size={14} className="text-blue-500" />
                    <span className="font-black uppercase italic text-gray-900">{val}</span>
                </div>
            )
        },
        {
            key: 'overallScore',
            label: 'Compliance Score',
            sortable: true,
            render: (val) => (
                <div className="flex items-center gap-2 w-full max-w-[150px]">
                    <div className="flex-1 h-2 bg-gray-100 rounded-full overflow-hidden">
                        <div
                            className={`h-full ${val < 70 ? 'bg-red-500' : (val < 90 ? 'bg-orange-500' : 'bg-green-500')}`}
                            style={{ width: `${val}%` }}
                        ></div>
                    </div>
                    <span className="text-[10px] font-black">{val}%</span>
                </div>
            )
        },
        { key: 'validCerts', label: 'Valid Certs', align: 'center' },
        { key: 'expiringSoon', label: 'Expiring Soon', align: 'center', render: (val) => <Badge variant={val > 0 ? 'warning' : 'default'}>{val}</Badge> },
        { key: 'expired', label: 'Expired', align: 'center', render: (val) => <Badge variant={val > 0 ? 'danger' : 'default'}>{val}</Badge> }
    ];

    return (
        <MaintenanceLayout
            header={
                <div className="flex items-center py-3">
                    <Button variant="ghost" size="sm" icon={ChevronLeft} onClick={() => navigate(-1)} className="mr-4" />
                    <ShieldCheck className="h-8 w-8 mr-3 text-green-600" />
                    <h1 className="text-xl lg:text-2xl font-bold text-gray-900 uppercase italic">
                        Fleet Compliance Detail
                    </h1>
                </div>
            }
        >
            <div className="space-y-6">
                <div className="flex justify-between items-center">
                    <p className="text-gray-500 font-bold text-sm uppercase tracking-widest opacity-60">Full Fleet Certification Audit</p>
                    <Button variant="outline" icon={Download}>Export Full History</Button>
                </div>

                <Card noPadding>
                    <div className="p-4 border-b bg-gray-50/50 flex justify-between items-center">
                        <h2 className="text-sm font-black text-gray-900 uppercase italic">Vessel Certification Health</h2>
                        <Button variant="outline" size="sm" icon={Filter}>Filter Fleet</Button>
                    </div>
                    {loading ? <div className="p-20"><Loading /></div> : (
                        <Table
                            columns={columns}
                            data={complianceData}
                            emptyMessage="No compliance data available."
                        />
                    )}
                </Card>
            </div>
        </MaintenanceLayout>
    );
};

export default ComplianceScoreDetail;
